'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ChomskyHierarchySvg() {
  const containerRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      gsap.from('.chomsky-ring', {
        scale: 0.92,
        opacity: 0,
        transformOrigin: 'center center',
        duration: 0.5,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 98%',
          once: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <svg
      ref={containerRef}
      viewBox="0 0 430 295"
      className="w-full h-auto max-w-md mx-auto"
      role="img"
      aria-label="Diagram himpunan bersarang Hierarki Chomsky: Regular ⊂ CFL ⊂ Context-Sensitive ⊂ Recursively Enumerable"
    >
      {/* Type 0 */}
      <g className="chomsky-ring">
        <rect
          x="10"
          y="10"
          width="410"
          height="275"
          rx="24"
          className="fill-slate-100/70 dark:fill-slate-800/40 stroke-slate-300 dark:stroke-slate-700"
          strokeWidth="1.5"
        />
        <text x="215" y="34" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[12px] font-semibold">
          Type-0 · Recursively Enumerable (Turing Machine)
        </text>
      </g>

      {/* Type 1 */}
      <g className="chomsky-ring">
        <rect
          x="38"
          y="48"
          width="354"
          height="220"
          rx="20"
          className="fill-slate-200/60 dark:fill-slate-800/70 stroke-slate-400/70 dark:stroke-slate-600"
          strokeWidth="1.5"
        />
        <text x="215" y="72" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[12px] font-semibold">
          Type-1 · Context-Sensitive (contoh: {'{aⁿbⁿcⁿ}'})
        </text>
      </g>

      {/* Type 2 CFL Highlighted */}
      <g className="chomsky-ring">
        <rect
          x="68"
          y="88"
          width="294"
          height="162"
          rx="18"
          className="fill-indigo-500/15 stroke-indigo-500"
          strokeWidth="2.2"
        />
        <text x="215" y="114" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-300 text-[13px] font-bold">
          Type-2 · Context-Free Language (CFL)
        </text>
        <text x="215" y="133" textAnchor="middle" className="fill-indigo-700/80 dark:fill-indigo-200/80 text-[11px]">
          Dihasilkan CFG · Dikenali PDA · Contoh: {'{aⁿbⁿ}'}, wwᴿ
        </text>
      </g>

      {/* Type 3 Regular */}
      <g className="chomsky-ring">
        <rect
          x="108"
          y="152"
          width="214"
          height="82"
          rx="14"
          className="fill-cyan-500/15 stroke-cyan-500"
          strokeWidth="1.8"
        />
        <text x="215" y="184" textAnchor="middle" className="fill-cyan-700 dark:fill-cyan-300 text-[12px] font-bold">
          Type-3 · Regular Language
        </text>
        <text x="215" y="204" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px]">
          Dikenali DFA / NFA · Tanpa stack
        </text>
      </g>
    </svg>
  );
}

