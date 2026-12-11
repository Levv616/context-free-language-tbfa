import Link from 'next/link';
import { HeroMotion } from '@/components/HeroMotion';
import { ArrowRightIcon, GrammarIcon, LayersIcon } from '@/components/Icons';
import { Navbar } from '@/components/Navbar';

export default function HomePage() {
  return (
    <div className="flex-1 flex flex-col">
      <Navbar />

      <main className="flex-1 flex flex-col justify-center">
        <HeroMotion
          animateCards
          className="flex-1 flex flex-col justify-center relative overflow-hidden py-14 sm:py-20"
        >
          {/* Ambient gradient orbs */}
          <div
            aria-hidden="true"
            className="hero-orb-a pointer-events-none absolute -top-28 left-1/4 w-96 h-96 rounded-full bg-indigo-500/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="hero-orb-b pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-pink-500/15 blur-3xl"
          />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 w-full space-y-12">
          {/* Short Hero */}
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <p className="hero-stagger text-sm font-medium text-indigo-600 dark:text-indigo-400">
              Mata Kuliah S1 Informatika
            </p>
            <h1 className="hero-stagger font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              Teori Bahasa Formal &amp;{' '}
              <span className="gradient-text">Automata</span>
            </h1>
            <p className="hero-stagger text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Pilih salah satu dari dua modul terpisah di bawah ini untuk mempelajari kelas bahasa{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">Context-Free Language (CFL)</strong>{' '}
              atau pemanfaatan nyata teori otomata dalam rekayasa perangkat lunak.
            </p>
          </div>

          {/* ONLY TWO LARGE TOPIC CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch">
            {/* Materi 1: Context Free Language (Indigo -> Cyan) */}
            <Link
              href="/context-free-language"
              className="hero-card-stagger group surface-card surface-card-hover rounded-2xl border-t-4 border-t-indigo-500 p-7 sm:p-8 flex flex-col justify-between gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
                    <GrammarIcon className="w-5 h-5" />
                    <span>Materi 01</span>
                  </span>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    7 Bagian · Interaktif
                  </span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition-colors">
                  Context Free Language
                </h2>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Pelajari kelas bahasa Type-2 pada Hierarki Chomsky, sifat penutupan, batas CFL melalui Pumping Lemma, cara membangkitkan dengan CFG (Derivation Stepper), serta pengenalannya memakai Pushdown Automata (Simulator PDA) dan kuis.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  What · Why · How · Mesin Logic · Examples · Kuis
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 group-hover:opacity-95 transition-opacity">
                  <span>Buka Materi 1</span>
                  <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </Link>

            {/* Materi 2: Pemanfaatan TBFA (Amber -> Pink) */}
            <Link
              href="/pemanfaatan-tbfa"
              className="hero-card-stagger group surface-card surface-card-hover rounded-2xl border-t-4 border-t-amber-500 p-7 sm:p-8 flex flex-col justify-between gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                    <LayersIcon className="w-5 h-5" />
                    <span>Materi 02</span>
                  </span>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    4 Bagian · Studi Terapan
                  </span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-300 transition-colors">
                  Pemanfaatan TBFA
                </h2>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Eksplorasi penerapan nyata Teori Bahasa Formal &amp; Automata: peta kelas bahasa ke industri, kartu aplikasi yang dapat difilter (compiler, JSON/HTML, regex, NLP, protokol, editor kode, model checking), dan alur compiler interaktif.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Gambaran · Aplikasi · Alur Compiler · Ringkasan
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-pink-500 text-slate-950 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 group-hover:opacity-95 transition-opacity">
                  <span>Buka Materi 2</span>
                  <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </Link>
          </div>
        </div>
        </HeroMotion>
      </main>
    </div>
  );
}
