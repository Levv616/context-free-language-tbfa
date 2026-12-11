'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

type ConceptFilter = 'Semua' | 'Regular' | 'CFL' | 'Turing Machine';

interface AppCardData {
  id: string;
  title: string;
  concepts: Exclude<ConceptFilter, 'Semua'>[];
  subtitle: string;
  description: string;
  svg: React.ReactNode;
}

const FILTER_OPTIONS: { id: ConceptFilter; label: string }[] = [
  { id: 'Semua', label: 'Semua Konsep' },
  { id: 'Regular', label: 'Regular' },
  { id: 'CFL', label: 'CFL' },
  { id: 'Turing Machine', label: 'Turing Machine' },
];

const APPLICATION_CARDS: AppCardData[] = [
  {
    id: 'compiler-lexer-parser',
    title: 'Compiler & Interpreter (Lexer & Parser)',
    concepts: ['Regular', 'CFL'],
    subtitle: 'DFA + CFG dalam notasi BNF & PDA',
    description:
      'Lexer memanfaatkan ekspresi regular dan DFA untuk memecah kode sumber menjadi token. Parser lalu memakai CFG dalam notasi Backus-Naur Form (BNF) serta mekanisme stack untuk memvalidasi struktur sintaks.',
    svg: (
      <svg viewBox="0 0 120 72" className="w-24 h-14 shrink-0" aria-hidden="true">
        <rect x="6" y="12" width="42" height="48" rx="8" className="fill-amber-500/15 stroke-amber-500" strokeWidth="1.6" />
        <text x="27" y="34" textAnchor="middle" className="fill-amber-600 dark:fill-amber-300 text-[10px] font-mono font-bold">LEXER</text>
        <text x="27" y="48" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8px] font-mono">DFA</text>
        <path d="M51 36h18m-5-4 5 4-5 4" className="stroke-pink-500" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="72" y="12" width="42" height="48" rx="8" className="fill-pink-500/15 stroke-pink-500" strokeWidth="1.6" />
        <text x="93" y="34" textAnchor="middle" className="fill-pink-600 dark:fill-pink-300 text-[10px] font-mono font-bold">PARSER</text>
        <text x="93" y="48" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8px] font-mono">CFG/PDA</text>
      </svg>
    ),
  },
  {
    id: 'structured-data',
    title: 'Validasi & Parsing HTML, XML, dan JSON',
    concepts: ['CFL'],
    subtitle: 'Rekursi tag & objek bersarang',
    description:
      'Pasangan tag pembuka-penutup pada HTML/XML maupun objek dan array bersarang pada JSON tidak bisa ditangani oleh memori berhingga. Parser CFG memastikan setiap blok dibuka dan ditutup dalam urutan bersarang yang valid.',
    svg: (
      <svg viewBox="0 0 120 72" className="w-24 h-14 shrink-0" aria-hidden="true">
        <rect x="10" y="10" width="100" height="52" rx="8" className="fill-amber-500/10 stroke-amber-500/70" strokeWidth="1.5" />
        <text x="22" y="29" className="fill-amber-600 dark:fill-amber-300 text-[10px] font-mono">&lt;section&gt;</text>
        <text x="32" y="42" className="fill-pink-600 dark:fill-pink-300 text-[10px] font-mono">{'{ "a": [1] }'}</text>
        <text x="22" y="55" className="fill-amber-600 dark:fill-amber-300 text-[10px] font-mono">&lt;/section&gt;</text>
      </svg>
    ),
  },
  {
    id: 'regex-search',
    title: 'Regex & Pencarian Teks (Kekuatan vs Batasan)',
    concepts: ['Regular', 'CFL'],
    subtitle: 'Efisiensi pola linear vs struktur bersarang',
    description:
      'Regex standar (setara DFA/NFA) sangat cepat untuk validasi email, IP, atau log teks karena berjalan dalam waktu linear. Namun saat pola menuntut keseimbangan kurung atau tag bersarang tak terbatas, kemampuannya berhenti dan perlu ditingkatkan ke CFL.',
    svg: (
      <svg viewBox="0 0 120 72" className="w-24 h-14 shrink-0" aria-hidden="true">
        <rect x="8" y="16" width="104" height="40" rx="8" className="fill-slate-200/70 dark:fill-slate-800 stroke-amber-500/70" strokeWidth="1.5" />
        <text x="60" y="34" textAnchor="middle" className="fill-amber-600 dark:fill-amber-300 text-[11px] font-mono font-bold">/[a-z]+\d*/</text>
        <text x="60" y="49" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[9px]">Regular vs CFL</text>
      </svg>
    ),
  },
  {
    id: 'nlp-parsing',
    title: 'Natural Language Processing (NLP)',
    concepts: ['CFL'],
    subtitle: 'Parsing struktur frasa kalimat',
    description:
      'Dalam pemrosesan bahasa alami, constituency parsing memecah kalimat menjadi hierarki frasa nomina (NP) dan frasa verba (VP) memakai aturan CFG. Struktur pohon ini membantu sistem memahami hubungan subjek-predikat dan mendeteksi ambiguitas.',
    svg: (
      <svg viewBox="0 0 120 72" className="w-24 h-14 shrink-0" aria-hidden="true">
        <line x1="60" y1="16" x2="32" y2="48" className="stroke-amber-500" strokeWidth="1.6" />
        <line x1="60" y1="16" x2="88" y2="48" className="stroke-pink-500" strokeWidth="1.6" />
        <circle cx="60" cy="16" r="10" className="fill-amber-500" />
        <text x="60" y="19" textAnchor="middle" className="fill-slate-950 text-[9px] font-mono font-bold">S</text>
        <circle cx="32" cy="50" r="11" className="fill-orange-500" />
        <text x="32" y="53" textAnchor="middle" className="fill-white text-[9px] font-mono font-bold">NP</text>
        <circle cx="88" cy="50" r="11" className="fill-pink-500" />
        <text x="88" y="53" textAnchor="middle" className="fill-white text-[9px] font-mono font-bold">VP</text>
      </svg>
    ),
  },
  {
    id: 'protocol-fsm',
    title: 'Desain Protokol & Sistem Kontrol',
    concepts: ['Regular'],
    subtitle: 'Finite State Machine (FSM)',
    description:
      'Protokol jaringan seperti state handshake TCP, sistem lampu lalu lintas, hingga embedded controller dirancang sebagai FSM. Setiap event memicu transisi state yang terdefinisi jelas sehingga perilaku sistem aman dan bebas kondisi tak terduga.',
    svg: (
      <svg viewBox="0 0 120 72" className="w-24 h-14 shrink-0" aria-hidden="true">
        <circle cx="28" cy="36" r="13" className="fill-amber-500/20 stroke-amber-500" strokeWidth="1.6" />
        <text x="28" y="39" textAnchor="middle" className="fill-amber-700 dark:fill-amber-200 text-[9px] font-mono font-bold">SYN</text>
        <path d="M43 32h34m-5-4 5 4-5 4" className="stroke-pink-500" strokeWidth="1.6" fill="none" />
        <circle cx="92" cy="36" r="13" className="fill-pink-500/20 stroke-pink-500" strokeWidth="1.6" />
        <text x="92" y="39" textAnchor="middle" className="fill-pink-700 dark:fill-pink-200 text-[9px] font-mono font-bold">ACK</text>
      </svg>
    ),
  },
  {
    id: 'code-editor-brackets',
    title: 'Bracket Matching & Syntax Highlighting',
    concepts: ['CFL'],
    subtitle: 'Deteksi kurung & pewarnaan sintaks IDE',
    description:
      'Editor kode seperti VS Code memeriksa pasangan tanda kurung (), [], {} secara real-time memakai mekanisme stack. Selain itu, incremental CFG parser (seperti Tree-sitter) membangun pohon sintaks agar syntax highlighting tetap akurat saat kode disunting.',
    svg: (
      <svg viewBox="0 0 120 72" className="w-24 h-14 shrink-0" aria-hidden="true">
        <rect x="8" y="10" width="104" height="52" rx="8" className="fill-slate-900 stroke-pink-500/70" strokeWidth="1.5" />
        <text x="18" y="32" className="fill-amber-400 text-[11px] font-mono font-bold">{'fn('}</text>
        <text x="41" y="32" className="fill-pink-400 text-[11px] font-mono font-bold">{'[x]'}</text>
        <text x="64" y="32" className="fill-amber-400 text-[11px] font-mono font-bold">{') {'}</text>
        <text x="18" y="50" className="fill-orange-300 text-[10px] font-mono">{'  return x;'}</text>
        <text x="92" y="50" className="fill-amber-400 text-[11px] font-mono font-bold">{'}'}</text>
      </svg>
    ),
  },
  {
    id: 'model-checking',
    title: 'Model Checking & Verifikasi Perangkat Lunak',
    concepts: ['Turing Machine'],
    subtitle: 'Verifikasi sifat & batas komputasi umum',
    description:
      'Untuk memverifikasi bahwa perangkat lunak bebas deadlock atau memenuhi spesifikasi temporal, model checker menelusuri ruang state sistem. Pada program umum dengan memori tak terbatas, analisis properti seperti halting atau kesetaraan program menyentuh batas ekspresivitas Turing Machine.',
    svg: (
      <svg viewBox="0 0 120 72" className="w-24 h-14 shrink-0" aria-hidden="true">
        <rect x="8" y="18" width="104" height="24" rx="5" className="fill-pink-500/15 stroke-pink-500" strokeWidth="1.5" />
        <line x1="34" y1="18" x2="34" y2="42" className="stroke-pink-500/60" strokeWidth="1.2" />
        <line x1="60" y1="18" x2="60" y2="42" className="stroke-pink-500/60" strokeWidth="1.2" />
        <line x1="86" y1="18" x2="86" y2="42" className="stroke-pink-500/60" strokeWidth="1.2" />
        <text x="21" y="34" textAnchor="middle" className="fill-amber-600 dark:fill-amber-300 text-[10px] font-mono font-bold">q0</text>
        <text x="47" y="34" textAnchor="middle" className="fill-pink-600 dark:fill-pink-300 text-[10px] font-mono font-bold">⊢</text>
        <text x="73" y="34" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-300 text-[10px] font-mono font-bold">✓</text>
        <text x="99" y="34" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">⊔</text>
        <text x="60" y="58" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[9px] font-mono">Verify State Space</text>
      </svg>
    ),
  },
];