export function RegularVsCfgSvg() {
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      const lines = gsap.utils.toArray<SVGGeometryElement>('.cmp-draw-line', svgRef.current);
      lines.forEach((line) => {
        const len = line.getTotalLength ? line.getTotalLength() : 120;
        gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(line, {
          strokeDashoffset: 0,
          duration: 0.65,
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
    <svg
      ref={svgRef}
      viewBox="0 0 780 235"
      className="w-full h-auto"
      role="img"
      aria-label="Perbandingan kemampuan Regular Language, Context-Free Language (CFL), dan bahasa di luar CFL"
    >
      {/* Panel 1: Regular */}
      <rect x="6" y="10" width="244" height="215" rx="14" className="fill-slate-100/80 dark:fill-slate-900/60 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
      <text x="22" y="34" className="fill-cyan-600 dark:fill-cyan-400 text-[12px] font-bold">
        1. Regular Language
      </text>
      <text x="22" y="52" className="fill-slate-600 dark:fill-slate-400 text-[11px]">
        Memori state terbatas (tanpa stack)
      </text>
      <circle cx="54" cy="110" r="17" className="fill-white dark:fill-slate-800 stroke-cyan-500" strokeWidth="1.8" />
      <text x="54" y="114" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[11px] font-mono">q0</text>
      <path d="M72 110 L118 110" className="cmp-draw-line stroke-cyan-500" strokeWidth="1.8" fill="none" />
      <circle cx="136" cy="110" r="17" className="fill-white dark:fill-slate-800 stroke-cyan-500" strokeWidth="1.8" />
      <text x="136" y="114" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[11px] font-mono">q1</text>
      <path d="M126 94 C118 68, 154 68, 146 94" className="cmp-draw-line stroke-rose-500" strokeWidth="1.8" fill="none" />
      <text x="136" y="70" textAnchor="middle" className="fill-rose-500 text-[10px] font-mono">a (siklus)</text>
      <rect x="20" y="156" width="216" height="52" rx="8" className="fill-rose-500/10 stroke-rose-500/40" strokeWidth="1" />
      <text x="30" y="177" className="fill-rose-600 dark:fill-rose-300 text-[11px] font-semibold">
        ✗ Gagal pada {'{aⁿbⁿ}'}
      </text>
      <text x="30" y="195" className="fill-slate-600 dark:fill-slate-400 text-[10px]">
        Tidak dapat menghitung n tak terbatas
      </text>

      {/* Panel 2: CFL */}
      <rect x="268" y="10" width="244" height="215" rx="14" className="fill-slate-100/80 dark:fill-slate-900/60 stroke-indigo-500/60" strokeWidth="1.5" />
      <text x="284" y="34" className="fill-indigo-600 dark:fill-indigo-400 text-[12px] font-bold">
        2. Context-Free Language
      </text>
      <text x="284" y="52" className="fill-slate-600 dark:fill-slate-400 text-[11px]">
        Rekursi CFG &amp; 1 Stack LIFO (PDA)
      </text>
      <line x1="390" y1="80" x2="342" y2="118" className="cmp-draw-line stroke-indigo-400" strokeWidth="1.8" />
      <line x1="390" y1="80" x2="390" y2="118" className="cmp-draw-line stroke-indigo-400" strokeWidth="1.8" />
      <line x1="390" y1="80" x2="438" y2="118" className="cmp-draw-line stroke-indigo-400" strokeWidth="1.8" />
      <circle cx="390" cy="80" r="12" className="fill-indigo-600" />
      <text x="390" y="84" textAnchor="middle" className="fill-white text-[11px] font-mono font-bold">S</text>
      <circle cx="342" cy="118" r="11" className="fill-cyan-600" />
      <text x="342" y="122" textAnchor="middle" className="fill-white text-[11px] font-mono">a</text>
      <circle cx="390" cy="118" r="11" className="fill-indigo-600" />
      <text x="390" y="122" textAnchor="middle" className="fill-white text-[11px] font-mono">S</text>
      <circle cx="438" cy="118" r="11" className="fill-cyan-600" />
      <text x="438" y="122" textAnchor="middle" className="fill-white text-[11px] font-mono">b</text>
      <rect x="282" y="156" width="216" height="52" rx="8" className="fill-emerald-500/10 stroke-emerald-500/40" strokeWidth="1" />
      <text x="292" y="177" className="fill-emerald-600 dark:fill-emerald-300 text-[11px] font-semibold">
        ✓ Mampu: {'{aⁿbⁿ}'}, kurung, ekspresi
      </text>
      <text x="292" y="195" className="fill-slate-600 dark:fill-slate-400 text-[10px]">
        Mencocokkan struktur bersarang 2 arah
      </text>

      {/* Panel 3: Beyond CFL */}
      <rect x="530" y="10" width="244" height="215" rx="14" className="fill-slate-100/80 dark:fill-slate-900/60 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
      <text x="546" y="34" className="fill-amber-600 dark:fill-amber-400 text-[12px] font-bold">
        3. Di Luar CFL (Non-CFL)
      </text>
      <text x="546" y="52" className="fill-slate-600 dark:fill-slate-400 text-[11px]">
        Melampaui kemampuan 1 stack PDA
      </text>
      <rect x="556" y="76" width="192" height="28" rx="6" className="fill-white dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
      <text x="652" y="94" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-mono">
        aⁿ bⁿ cⁿ (3 hitungan)
      </text>
      <rect x="556" y="112" width="192" height="28" rx="6" className="fill-white dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
      <text x="652" y="130" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-mono">
        w w (duplikasi FIFO)
      </text>
      <rect x="544" y="156" width="216" height="52" rx="8" className="fill-amber-500/10 stroke-amber-500/40" strokeWidth="1" />
      <text x="554" y="177" className="fill-amber-600 dark:fill-amber-300 text-[11px] font-semibold">
        ✗ Bukan CFL (Context-Sensitive)
      </text>
      <text x="554" y="195" className="fill-slate-600 dark:fill-slate-400 text-[10px]">
        Dibuktikan via Pumping Lemma CFL
      </text>
    </svg>
  );
}

export function AmbiguitySvg() {
  return (
    <svg
      viewBox="0 0 640 235"
      className="w-full h-auto"
      role="img"
      aria-label="Dua parse tree berbeda untuk string id + id * id pada grammar ambigu"
    >
      <rect x="8" y="8" width="298" height="218" rx="12" className="fill-slate-100/80 dark:fill-slate-900/60 stroke-amber-500/40" strokeWidth="1.2" />
      <text x="157" y="30" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[12px] font-bold">
        Pohon 1: (id + id) * id
      </text>
      <line x1="157" y1="54" x2="105" y2="96" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.6" />
      <line x1="157" y1="54" x2="157" y2="96" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.6" />
      <line x1="157" y1="54" x2="215" y2="96" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.6" />
      <line x1="105" y1="96" x2="55" y2="146" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.6" />
      <line x1="105" y1="96" x2="105" y2="146" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.6" />
      <line x1="105" y1="96" x2="155" y2="146" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.6" />

      <circle cx="157" cy="54" r="13" className="fill-indigo-600" />
      <text x="157" y="58" textAnchor="middle" className="fill-white text-[11px] font-mono">E</text>
      <circle cx="105" cy="96" r="13" className="fill-indigo-600" />
      <text x="105" y="100" textAnchor="middle" className="fill-white text-[11px] font-mono">E</text>
      <circle cx="157" cy="96" r="12" className="fill-cyan-500" />
      <text x="157" y="100" textAnchor="middle" className="fill-slate-950 text-[12px] font-mono font-bold">*</text>
      <circle cx="215" cy="96" r="13" className="fill-emerald-600" />
      <text x="215" y="100" textAnchor="middle" className="fill-white text-[11px] font-mono">id</text>

      <circle cx="55" cy="146" r="13" className="fill-emerald-600" />
      <text x="55" y="150" textAnchor="middle" className="fill-white text-[11px] font-mono">id</text>
      <circle cx="105" cy="146" r="12" className="fill-cyan-500" />
      <text x="105" y="150" textAnchor="middle" className="fill-slate-950 text-[12px] font-mono font-bold">+</text>
      <circle cx="155" cy="146" r="13" className="fill-emerald-600" />
      <text x="155" y="150" textAnchor="middle" className="fill-white text-[11px] font-mono">id</text>
      <text x="157" y="198" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">
        Menjumlahkan dulu baru dikali
      </text>

      <rect x="334" y="8" width="298" height="218" rx="12" className="fill-slate-100/80 dark:fill-slate-900/60 stroke-cyan-500/40" strokeWidth="1.2" />
      <text x="483" y="30" textAnchor="middle" className="fill-cyan-600 dark:fill-cyan-400 text-[12px] font-bold">
        Pohon 2: id + (id * id)
      </text>
      <line x1="483" y1="54" x2="425" y2="96" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.6" />
      <line x1="483" y1="54" x2="483" y2="96" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.6" />
      <line x1="483" y1="54" x2="535" y2="96" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.6" />
      <line x1="535" y1="96" x2="485" y2="146" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.6" />
      <line x1="535" y1="96" x2="535" y2="146" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.6" />
      <line x1="535" y1="96" x2="585" y2="146" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.6" />

      <circle cx="483" cy="54" r="13" className="fill-indigo-600" />
      <text x="483" y="58" textAnchor="middle" className="fill-white text-[11px] font-mono">E</text>
      <circle cx="425" cy="96" r="13" className="fill-emerald-600" />
      <text x="425" y="100" textAnchor="middle" className="fill-white text-[11px] font-mono">id</text>
      <circle cx="483" cy="96" r="12" className="fill-cyan-500" />
      <text x="483" y="100" textAnchor="middle" className="fill-slate-950 text-[12px] font-mono font-bold">+</text>
      <circle cx="535" cy="96" r="13" className="fill-indigo-600" />
      <text x="535" y="100" textAnchor="middle" className="fill-white text-[11px] font-mono">E</text>

      <circle cx="485" cy="146" r="13" className="fill-emerald-600" />
      <text x="485" y="150" textAnchor="middle" className="fill-white text-[11px] font-mono">id</text>
      <circle cx="535" cy="146" r="12" className="fill-cyan-500" />
      <text x="535" y="150" textAnchor="middle" className="fill-slate-950 text-[12px] font-mono font-bold">*</text>
      <circle cx="585" cy="146" r="13" className="fill-emerald-600" />
      <text x="585" y="150" textAnchor="middle" className="fill-white text-[11px] font-mono">id</text>
      <text x="483" y="198" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">
        Mengalikan dulu baru dijumlahkan
      </text>
    </svg>
  );
}

export function PdaArchitectureSvg() {
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      gsap.from('.pda-arch-part', {
        opacity: 0,
        y: 12,
        stagger: 0.1,
        duration: 0.45,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: svgRef.current,
          start: 'top 98%',
          once: true,
        },
      });
    },
    { scope: svgRef }
  );

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 560 260"
      className="w-full h-auto"
      role="img"
      aria-label="Arsitektur Pushdown Automata: pita input, kepala baca, kontrol state, dan stack vertikal"
    >
      <g className="pda-arch-part">
        <text x="20" y="26" className="fill-cyan-600 dark:fill-cyan-400 text-[12px] font-bold">
          1. Pita Input (Read-Only)
        </text>
        {['a', 'a', 'b', 'b', '⊔'].map((ch, idx) => (
          <g key={idx}>
            <rect
              x={20 + idx * 54}
              y="36"
              width="52"
              height="40"
              rx="6"
              className={
                idx === 1
                  ? 'fill-cyan-500/20 stroke-cyan-500'
                  : 'fill-slate-100 dark:fill-slate-800/80 stroke-slate-300 dark:stroke-slate-700'
              }
              strokeWidth={idx === 1 ? '2' : '1.2'}
            />
            <text
              x={46 + idx * 54}
              y="62"
              textAnchor="middle"
              className="fill-slate-900 dark:fill-slate-100 text-[15px] font-mono font-bold"
            >
              {ch}
            </text>
          </g>
        ))}
        <path d="M 100 105 L 100 82 M 94 90 L 100 82 L 106 90" className="stroke-cyan-500" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="100" y="122" textAnchor="middle" className="fill-cyan-600 dark:fill-cyan-300 text-[11px] font-medium">
          Kepala Baca
        </text>
      </g>

      <g className="pda-arch-part">
        <rect x="42" y="142" width="210" height="94" rx="14" className="fill-slate-100 dark:fill-slate-800/90 stroke-cyan-500/70" strokeWidth="1.8" />
        <text x="147" y="168" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[13px] font-bold">
          2. Kontrol State (Finite Control)
        </text>
        <text x="147" y="190" textAnchor="middle" className="fill-cyan-600 dark:fill-cyan-300 text-[12px] font-mono">
          δ(q, a, X) = (p, γ)
        </text>
        <text x="147" y="214" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">
          Membaca simbol + puncak stack
        </text>
      </g>

      <g className="pda-arch-part">
        <path d="M 262 178 L 352 178" className="stroke-indigo-500" strokeWidth="2" strokeDasharray="4 3" />
        <path d="M 344 173 L 354 178 L 344 183" className="stroke-indigo-500" strokeWidth="2" fill="none" />
        <text x="307" y="168" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-300 text-[11px] font-mono">
          Push / Pop
        </text>
      </g>

      <g className="pda-arch-part">
        <text x="446" y="26" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[12px] font-bold">
          3. Stack (LIFO Tak Terbatas)
        </text>
        <path
          d="M 380 42 L 380 236 L 512 236 L 512 42"
          fill="none"
          className="stroke-indigo-500/70"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <rect x="392" y="192" width="108" height="34" rx="6" className="fill-slate-200 dark:fill-slate-700 stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.2" />
        <text x="446" y="214" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[13px] font-mono font-bold">Z₀ (Dasar)</text>

        <rect x="392" y="150" width="108" height="34" rx="6" className="fill-indigo-500/20 stroke-indigo-500" strokeWidth="1.4" />
        <text x="446" y="172" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-200 text-[13px] font-mono font-bold">A</text>

        <rect x="392" y="108" width="108" height="34" rx="6" className="fill-cyan-500/25 stroke-cyan-500" strokeWidth="1.8" />
        <text x="446" y="130" textAnchor="middle" className="fill-cyan-700 dark:fill-cyan-200 text-[13px] font-mono font-bold">A (Top)</text>
      </g>
    </svg>
  );
}

