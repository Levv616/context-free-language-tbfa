import type { Metadata } from 'next';
import Link from 'next/link';
import { DerivationStepper } from '@/components/DerivationStepper';
import { ExamplesTester } from '@/components/ExamplesTester';
import { HeroMotion } from '@/components/HeroMotion';
import { ArrowRightIcon, ChevronLeftIcon } from '@/components/Icons';
import {
  AmbiguitySvg,
  ChomskyHierarchySvg,
  PdaArchitectureSvg,
  RegularVsCfgSvg,
} from '@/components/Illustrations';
import { MathFormula } from '@/components/MathFormula';
import { Navbar } from '@/components/Navbar';
import { PdaSimulator } from '@/components/PdaSimulator';
import { QuizSection } from '@/components/QuizSection';
import { ScrollRevealSection } from '@/components/ScrollRevealSection';
import { SubNav, SubNavItem } from '@/components/SubNav';

export const metadata: Metadata = {
  title: 'Materi 1: Context-Free Language (CFL) · AutomataLab',
  description:
    'Pelajari kelas bahasa formal Type-2 (CFL), Hierarki Chomsky, sifat penutupan, Pumping Lemma, pembangkitan CFG, serta simulator Pushdown Automata (PDA).',
};

const SUB_NAV_ITEMS: SubNavItem[] = [
  { id: 'what', label: 'What' },
  { id: 'why', label: 'Why' },
  { id: 'how', label: 'How' },
  { id: 'mesin-logic', label: 'Mesin Logic' },
  { id: 'examples', label: 'Examples' },
  { id: 'ringkasan', label: 'Ringkasan' },
  { id: 'kuis', label: 'Kuis' },
];