interface CompilerStage {
  id: string;
  step: number;
  label: string;
  shortTag: string;
  concept: string;
  explanation: string;
  exampleTitle: string;
  exampleCode: string;
}

const COMPILER_STAGES: CompilerStage[] = [
  {
    id: 'source',
    step: 1,
    label: 'Source Code',
    shortTag: 'Teks Input',
    concept: 'Alfabet Karakter Σ*',
    explanation:
      'Compiler menerima aliran karakter mentah dari berkas program yang ditulis developer. Pada tahap ini, kode belum memiliki struktur token maupun pohon sintaks.',
    exampleTitle: 'Contoh Masukan Mentah',
    exampleCode: 'let total = (harga + pajak) * 2;',
  },
  {
    id: 'lexer',
    step: 2,
    label: 'Lexer',
    shortTag: 'Regular / DFA',
    concept: 'Regular Language & DFA',
    explanation:
      'Lexical analyzer (scanner) memakai pola Regular Expression yang dikompilasi menjadi DFA untuk mengelompokkan karakter menjadi token bermakna sambil mengabaikan spasi dan komentar.',
    exampleTitle: 'Deretan Token Hasil Lexer',
    exampleCode: "[KW:'let', ID:'total', OP:'=', LPAREN, ID:'harga', OP:'+', ID:'pajak', RPAREN, OP:'*', NUM:2, SEMI]",
  },
  {
    id: 'parser',
    step: 3,
    label: 'Parser',
    shortTag: 'CFG / PDA',
    concept: 'Context-Free Language (CFG & PDA)',
    explanation:
      'Syntax analyzer memeriksa apakah urutan token mematuhi aturan tata bahasa CFG (misalnya spesifikasi BNF) dengan bantuan stack untuk mencocokkan tanda kurung dan blok bersarang.',
    exampleTitle: 'Aturan Produksi CFG yang Dipakai',
    exampleCode: 'Stmt → let id = Expr ;\nExpr → Expr + Term | Term\nTerm → Term * Factor | Factor\nFactor → ( Expr ) | id | num',
  },
  {
    id: 'tree',
    step: 4,
    label: 'Parse Tree',
    shortTag: 'AST / Hierarki',
    concept: 'Representasi Hierarki CFG',
    explanation:
      'Hasil parsing dibentuk menjadi Parse Tree / Abstract Syntax Tree (AST) yang merepresentasikan prioritas operator dan cakupan blok kode secara eksplisit.',
    exampleTitle: 'Struktur Pohon (AST) Terbentuk',
    exampleCode: "Assign('total')\n └─ Mul (*)\n     ├─ Add (+): harga, pajak\n     └─ Literal: 2",
  },
  {
    id: 'semantic',
    step: 5,
    label: 'Analisis Semantik',
    shortTag: 'Context-Sensitive',
    concept: 'Di Luar CFL (Tabel Simbol & Tipe)',
    explanation:
      'Pemeriksaan apakah variabel sudah dideklarasikan sebelum dipakai serta kecocokan tipe data bersifat context-sensitive—tidak cukup hanya memakai CFG, sehingga dibantu tabel simbol.',
    exampleTitle: 'Validasi Tabel Simbol & Tipe',
    exampleCode: "Check: 'harga' (int) + 'pajak' (int) → int\nCheck: 'total' dideklarasikan di scope lokal → Valid",
  },
  {
    id: 'codegen',
    step: 6,
    label: 'Kode Target',
    shortTag: 'IR / Machine Code',
    concept: 'Komputasi Umum (Turing-Complete)',
    explanation:
      'Tahap akhir menerjemahkan AST yang tervalidasi menjadi Intermediate Representation (IR), bytecode, atau instruksi mesin siap eksekusi beserta optimasinya.',
    exampleTitle: 'Three-Address Code / Bytecode',
    exampleCode: 't1 = harga + pajak\nt2 = t1 * 2\ntotal = t2',
  },
];

