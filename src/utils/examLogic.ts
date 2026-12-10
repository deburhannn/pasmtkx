import {
  OptionKey,
  Question,
  SubmissionPayload,
  SubmissionResult,
  ViolationReason,
} from '../types/exam';

export const REQUIRED_PIN = '1234';

export const GOOGLE_SHEETS_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbz4XEnHI2LEfDvUMom50fny-1SBIDG9ok_fF1cfo4sPGjoV0fc_-PkQoOx-BuNVEWHu/exec';

export const EXAM_DURATION_SECONDS = 90 * 60; // 90 menit untuk 30 soal

export interface LoginValidationResult {
  valid: boolean;
  nameError?: string;
  pinError?: string;
}

export function validateStartCredentials(
  rawName: string,
  rawPin: string
): LoginValidationResult {
  const trimmedName = rawName.trim();
  const trimmedPin = rawPin.trim();

  let nameError: string | undefined;
  let pinError: string | undefined;

  if (!trimmedName) {
    nameError = 'Nama lengkap wajib diisi sebelum memulai ujian.';
  } else if (trimmedName.length < 2) {
    nameError = 'Nama minimal terdiri dari 2 karakter.';
  }

  if (!trimmedPin) {
    pinError = 'PIN ujian wajib diisi.';
  } else if (trimmedPin !== REQUIRED_PIN) {
    pinError = 'PIN tidak valid. Periksa kembali PIN yang diberikan guru.';
  }

  return {
    valid: !nameError && !pinError,
    nameError,
    pinError,
  };
}

/**
 * Calculates final score on a 0–100 scale rounded to 2 decimal places.
 * Never exposed to the student UI; transmitted directly to Google Sheets.
 */
export function calculateScore(
  questions: Question[],
  answers: Record<string, OptionKey>
): number {
  if (questions.length === 0) return 0;
  let correctCount = 0;
  for (const question of questions) {
    if (answers[question.id] === question.correctKey) {
      correctCount += 1;
    }
  }
  const raw = (correctCount / questions.length) * 100;
  return Math.round(raw * 100) / 100;
}

/**
 * Formats submission timestamp in clean Indonesian 24-hour format: DD/MM/YYYY HH:mm:ss
 */
export function formatSubmissionTime(date: Date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  const day = pad(date.getDate());
  const month = pad(date.getMonth() + 1);
  const year = date.getFullYear();
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  const seconds = pad(date.getSeconds());
  return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
}

export function formatCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(clamped / 60);
  const seconds = clamped % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/**
 * Detects significant viewport resize (maximize, restore, split-screen, or window drag).
 * A small tolerance (80px) avoids false positives from mobile browser toolbar collapse.
 */
export function isSignificantResize(
  baseline: { width: number; height: number },
  current: { width: number; height: number },
  tolerancePx = 80
): boolean {
  const dw = Math.abs(current.width - baseline.width);
  const dh = Math.abs(current.height - baseline.height);
  return dw > tolerancePx || dh > tolerancePx;
}

export function getViolationMessage(reason: ViolationReason): string {
  switch (reason) {
    case 'tab-switch':
      return 'Terdeteksi berpindah tab atau meminimalkan jendela browser. Seluruh jawaban telah dihapus dan Anda harus mengulang dari awal.';
    case 'window-blur':
      return 'Terdeteksi keluar dari jendela ujian atau membuka aplikasi lain. Seluruh jawaban telah dihapus dan Anda harus mengulang dari awal.';
    case 'window-resize':
      return 'Terdeteksi mengubah ukuran layar (minimize/maximize/split-screen). Seluruh jawaban telah dihapus dan Anda harus mengulang dari awal.';
    case 'fullscreen-exit':
      return 'Terdeteksi keluar dari mode layar penuh selama ujian berlangsung. Seluruh jawaban telah dihapus dan Anda harus mengulang dari awal.';
  }
}

export function buildSubmissionPayload(
  studentName: string,
  score: number,
  pin: string = REQUIRED_PIN,
  submittedDate: Date = new Date()
): SubmissionPayload {
  const formattedTime = formatSubmissionTime(submittedDate);
  const cleanName = studentName.trim();

  return {
    pin: pin.trim(),
    nama: cleanName,
    nilai: score,
    waktu: formattedTime,
    waktu_pengumpulan: formattedTime,
  };
}

/**
 * Sends exam results to the configured Google Apps Script Web App URL.
 * Includes the required `pin` along with `nama`, `nilai`, and `waktu` in both
 * URL query parameters (e.parameter) and the text/plain JSON body (e.postData.contents).
 * Uses a CORS-simple POST with redirect: 'follow' so we can verify the Apps Script
 * actually responded with OK (and catch PIN_SALAH or server errors).
 */
export async function submitToGoogleSheets(
  payload: SubmissionPayload,
  endpoint: string = GOOGLE_SHEETS_ENDPOINT,
  fetchFn: typeof fetch = fetch
): Promise<SubmissionResult> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return {
      ok: false,
      errorMessage:
        'Perangkat sedang offline. Periksa koneksi internet Anda lalu klik Coba Kirim Ulang.',
      submittedAt: payload.waktu,
    };
  }

  const params = new URLSearchParams({
    pin: payload.pin,
    nama: payload.nama,
    nilai: String(payload.nilai),
    waktu: payload.waktu,
    waktu_pengumpulan: payload.waktu_pengumpulan,
  });

  const targetUrl = `${endpoint}?${params.toString()}`;

  try {
    const response = await fetchFn(targetUrl, {
      method: 'POST',
      redirect: 'follow',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    const responseText = (await response.text()).trim();

    if (!response.ok) {
      return {
        ok: false,
        serverResponse: responseText,
        errorMessage:
          'Server lembar penilaian menolak permintaan. Silakan klik Coba Kirim Ulang.',
        submittedAt: payload.waktu,
      };
    }

    if (/pin_salah/i.test(responseText)) {
      return {
        ok: false,
        serverResponse: responseText,
        errorMessage:
          'PIN tidak diterima oleh server penilaian. Pastikan PIN benar lalu coba kirim ulang.',
        submittedAt: payload.waktu,
      };
    }

    if (/^(error|gagal|failed)/i.test(responseText)) {
      return {
        ok: false,
        serverResponse: responseText,
        errorMessage:
          'Terjadi kendala saat menyimpan data ke Google Sheets. Silakan klik Coba Kirim Ulang.',
        submittedAt: payload.waktu,
      };
    }

    return {
      ok: true,
      serverResponse: responseText || 'OK',
      submittedAt: payload.waktu,
    };
  } catch {
    return {
      ok: false,
      errorMessage:
        'Gagal mengirim data ke lembar penilaian. Pastikan koneksi internet aktif lalu coba kirim ulang.',
      submittedAt: payload.waktu,
    };
  }
}
