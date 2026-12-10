import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Home,
  Loader2,
  Lock,
  RefreshCw,
} from 'lucide-react';
import { ForestBackdrop } from './ForestBackdrop';

export type SubmitStatus = 'submitting' | 'submitted' | 'error';

interface SubmittedScreenProps {
  studentName: string;
  status: SubmitStatus;
  submittedAt: string;
  errorMessage?: string;
  onRetry: () => void;
  onReturnHome: () => void;
}

/**
 * Blind completion screen: strictly hides score, correct count, and answer keys.
 * Only displays confirmation status, student name, exam title, and submission timestamp.
 */
export const SubmittedScreen: React.FC<SubmittedScreenProps> = ({
  studentName,
  status,
  submittedAt,
  errorMessage,
  onRetry,
  onReturnHome,
}) => {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center px-4 py-10">
      <ForestBackdrop />

      <main className="w-full max-w-[490px] rounded-[24px] bg-[#2a3c35]/94 backdrop-blur-md border border-[#dbe2b4]/25 px-6 py-8 sm:px-8 sm:py-9 text-[#f4f6ee] shadow-[0_26px_60px_rgba(6,14,10,0.62)]">
        {status === 'submitting' && (
          <div className="text-center py-6 space-y-4" role="status" aria-live="polite">
            <Loader2
              className="h-11 w-11 text-[#facc15] animate-spin mx-auto"
              aria-hidden="true"
            />
            <h1 className="font-display text-2xl font-bold text-white">
              Mengirim Jawaban...
            </h1>
            <p className="text-sm text-[#d4dfd3] leading-relaxed">
              Mohon tunggu sebentar, jawaban Anda sedang dikirim ke lembar penilaian guru. Jangan tutup halaman ini.
            </p>
          </div>
        )}

        {status === 'error' && (
          <div className="space-y-5" role="alert">
            <div className="text-center space-y-3">
              <AlertCircle
                className="h-11 w-11 text-[#fca5a5] mx-auto"
                aria-hidden="true"
              />
              <h1 className="font-display text-2xl font-bold text-white">
                Pengiriman Belum Berhasil
              </h1>
              <p className="text-sm text-[#fecaca] leading-relaxed">
                {errorMessage ||
                  'Terjadi gangguan koneksi saat mengirim jawaban. Klik tombol di bawah untuk mencoba lagi.'}
              </p>
            </div>

            <div className="pt-2 space-y-3">
              <button
                type="button"
                onClick={onRetry}
                className="w-full h-12 rounded-xl bg-[#dbe2b4] hover:bg-[#e6edb9] text-[#17211c] font-bold text-base inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>Coba Kirim Ulang</span>
              </button>
              <button
                type="button"
                onClick={onReturnHome}
                className="w-full h-11 rounded-xl bg-transparent hover:bg-white/10 text-[#e2eadc] border border-[#dbe2b4]/30 font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Home className="h-4 w-4" aria-hidden="true" />
                <span>Kembali ke Halaman Utama</span>
              </button>
            </div>
          </div>
        )}

        {status === 'submitted' && (
          <div className="space-y-6">
            <div className="text-center space-y-2.5">
              <CheckCircle2
                className="h-12 w-12 text-[#dbe2b4] mx-auto"
                aria-hidden="true"
              />
              <h1 className="font-display text-2xl sm:text-[26px] font-bold text-white tracking-tight">
                Jawaban Berhasil Dikumpulkan
              </h1>
              <p className="text-sm text-[#d6e0d4]">
                Terima kasih telah menyelesaikan ujian dengan jujur.
              </p>
            </div>

            {/* Clean unboxed confirmation details (strictly no score / answer key) */}
            <dl className="border-y border-[#dbe2b4]/20 py-4 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#c5d1c3]">Nama Peserta</dt>
                <dd className="font-semibold text-white text-right">{studentName}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#c5d1c3]">Ujian</dt>
                <dd className="font-semibold text-white text-right">
                  PAS Matematika Kelas X
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#c5d1c3]">Waktu Pengumpulan</dt>
                <dd className="font-mono font-medium text-[#f2f4d8] tabular-nums text-right">
                  {submittedAt}
                </dd>
              </div>
            </dl>

            {/* Explicit confidentiality notice */}
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#dbe4d6] leading-relaxed">
              <Lock className="h-4 w-4 text-[#facc15] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Hasil nilai dan kunci jawaban bersifat rahasia sehingga tidak ditampilkan di layar ini. Data pengumpulan telah tercatat otomatis pada lembar penilaian guru.
              </p>
            </div>

            <button
              type="button"
              onClick={onReturnHome}
              className="w-full h-12 rounded-xl bg-[#dbe2b4] hover:bg-[#e6edb9] text-[#17211c] font-display font-bold text-base inline-flex items-center justify-center gap-2 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#facc15]"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Kembali ke Halaman Utama</span>
            </button>
          </div>
        )}
      </main>
    </div>
  );
};