export function ApplicationsGrid() {
  const [selectedFilter, setSelectedFilter] = useState<ConceptFilter>('Semua');

  const filteredCards =
    selectedFilter === 'Semua'
      ? APPLICATION_CARDS
      : APPLICATION_CARDS.filter((card) => card.concepts.includes(selectedFilter));

  return (
    <div className="space-y-6">
      {/* Concept Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filter aplikasi berdasarkan konsep TBFA"
          className="flex flex-wrap items-center gap-2"
        >
          {FILTER_OPTIONS.map((opt) => {
            const isActive = selectedFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedFilter(opt.id)}
                className={`px-3.5 py-2 rounded-lg border text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500 to-pink-500 text-slate-950 border-transparent shadow-md shadow-amber-500/20'
                    : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 hover:border-amber-400'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
          Menampilkan {filteredCards.length} dari {APPLICATION_CARDS.length} penerapan
        </p>
      </div>

      {/* 7 SVG-illustrated Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCards.map((card) => (
          <article
            key={card.id}
            data-testid={`app-card-${card.id}`}
            className="surface-card surface-card-hover rounded-2xl border-t-4 border-t-amber-500 p-6 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-mono font-medium text-amber-600 dark:text-amber-400">
                    {card.subtitle}
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-1">
                    {card.title}
                  </h3>
                </div>
                {card.svg}
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {card.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-200/80 dark:border-slate-800/80">
              {card.concepts.map((concept) => (
                <span
                  key={concept}
                  className="px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/25"
                >
                  {concept}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function InteractiveCompilerFlow() {
  const [activeStageId, setActiveStageId] = useState<string>('lexer');
  const svgRef = useRef<SVGSVGElement>(null);

  const activeStage =
    COMPILER_STAGES.find((stage) => stage.id === activeStageId) ?? COMPILER_STAGES[0];

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      const paths = gsap.utils.toArray<SVGPathElement>('.compiler-flow-arrow', svgRef.current);
      paths.forEach((p) => {
        const len = p.getTotalLength ? p.getTotalLength() : 32;
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(p, {
          strokeDashoffset: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: svgRef.current,
            start: 'top 98%',
            once: true,
          },
        });
      });
    },
    { scope: svgRef }
  );

  return (
    <div className="surface-card rounded-2xl border-t-4 border-t-pink-500 p-5 sm:p-7 space-y-6 min-w-0 max-w-full overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Alur Pipeline Compiler Interaktif (6 Tahap)
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Klik salah satu tahap pada diagram atau tombol di bawah untuk melihat peran teori otomata serta contoh nyatanya.
          </p>
        </div>
        <span className="text-xs font-mono font-semibold text-pink-600 dark:text-pink-300 shrink-0">
          Tahap {activeStage.step} / {COMPILER_STAGES.length}
        </span>
      </div>

      {/* Interactive SVG Pipeline Diagram */}
      <div className="w-full max-w-full overflow-x-auto pb-1">
        <div className="min-w-[740px]">
          <svg
            ref={svgRef}
            viewBox="0 0 880 124"
            className="w-full h-auto"
            role="img"
            aria-label="Diagram alur compiler 6 tahap: Source Code, Lexer, Parser, Parse Tree, Analisis Semantik, dan Kode Target"
          >
            {COMPILER_STAGES.map((stage, idx) => {
              const x = 10 + idx * 145;
              const isSelected = stage.id === activeStageId;
              const strokeCls = isSelected
                ? 'stroke-pink-500'
                : idx % 2 === 0
                  ? 'stroke-amber-500/60'
                  : 'stroke-pink-500/60';
              const fillCls = isSelected
                ? 'fill-amber-500/20 dark:fill-pink-500/20'
                : 'fill-slate-100/90 dark:fill-slate-900/80';

              return (
                <g key={stage.id}>
                  <g
                    onClick={() => setActiveStageId(stage.id)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={x}
                      y="18"
                      width="124"
                      height="84"
                      rx="14"
                      className={`${fillCls} ${strokeCls} transition-colors`}
                      strokeWidth={isSelected ? '2.4' : '1.4'}
                    />
                    <text
                      x={x + 62}
                      y="40"
                      textAnchor="middle"
                      className={`text-[10px] font-mono font-bold ${
                        isSelected
                          ? 'fill-pink-600 dark:fill-pink-300'
                          : 'fill-amber-600 dark:fill-amber-400'
                      }`}
                    >
                      0{stage.step} · TAHAP
                    </text>
                    <text
                      x={x + 62}
                      y="62"
                      textAnchor="middle"
                      className="fill-slate-900 dark:fill-white text-[12px] font-bold"
                    >
                      {stage.label}
                    </text>
                    <text
                      x={x + 62}
                      y="82"
                      textAnchor="middle"
                      className="fill-slate-600 dark:fill-slate-400 text-[10px] font-mono"
                    >
                      {stage.shortTag}
                    </text>
                  </g>

                  {idx < COMPILER_STAGES.length - 1 && (
                    <g>
                      <path
                        d={`M ${x + 126} 60 L ${x + 143} 60`}
                        className="compiler-flow-arrow stroke-amber-500"
                        strokeWidth="2"
                        fill="none"
                      />
                      <path
                        d={`M ${x + 138} 56 L ${x + 143} 60 L ${x + 138} 64`}
                        className="stroke-amber-500"
                        strokeWidth="2"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Accessible Native Stage Buttons */}
      <div
        role="tablist"
        aria-label="Pilih tahap alur compiler"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"
      >
        {COMPILER_STAGES.map((stage) => {
          const isSelected = stage.id === activeStageId;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveStageId(stage.id)}
              className={`px-3 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                isSelected
                  ? 'border-pink-500 bg-gradient-to-r from-amber-500/15 to-pink-500/15 text-slate-900 dark:text-white'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 hover:border-amber-400'
              }`}
            >
              <div className="text-[11px] font-mono font-bold text-amber-600 dark:text-amber-400">
                {stage.step}. {stage.shortTag}
              </div>
              <div className="text-xs font-semibold truncate">{stage.label}</div>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail Card */}
      <div
        data-testid="compiler-stage-detail"
        className="grid grid-cols-1 lg:grid-cols-12 gap-5 p-5 rounded-xl bg-slate-100/90 dark:bg-[#0E1428] border border-slate-200 dark:border-slate-800"
      >
        <div className="lg:col-span-6 space-y-2.5">
          <div className="inline-block px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-pink-500/15 text-pink-700 dark:text-pink-300">
            Konsep: {activeStage.concept}
          </div>
          <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Tahap {activeStage.step}: {activeStage.label} ({activeStage.shortTag})
          </h4>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {activeStage.explanation}
          </p>
        </div>

        <div className="lg:col-span-6 space-y-2">
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            {activeStage.exampleTitle}
          </div>
          <pre className="p-3.5 rounded-lg bg-slate-900 text-amber-200 border border-slate-800 font-mono text-xs overflow-x-auto leading-relaxed whitespace-pre-wrap">
            {activeStage.exampleCode}
          </pre>
        </div>
      </div>
    </div>
  );
}
