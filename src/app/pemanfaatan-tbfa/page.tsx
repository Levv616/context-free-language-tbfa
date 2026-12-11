import type { Metadata } from 'next';
import Link from 'next/link';
import { ApplicationsGrid, InteractiveCompilerFlow } from '@/components/ApplicationsSection';
import { HeroMotion } from '@/components/HeroMotion';
import { ChevronLeftIcon } from '@/components/Icons';
import { LanguageDomainMapSvg } from '@/components/Illustrations';
import { Navbar } from '@/components/Navbar';
import { ScrollRevealSection } from '@/components/ScrollRevealSection';
import { SubNav, SubNavItem } from '@/components/SubNav';

export const metadata: Metadata = {
  title: 'Materi 2: Pemanfaatan TBFA · AutomataLab',
  description:
    'Peta kelas bahasa ke domain industri, 7 studi penerapan nyata Teori Bahasa Formal & Automata, serta alur pipeline compiler interaktif.',
};

const SUB_NAV_ITEMS: SubNavItem[] = [
  { id: 'gambaran', label: 'Gambaran' },
  { id: 'aplikasi', label: 'Aplikasi' },
  { id: 'alur-compiler', label: 'Alur Compiler' },
  { id: 'ringkasan', label: 'Ringkasan' },
];

const KEY_TAKEAWAYS_MATERI_2 = [
  {
    number: '01',
    title: 'Pilih Mesin Paling Sederhana yang Memadai',
    body: 'Pola linear seperti tokenisasi dan validasi email cukup memakai Regular Language/DFA yang cepat dan hemat memori, sedangkan struktur bersarang membutuhkan level CFL/PDA.',
  },
  {
    number: '02',
    title: 'Pipeline Compiler Menggabungkan Beberapa Kelas Bahasa',
    body: 'Compiler modern tidak bergantung pada satu model saja: Lexer memakai DFA (Regular), Parser memakai CFG/PDA (CFL), dan Analisis Semantik menangani aturan tipe yang bersifat context-sensitive.',
  },
  {
    number: '03',
    title: 'Format Data & Editor Bergantung pada Rekursi CFG',
    body: 'Validasi tag HTML/XML, parsing objek bersarang JSON, hingga pencocokan tanda kurung otomatis di IDE semuanya berakar langsung pada teori parsing bebas konteks.',
  },
  {
    number: '04',
    title: 'Teori Otomata Membantu Verifikasi & Batas Komputasi',
    body: 'Dari protokol jaringan berbasis FSM hingga model checking perangkat lunak dan batas Turing Machine, TBFA memberi fondasi matematis untuk merancang sistem yang dapat diprediksi dan diverifikasi.',
  },
];

export default function PemanfaatanTbfaPage() {
  return (
    <div className="flex-1 flex flex-col">
      <Navbar />
      <SubNav items={SUB_NAV_ITEMS} accent="amber-pink" />

      <main className="flex-1 overflow-x-clip">
        {/* Materi 2 Hero (Amber -> Pink) */}
        <section className="relative overflow-hidden py-12 sm:py-16 border-b border-slate-200/80 dark:border-slate-800/80">
          <HeroMotion>
            <div
              aria-hidden="true"
              className="hero-orb-a pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-amber-500/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="hero-orb-b pointer-events-none absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-pink-500/15 blur-3xl"
            />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
              <p className="hero-stagger text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                Materi 02 · Implementasi &amp; Rekayasa Perangkat Lunak
              </p>
              <h1 className="hero-stagger font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white text-balance max-w-4xl">
                Pemanfaatan Pengetahuan{' '}
                <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-pink-500 bg-clip-text text-transparent">
                  Teori Bahasa Formal &amp; Automata
                </span>
              </h1>
              <p className="hero-stagger text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                Pelajari bagaimana konsep kelas bahasa (Regular, CFL, hingga Turing Machine) dan model mesin abstrak (DFA, PDA, FSM) diterapkan langsung dalam arsitektur compiler, format data web, editor kode, protokol jaringan, serta verifikasi sistem.
              </p>
            </div>
          </HeroMotion>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-24">
          {/* GAMBARAN */}
          <ScrollRevealSection id="gambaran" className="scroll-mt-32 space-y-8">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                01 · Gambaran Umum
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                Peta Hubungan Kelas Bahasa &amp; Domain Penerapan
              </h2>
            </div>

            <div className="surface-card rounded-2xl border-t-4 border-t-amber-500 p-6 sm:p-8 space-y-5">
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-4xl">
                Dalam rekayasa perangkat lunak, mengetahui posisi suatu masalah pada hierarki bahasa formal menentukan alat yang tepat untuk membangunnya—apakah cukup diselesaikan dengan mesin berhingga (DFA/FSM), membutuhkan parser rekursif dengan stack (CFG/PDA), atau menyentuh analisis komputasi umum setara Turing Machine.
              </p>

              <LanguageDomainMapSvg />
            </div>
          </ScrollRevealSection>

          {/* APLIKASI */}
          <ScrollRevealSection id="aplikasi" className="scroll-mt-32 space-y-8">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                02 · Bidang Aplikasi
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                7 Penerapan Utama TBFA di Industri &amp; Sistem Nyata
              </h2>
            </div>

            <ApplicationsGrid />
          </ScrollRevealSection>

          {/* ALUR COMPILER */}
          <ScrollRevealSection id="alur-compiler" className="scroll-mt-32 space-y-8">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400">
                03 · Alur Compiler
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                Bagaimana TBFA Bekerja di Dalam Compiler
              </h2>
            </div>

            <InteractiveCompilerFlow />
          </ScrollRevealSection>

          {/* RINGKASAN */}
          <ScrollRevealSection id="ringkasan" className="scroll-mt-32 space-y-8">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                04 · Ringkasan Materi 2
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                Intisari Pemanfaatan TBFA
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {KEY_TAKEAWAYS_MATERI_2.map((item) => (
                <article
                  key={item.number}
                  className="surface-card surface-card-hover rounded-2xl border-t-4 border-t-pink-500 p-5 space-y-2.5"
                >
                  <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400">
                    POIN {item.number}
                  </span>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </ScrollRevealSection>

          {/* Bottom Material Navigation */}
          <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/context-free-language"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white text-sm font-bold shadow-lg shadow-indigo-500/20 hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
            >
              <ChevronLeftIcon className="w-4 h-4" />
              <span>Kembali ke Materi 1: Context Free Language</span>
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/70 text-slate-800 dark:text-slate-200 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Kembali ke Beranda</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