export function LanguageDomainMapSvg() {
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      gsap.from('.map-row', {
        opacity: 0,
        y: 14,
        stagger: 0.1,
        duration: 0.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: svgRef.current,
          start: 'top 98%',
          once: true,
        },
      });
    },
    { scope: svgRef }
  );

  const rows = [
    {
      y: 16,
      cls: 'Regular / DFA & NFA',
      sub: 'Type-3 · Memori berhingga',
      domain: 'Lexer, Regex, Validasi Pola Teks, Protokol FSM',
      stroke: 'stroke-amber-500',
      textCls: 'fill-amber-600 dark:fill-amber-300',
    },
    {
      y: 96,
      cls: 'CFL / CFG & PDA',
      sub: 'Type-2 · Stack LIFO',
      domain: 'Parser Compiler (BNF), HTML/XML/JSON, Editor Kurung, NLP',
      stroke: 'stroke-orange-500',
      textCls: 'fill-orange-600 dark:fill-orange-300',
    },
    {
      y: 176,
      cls: 'Recursively Enumerable / TM',
      sub: 'Type-0 · Pita tak terbatas',
      domain: 'Model Checking, Verifikasi Formal, Analisis Semantik Kompleks',
      stroke: 'stroke-pink-500',
      textCls: 'fill-pink-600 dark:fill-pink-300',
    },
  ];

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 740 250"
      className="w-full h-auto"
      role="img"
      aria-label="Peta hubungan kelas bahasa dan automata terhadap bidang penerapannya"
    >
      {rows.map((r) => (
        <g key={r.cls} className="map-row">
          <rect
            x="10"
            y={r.y}
            width="235"
            height="58"
            rx="12"
            className={`fill-white dark:fill-slate-900/90 ${r.stroke}`}
            strokeWidth="1.8"
          />
          <text x="26" y={r.y + 25} className={`${r.textCls} text-[13px] font-bold`}>
            {r.cls}
          </text>
          <text x="26" y={r.y + 44} className="fill-slate-500 dark:fill-slate-400 text-[11px] font-mono">
            {r.sub}
          </text>

          <line x1="250" y1={r.y + 29} x2="306" y2={r.y + 29} className={r.stroke} strokeWidth="2" />
          <path d={`M 300 ${r.y + 24} L 308 ${r.y + 29} L 300 ${r.y + 34}`} fill="none" className={r.stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

          <rect
            x="314"
            y={r.y}
            width="416"
            height="58"
            rx="12"
            className="fill-slate-100/90 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700"
            strokeWidth="1.2"
          />
          <text x="332" y={r.y + 34} className="fill-slate-900 dark:fill-slate-100 text-[13px] font-medium">
            {r.domain}
          </text>
        </g>
      ))}
    </svg>
  );
}