export default function ContextFreeLanguagePage() {
  return (
    <div className="flex-1 flex flex-col">
      <Navbar />
      <SubNav items={SUB_NAV_ITEMS} accent="indigo-cyan" />

      <main className="flex-1 overflow-x-clip">
        {/* Materi 1 Hero (Indigo -> Cyan) */}
        <section className="relative overflow-hidden py-12 sm:py-16 border-b border-slate-200/80 dark:border-slate-800/80">
          <HeroMotion>
            <div
              aria-hidden="true"
              className="hero-orb-a pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-indigo-500/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="hero-orb-b pointer-events-none absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-cyan-500/15 blur-3xl"
            />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
              <p className="hero-stagger text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
                Materi 01 · Teori Bahasa Formal &amp; Automata
              </p>
              <h1 className="hero-stagger font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white text-balance max-w-4xl">
                Context-Free Language{' '}
                <span className="bg-gradient-to-r from-indigo-500 to-cyan-400 bg-clip-text text-transparent">
                  (CFL)
                </span>
              </h1>
              <p className="hero-stagger text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                Pelajari kelas bahasa formal Type-2 dalam Hierarki Chomsky, sifat penutupannya, batas ekspresivitasnya melalui Pumping Lemma, serta bagaimana{' '}
                <strong className="font-semibold text-slate-900 dark:text-white">Context-Free Grammar (CFG)</strong>{' '}
                membangkitkan dan{' '}
                <strong className="font-semibold text-slate-900 dark:text-white">Pushdown Automata (PDA)</strong>{' '}
                mengenali setiap string di dalam CFL.
              </p>
            </div>
          </HeroMotion>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-24">
          {/* WHAT */}
          <ScrollRevealSection id="what" className="scroll-mt-32 space-y-8">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
                01 · What
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                Apa itu Context-Free Language (CFL)?
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 surface-card rounded-2xl border-t-4 border-t-indigo-500 p-6 sm:p-7 space-y-5">
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong>Context-Free Language (CFL)</strong> adalah kelas bahasa formal yang dapat <strong>dibangkitkan</strong> oleh suatu <em>Context-Free Grammar (CFG)</em> dan secara ekuivalen dapat <strong>dikenali</strong> oleh suatu <em>Pushdown Automaton (PDA)</em>.
                </p>

                <div className="p-4 rounded-xl bg-slate-100/90 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-center space-y-1">
                  <MathFormula latex="L(G) = \{ w \in \Sigma^* \mid S \Rightarrow^* w \}" displayMode />
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Bahasa L termasuk CFL jika terdapat CFG G = (V, Σ, R, S) sedemikian sehingga L = L(G).
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    Sifat Penutupan (Closure Properties) CFL
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    Jika <MathFormula latex="L_1" /> dan <MathFormula latex="L_2" /> adalah Context-Free Language, maka hasil operasi berikut terhadap keduanya memiliki sifat:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-1.5">
                      <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                        ✓ Tertutup (Closed)
                      </div>
                      <ul className="text-xs text-slate-700 dark:text-slate-200 space-y-1">
                        <li><strong>Union:</strong> <MathFormula latex="L_1 \cup L_2" /> (aturan <MathFormula latex="S \to S_1 \mid S_2" />)</li>
                        <li><strong>Concatenation:</strong> <MathFormula latex="L_1 \cdot L_2" /> (aturan <MathFormula latex="S \to S_1 S_2" />)</li>
                        <li><strong>Kleene Star:</strong> <MathFormula latex="L_1^*" /> (aturan <MathFormula latex="S \to S_1 S \mid \varepsilon" />)</li>
                      </ul>
                    </div>
                    <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-1.5">
                      <div className="text-xs font-bold text-rose-700 dark:text-rose-300">
                        ✗ Tidak Tertutup (Not Closed)
                      </div>
                      <ul className="text-xs text-slate-700 dark:text-slate-200 space-y-1">
                        <li><strong>Intersection:</strong> <MathFormula latex="L_1 \cap L_2" /> belum tentu CFL (misal <MathFormula latex="\{a^n b^n c^m\} \cap \{a^m b^n c^n\} = \{a^n b^n c^n\}" />).</li>
                        <li><strong>Complement:</strong> <MathFormula latex="\overline{L_1}" /> belum tentu CFL (karena penutupan union + complement akan menyiratkan intersection).</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 surface-card rounded-2xl border-t-4 border-t-cyan-500 p-6 flex flex-col justify-between">
                <div className="mb-3">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                    Hierarki Chomsky (Type-2)
                  </span>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-1">
                    Regular ⊂ CFL ⊂ CS ⊂ RE
                  </h3>
                </div>
                <ChomskyHierarchySvg />
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                  Setiap Regular Language otomatis adalah CFL, tetapi tidak sebaliknya. Di luar CFL terdapat bahasa Context-Sensitive (Type-1) dan Recursively Enumerable (Type-0).
                </p>
              </div>
            </div>
          </ScrollRevealSection>

          {/* WHY */}
          <ScrollRevealSection id="why" className="scroll-mt-32 space-y-8">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
                02 · Why
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                Mengapa CFL Dibutuhkan &amp; Apa Batasannya?
              </h2>
            </div>

            <div className="surface-card rounded-2xl border-t-4 border-t-indigo-500 p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    Melampaui Keterbatasan Regular Language
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    Regular Language hanya memiliki memori berhingga sebesar jumlah state DFA. Akibatnya, bahasa seperti{' '}
                    <MathFormula latex="\{a^n b^n \mid n \ge 1\}" /> atau tanda kurung bersarang tak terbatas gagal dikenali karena DFA tidak dapat menghitung kedalaman rekursi. CFL mengatasi keterbatasan ini sehingga mampu memodelkan tanda kurung, ekspresi aritmetika, dan struktur sintaks bahasa pemrograman.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    Batas Kemampuan CFL (Bahasa Non-CFL)
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    Meskipun kuat untuk struktur simetris 2 arah, CFL juga memiliki batas karena mesin pengenalnya (PDA) hanya memiliki <strong>satu stack LIFO</strong>. Oleh sebab itu, bahasa seperti{' '}
                    <MathFormula latex="\{a^n b^n c^n \mid n \ge 1\}" /> (tiga hitungan simultan) dan{' '}
                    <MathFormula latex="\{ww \mid w \in \{a,b\}^*\}" /> (duplikasi searah FIFO) <strong>BUKAN CFL</strong>.
                  </p>
                </div>
              </div>

              <RegularVsCfgSvg />
            </div>
          </ScrollRevealSection>

          {/* HOW */}
          <ScrollRevealSection id="how" className="scroll-mt-32 space-y-8">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
                03 · How
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                Cara Membentuk &amp; Membuktikan CFL
              </h2>
            </div>

            {/* (a) Cara Menghasilkan & (b) Cara Membuktikan CFL */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 surface-card rounded-2xl border-t-4 border-t-cyan-500 p-6 space-y-4">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                  (a) &amp; (b) Pembangkitan &amp; Pembuktian CFL
                </span>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  CFG sebagai Alat Pembentuk CFL
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  Untuk membuktikan bahwa suatu bahasa <MathFormula latex="L" /> adalah CFL, kita cukup <strong>membangun CFG <MathFormula latex="G" /></strong> (dengan aturan produksi <MathFormula latex="A \to \gamma" />, <MathFormula latex="A \in V" />, <MathFormula latex="\gamma \in (V \cup \Sigma)^*" />) sedemikian sehingga <MathFormula latex="L(G) = L" />, atau membangun <strong>PDA</strong> yang mengenalinya.
                </p>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  <li><strong>Leftmost derivation:</strong> selalu mengganti nonterminal paling kiri pada setiap langkah.</li>
                  <li><strong>Rightmost derivation:</strong> selalu mengganti nonterminal paling kanan pada setiap langkah.</li>
                  <li><strong>Parse tree:</strong> pohon sintaks yang menunjukkan struktur hierarki suatu string dalam CFL.</li>
                </ul>
              </div>

              <div className="lg:col-span-7 surface-card rounded-2xl border-t-4 border-t-indigo-500 p-6 space-y-4">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Ambiguitas Grammar
                </span>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Satu String dalam CFL, Dua Parse Tree Berbeda
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  Bahasa yang sama bisa didefinisikan oleh CFG berbeda. Pada grammar ambigu{' '}
                  <MathFormula latex="E \to E+E \mid E*E \mid (E) \mid \text{id}" />, string{' '}
                  <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">id + id * id</code>{' '}
                  memiliki 2 parse tree berbeda. Untuk menghilangkannya, gunakan grammar berpresedensi:{' '}
                  <MathFormula latex="E \to E+T \mid T,\; T \to T*F \mid F,\; F \to (E) \mid \text{id}" />.
                </p>
                <AmbiguitySvg />
              </div>
            </div>

            {/* (c) Cara Membuktikan Bukan CFL: Pumping Lemma CFL */}
            <div className="surface-card rounded-2xl border-t-4 border-t-cyan-500 p-6 sm:p-8 space-y-5">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                  (c) Pembuktian Bahasa Bukan CFL
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  Pumping Lemma untuk Context-Free Language
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  Jika <MathFormula latex="L" /> adalah CFL, maka terdapat konstanta panjang pemompaan <MathFormula latex="p \ge 1" /> sehingga setiap string <MathFormula latex="s \in L" /> dengan <MathFormula latex="|s| \ge p" /> dapat dipecah menjadi lima bagian <MathFormula latex="s = uvxyz" /> yang memenuhi tiga syarat:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-slate-100/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
                  <div className="font-mono text-sm font-bold text-indigo-600 dark:text-cyan-300">
                    1. <MathFormula latex="|vy| \ge 1" />
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Minimal salah satu bagian yang dipompa (<MathFormula latex="v" /> atau <MathFormula latex="y" />) tidak boleh kosong.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-100/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
                  <div className="font-mono text-sm font-bold text-indigo-600 dark:text-cyan-300">
                    2. <MathFormula latex="|vxy| \le p" />
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Bagian tengah yang memuat segmen pompa dibatasi oleh panjang <MathFormula latex="p" />.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-100/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
                  <div className="font-mono text-sm font-bold text-indigo-600 dark:text-cyan-300">
                    3. <MathFormula latex="\forall i \ge 0,\; uv^i x y^i z \in L" />
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Menghapus (<MathFormula latex="i=0" />) atau mengulang (<MathFormula latex="i \ge 2" />) bagian <MathFormula latex="v" /> dan <MathFormula latex="y" /> tetap menghasilkan anggota <MathFormula latex="L" />.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/30 space-y-2 text-sm text-slate-800 dark:text-slate-200">
                <div className="font-bold text-indigo-700 dark:text-cyan-300">
                  Contoh Bukti Kontradiksi: <MathFormula latex="L = \{a^n b^n c^n \mid n \ge 1\}" /> bukan CFL
                </div>
                <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm leading-relaxed">
                  <li>Andaikan <MathFormula latex="L" /> adalah CFL dengan panjang pemompaan <MathFormula latex="p" />. Pilih string <MathFormula latex="s = a^p b^p c^p \in L" /> (<MathFormula latex="|s| = 3p \ge p" />).</li>
                  <li>Karena <MathFormula latex="|vxy| \le p" />, segmen <MathFormula latex="vxy" /> tidak mungkin menjangkau ketiga blok huruf <MathFormula latex="a" />, <MathFormula latex="b" />, dan <MathFormula latex="c" /> sekaligus—maksimal hanya memuat dua jenis huruf berturutan (<MathFormula latex="a" /> &amp; <MathFormula latex="b" />, atau <MathFormula latex="b" /> &amp; <MathFormula latex="c" />).</li>
                  <li>Akibatnya, memompa dengan <MathFormula latex="i = 2" /> (<MathFormula latex="uv^2 x y^2 z" />) akan menambah jumlah minimal satu huruf (karena <MathFormula latex="|vy| \ge 1" />) tanpa menambah huruf ketiga yang berada di luar <MathFormula latex="vxy" />.</li>
                  <li>Jumlah <MathFormula latex="a, b, c" /> menjadi tidak sama, sehingga <MathFormula latex="uv^2 x y^2 z \notin L" />. Kontradiksi! Jadi <MathFormula latex="\{a^n b^n c^n\}" /> <strong>bukan CFL</strong>.</li>
                </ol>
              </div>
            </div>

            <DerivationStepper />
          </ScrollRevealSection>

          {/* MESIN LOGIC: PDA */}
          <ScrollRevealSection id="mesin-logic" className="scroll-mt-32 space-y-8">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
                04 · Mesin Logic
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                Pushdown Automata (PDA) sebagai Pengenal CFL
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-6 surface-card rounded-2xl border-t-4 border-t-cyan-500 p-6 sm:p-7 space-y-5">
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                    What · Mesin Pengenal CFL
                  </span>
                  <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    PDA = NFA + Stack (6-Tuple)
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong>Pushdown Automata (PDA)</strong> adalah mesin abstrak berupa NFA yang dilengkapi satu <strong>stack LIFO</strong> untuk mengenali seluruh bahasa dalam kelas CFL. Secara formal PDA didefinisikan sebagai 6-tuple:
                </p>

                <div className="p-4 rounded-xl bg-slate-100/90 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-center">
                  <MathFormula latex="M = (Q, \Sigma, \Gamma, \delta, q_0, F)" displayMode />
                </div>

                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  <li><MathFormula latex="Q" />: himpunan state berhingga; <MathFormula latex="q_0 \in Q" /> state awal; <MathFormula latex="F \subseteq Q" /> himpunan final state.</li>
                  <li><MathFormula latex="\Sigma" />: alfabet input; <MathFormula latex="\Gamma" />: alfabet simbol stack (termasuk penanda dasar <MathFormula latex="Z_0" />).</li>
                  <li>
                    <MathFormula latex="\delta" />: fungsi transisi berbentuk{' '}
                    <MathFormula latex="\delta(q, a, X) = (p, \gamma)" /> (atau himpunan pasangan untuk NPDA) dengan <MathFormula latex="a \in \Sigma_\varepsilon" />, <MathFormula latex="X \in \Gamma_\varepsilon" />, <MathFormula latex="\gamma \in \Gamma^*" />.
                  </li>
                </ul>

                <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <p>
                    <strong>Cara Penerimaan:</strong> Suatu string diterima jika input habis dan mesin mencapai <em>final state</em> (<MathFormula latex="q \in F" />), atau secara ekuivalen saat <em>stack menjadi kosong</em>.
                  </p>
                  <p>
                    <strong>Ekuivalensi &amp; Nondeterminisme:</strong> Suatu bahasa merupakan CFL jika dan hanya jika ada PDA yang mengenalinya (<strong>CFL ≡ PDA</strong>). Berbeda dari NFA vs DFA, <strong>PDA nondeterministik (NPDA)</strong> secara ketat lebih kuat daripada <strong>DPDA</strong>.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6 surface-card rounded-2xl border-t-4 border-t-indigo-500 p-6 sm:p-7 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    How · Mekanisme Baca, Push &amp; Pop
                  </span>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mt-1">
                    Pita Input, Kepala Baca &amp; Stack LIFO
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                    Pada setiap langkah, kepala baca membaca simbol input (atau <MathFormula latex="\varepsilon" />), mencocokkan dan mengambil simbol puncak stack (<em>pop</em>), berpindah state, lalu mendorong simbol baru (<em>push</em>) ke puncak stack.
                  </p>
                </div>

                <PdaArchitectureSvg />

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Stack menyimpan memori bersarang secara terbalik (LIFO), persis sesuai dengan kebutuhan pencocokan bahasa CFL seperti <code className="font-mono">aⁿbⁿ</code> dan tanda kurung seimbang.
                </p>
              </div>
            </div>

            <PdaSimulator />
          </ScrollRevealSection>

          {/* EXAMPLES */}
          <ScrollRevealSection id="examples" className="scroll-mt-32 space-y-8">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
                05 · Examples
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                Contoh Bahasa CFL, Non-CFL &amp; Uji String
              </h2>
            </div>

            <ExamplesTester />
          </ScrollRevealSection>

          {/* RINGKASAN & KUIS */}
          <ScrollRevealSection id="evaluasi" className="space-y-8">
            <QuizSection />
          </ScrollRevealSection>

          {/* Bottom Material Navigation */}
          <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/70 text-slate-800 dark:text-slate-200 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <ChevronLeftIcon className="w-4 h-4" />
              <span>Kembali ke Beranda</span>
            </Link>

            <Link
              href="/pemanfaatan-tbfa"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-pink-500 text-slate-950 text-sm font-bold shadow-lg shadow-amber-500/20 hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
            >
              <span>Lanjut ke Materi 2: Pemanfaatan TBFA</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
