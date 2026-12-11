import Link from 'next/link';

export function Footer() {
  return (
    <footer className="relative bg-white dark:bg-[#141B34] border-t border-slate-200/80 dark:border-slate-800/80">
      {/* Top Gradient Accent Line */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Left Column: Title, Subtitle & Navigation */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <h2 className="font-display text-lg sm:text-xl font-bold gradient-text">
                Context Free Language &amp; Pemanfaatan TBFA
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Media Pembelajaran Interaktif · Teori Bahasa dan Automata
              </p>
            </div>

            <nav aria-label="Navigasi footer" className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/"
                className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors whitespace-nowrap"
              >
                Beranda
              </Link>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <Link
                href="/context-free-language"
                className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors whitespace-nowrap"
              >
                Materi 1
              </Link>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <Link
                href="/pemanfaatan-tbfa"
                className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-300 transition-colors whitespace-nowrap"
              >
                Materi 2
              </Link>
            </nav>
          </div>

          {/* Right Column: Author Information */}
          <div className="md:justify-self-end w-full md:max-w-md rounded-xl border border-slate-200 dark:border-slate-700/70 bg-slate-50 dark:bg-[#0B1020]/60 p-4 sm:p-5">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-2.5">
              Disusun oleh
            </div>
            <dl className="grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-y-1.5 gap-x-3 text-sm">
              <dt className="text-slate-500 dark:text-slate-400 font-medium">Nama</dt>
              <dd className="text-slate-900 dark:text-white font-semibold">
                Rafie Ramzi Ramadhan Hardinur
              </dd>

              <dt className="text-slate-500 dark:text-slate-400 font-medium">NIM</dt>
              <dd className="font-mono text-slate-800 dark:text-slate-200">D121251085</dd>

              <dt className="text-slate-500 dark:text-slate-400 font-medium">Mata Kuliah</dt>
              <dd className="text-slate-800 dark:text-slate-200">Teori Bahasa dan Automata</dd>
            </dl>
          </div>
        </div>
      </div>
    </footer>
  );
}
