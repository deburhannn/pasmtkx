import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  ShieldAlert,
  X,
} from 'lucide-react';
import { validateStartCredentials } from '../utils/examLogic';
import { ForestBackdrop } from './ForestBackdrop';

interface HomeScreenProps {
  initialName?: string;
  violationMessage?: string | null;
  onDismissViolation: () => void;
  onStart: (studentName: string, pin: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  initialName = '',
  violationMessage,
  onDismissViolation,
  onStart,
}) => {
  const [studentName, setStudentName] = useState(initialName);
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [nameError, setNameError] = useState<string | undefined>();
  const [pinError, setPinError] = useState<string | undefined>();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateStartCredentials(studentName, pin);
    setNameError(check.nameError);
    setPinError(check.pinError);

    if (!check.valid) return;
    onStart(studentName.trim(), pin.trim());
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-between px-4 py-8 sm:py-12">
      <ForestBackdrop />

      {/* Top Display Headline matching the sunlit golden typography of the reference */}
      <header className="w-full max-w-5xl text-center pt-2 sm:pt-6">
        <h1
          className="font-display font-extrabold tracking-tight text-[#facc15] uppercase leading-[1.08] drop-shadow-[0_4px_14px_rgba(9,16,12,0.88)]"
          style={{
            fontSize: 'clamp(1.75rem, 4.1vw, 3.35rem)',
            textWrap: 'balance',
          }}
        >
          Penilaian Akhir Semester Matematika Kelas X
        </h1>
      </header>

      {/* Main Centered Translucent Forest Card */}
      <main className="w-full max-w-[445px] my-4">
        {violationMessage && (
          <div
            role="alert"
            className="mb-3.5 rounded-2xl bg-[#4a1919]/95 border border-[#f87171]/50 px-5 py-3.5 text-[#fee2e2] shadow-xl backdrop-blur-md"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-[#fca5a5] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex-1 text-sm leading-relaxed">
                <p className="font-bold text-white mb-0.5">Ujian Diulang dari Awal</p>
                <p>{violationMessage}</p>
              </div>
              <button
                type="button"
                onClick={onDismissViolation}
                aria-label="Tutup peringatan pelanggaran"
                className="p-1 text-[#fecaca] hover:text-white rounded-lg focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        <section
          aria-label="Formulir mulai ujian"
          className="rounded-[24px] bg-[#30443d]/90 backdrop-blur-md border border-[#dbe2b4]/25 px-6 py-7 sm:px-8 sm:py-7 shadow-[0_26px_60px_rgba(6,14,10,0.58)]"
        >
          <p className="font-display text-center text-xl sm:text-2xl font-bold text-[#f7f9ef] mb-6 tracking-tight">
            Ayo mulai ujian!
          </p>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Nama Lengkap */}
            <div>
              <label
                htmlFor="student-name"
                className="block text-sm font-semibold text-[#e6edd6] mb-1.5"
              >
                Nama Lengkap
              </label>
              <input
                id="student-name"
                name="studentName"
                type="text"
                autoComplete="name"
                value={studentName}
                onChange={(e) => {
                  setStudentName(e.target.value);
                  if (nameError) setNameError(undefined);
                }}
                placeholder="Tulis nama kamu"
                aria-invalid={Boolean(nameError)}
                aria-describedby={nameError ? 'student-name-error' : undefined}
                className="w-full h-12 rounded-xl bg-white px-4 text-base font-medium text-[#17211c] placeholder:text-[#66756d] shadow-inner border-2 border-transparent focus:border-[#facc15] focus:outline-none transition-colors"
              />
              {nameError && (
                <p
                  id="student-name-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-[#fecaca]"
                >
                  {nameError}
                </p>
              )}
            </div>

            {/* PIN Ujian */}
            <div>
              <label
                htmlFor="exam-pin"
                className="block text-sm font-semibold text-[#e6edd6] mb-1.5"
              >
                PIN Ujian
              </label>
              <div className="relative">
                <input
                  id="exam-pin"
                  name="examPin"
                  type={showPin ? 'text' : 'password'}
                  inputMode="numeric"
                  autoComplete="off"
                  value={pin}
                  onChange={(e) => {
                    setPin(e.target.value);
                    if (pinError) setPinError(undefined);
                  }}
                  placeholder="Masukkan PIN ujian"
                  aria-invalid={Boolean(pinError)}
                  aria-describedby={pinError ? 'exam-pin-error' : undefined}
                  className="w-full h-12 rounded-xl bg-white pl-4 pr-11 text-base font-mono font-medium tracking-widest text-[#17211c] placeholder:font-sans placeholder:tracking-normal placeholder:text-[#66756d] shadow-inner border-2 border-transparent focus:border-[#facc15] focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPin((prev) => !prev)}
                  aria-label={showPin ? 'Sembunyikan PIN' : 'Tampilkan PIN'}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 h-9 w-9 inline-flex items-center justify-center rounded-lg text-[#4c5c53] hover:text-[#17211c] hover:bg-[#edf1e8] focus-visible:outline-2 focus-visible:outline-[#1e3229] transition-colors"
                >
                  {showPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {pinError && (
                <p
                  id="exam-pin-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-[#fecaca]"
                >
                  {pinError}
                </p>
              )}
            </div>

            {/* Primary CTA Button matching reference sage-cream button with bold red arrow & label */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#dbe2b4] hover:bg-[#e6edb9] active:scale-[0.99] text-[#a31616] font-display font-extrabold text-lg tracking-wide shadow-[0_6px_20px_rgba(0,0,0,0.28)] border border-[#9cb79d] inline-flex items-center justify-center gap-2.5 cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#facc15]"
              >
                <ArrowRight className="h-5 w-5 stroke-[2.75]" aria-hidden="true" />
                <span>Mulai</span>
              </button>
            </div>
          </form>
        </section>
      </main>

      {/* Bottom Exam Info & Anti-Cheat Rule */}
      <footer className="w-full max-w-3xl">
        <div className="rounded-xl bg-[#111d17]/78 backdrop-blur-md border border-[#dbe2b4]/15 px-4 py-2.5 text-center text-xs text-[#e4eadb] space-y-1 shadow-lg">
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 font-medium text-[#f2f4e8]">
            <span>30 Soal Pilihan Ganda</span>
            <span aria-hidden="true">·</span>
            <span>5 Bab Materi</span>
            <span aria-hidden="true">·</span>
            <span>Waktu 90 Menit</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Lock className="h-3 w-3 text-[#facc15]" aria-hidden="true" />
              PIN Wajib
            </span>
          </div>
          <p className="text-[11.5px] text-[#d6dfd0] leading-snug flex items-start sm:items-center justify-center gap-1.5">
            <ShieldAlert className="h-3.5 w-3.5 text-[#fbbf24] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <span>
              Selama mengerjakan, dilarang berpindah tab, meminimalkan/mengubah ukuran layar, atau keluar halaman. Pelanggaran akan mengulang ujian dari awal.
            </span>
          </p>
        </div>
      </footer>
    </div>
  );
};
