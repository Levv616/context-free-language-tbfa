'use client';

import { FormEvent, useState } from 'react';
import {
  GRAMMARS,
  GrammarId,
  MembershipResult,
  NonCflId,
  checkMembership,
  checkNonCflLanguage,
  generateDerivationSteps,
} from '@/lib/grammar';
import { renderMathToHtml } from '@/lib/katex';
import { CheckCircleIcon, XCircleIcon } from './Icons';

type ExampleTab = GrammarId | 'non-cfl';

const TAB_ITEMS: Array<{ id: ExampleTab; label: string }> = [
  { id: 'anbn', label: '1. {aⁿbⁿ | n ≥ 1}' },
  { id: 'palindrome', label: '2. Palindrom wwᴿ' },
  { id: 'balanced', label: '3. Kurung Seimbang' },
  { id: 'arithmetic', label: '4. Ekspresi Aritmetika' },
  { id: 'non-cfl', label: '5. Bukan CFL' },
];

export function ExamplesTester() {
  const [activeTab, setActiveTab] = useState<ExampleTab>('anbn');
  const [testInput, setTestInput] = useState<string>(GRAMMARS.anbn.sampleValid[1]);
  const [result, setResult] = useState<MembershipResult>(() =>
    checkMembership('anbn', GRAMMARS.anbn.sampleValid[1])
  );
  const [nonCflLang, setNonCflLang] = useState<NonCflId>('anbncn');

  const handleSelectTab = (tabId: ExampleTab) => {
    setActiveTab(tabId);
    if (tabId === 'non-cfl') {
      const sample = nonCflLang === 'anbncn' ? 'aabbcc' : 'abab';
      setTestInput(sample);
      setResult(checkNonCflLanguage(nonCflLang, sample));
    } else {
      const defaultStr = GRAMMARS[tabId].sampleValid[0];
      setTestInput(defaultStr);
      setResult(checkMembership(tabId, defaultStr));
    }
  };

  const handleSelectNonCfl = (lang: NonCflId) => {
    setNonCflLang(lang);
    const sample = lang === 'anbncn' ? 'aabbcc' : 'abab';
    setTestInput(sample);
    setResult(checkNonCflLanguage(lang, sample));
  };

  const handleCheck = (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (activeTab === 'non-cfl') {
      setResult(checkNonCflLanguage(nonCflLang, testInput));
    } else {
      setResult(checkMembership(activeTab, testInput));
    }
  };

  const handleQuickTest = (value: string) => {
    setTestInput(value);
    if (activeTab === 'non-cfl') {
      setResult(checkNonCflLanguage(nonCflLang, value));
    } else {
      setResult(checkMembership(activeTab, value));
    }
  };

  const isNonCfl = activeTab === 'non-cfl';
  const grammar = !isNonCfl ? GRAMMARS[activeTab] : null;
  const derivationSteps = !isNonCfl ? generateDerivationSteps(activeTab, 'leftmost') : [];

  return (
    <div className="surface-card rounded-2xl border-t-4 border-t-indigo-500 overflow-hidden">
      {/* Tab Headers */}
      <div
        role="tablist"
        aria-label="Pilih contoh Context-Free Language atau Bukan CFL"
        className="flex flex-wrap gap-2 p-4 sm:px-6 bg-slate-100/80 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800"
      >
        {TAB_ITEMS.map((item) => {
          const isSelected = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectTab(item.id)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isSelected
                  ? item.id === 'non-cfl'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Tab Body */}
      <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7">
        {/* Left: Grammar / Non-CFL Explanation */}
        {isNonCfl ? (
          <div className="lg:col-span-7 space-y-5">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Bahasa di Luar Kelas CFL (Bukan CFL)
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                Tidak semua bahasa formal dapat dibentuk oleh CFG atau dikenali dengan satu stack PDA. Berikut dua contoh klasik bahasa yang bukan Context-Free Language:
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-100/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-bold text-rose-600 dark:text-rose-400">
                    1. L₁ = {'{aⁿbⁿcⁿ | n ≥ 1}'}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectNonCfl('anbncn')}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                      nonCflLang === 'anbncn'
                        ? 'bg-rose-600 text-white'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    Uji pola ini
                  </button>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong>Alasan Bukan CFL:</strong> PDA hanya mempunyai satu stack. Saat mencocokkan <code className="font-mono">a</code> dengan <code className="font-mono">b</code>, seluruh isi stack sudah habis ter-pop sehingga tidak tersisa lagi catatan untuk memverifikasi jumlah <code className="font-mono">c</code>. Melalui Pumping Lemma CFL, jendela <code className="font-mono">|vxy| ≤ p</code> tidak dapat mencakup ketiga huruf sekaligus.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-100/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-bold text-rose-600 dark:text-rose-400">
                    2. L₂ = {'{ww | w ∈ {a, b}*}'} (Copy Language)
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectNonCfl('ww')}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                      nonCflLang === 'ww'
                        ? 'bg-rose-600 text-white'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    Uji pola ini
                  </button>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong>Alasan Bukan CFL:</strong> Berbeda dengan palindrom <code className="font-mono">wwᴿ</code> yang membalik urutan (cocok dengan sifat LIFO stack), bahasa duplikasi <code className="font-mono">ww</code> menuntut pencocokan karakter pertama dengan karakter pertama paruh kedua (sifat FIFO/antrean). Satu stack LIFO tidak dapat membaca elemen terbawah tanpa menghancurkan urutannya.
                </p>
              </div>
            </div>
          </div>
        ) : (
          grammar && (
            <div className="lg:col-span-7 space-y-5">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {grammar.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                  {grammar.description}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-100/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="text-xs font-semibold text-indigo-600 dark:text-cyan-400">
                  CFG Pembangkit &amp; Aturan Produksi
                </div>
                <div
                  className="text-sm text-slate-900 dark:text-slate-100 overflow-x-auto"
                  dangerouslySetInnerHTML={{ __html: renderMathToHtml(grammar.formalLatex, false) }}
                />
                <div className="space-y-1 pt-1">
                  {grammar.rulesLatex.map((rule, idx) => (
                    <div
                      key={idx}
                      className="text-sm text-slate-900 dark:text-slate-100 overflow-x-auto"
                      dangerouslySetInnerHTML={{ __html: renderMathToHtml(rule, false) }}
                    />
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-100/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Contoh Derivasi untuk{' '}
                  <code className="font-mono text-indigo-600 dark:text-cyan-300">{grammar.targetString}</code>:
                </div>
                <div className="font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed flex flex-wrap items-center gap-x-2 gap-y-1">
                  {derivationSteps.map((st, idx) => (
                    <span key={st.stepIndex} className="inline-flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                        {st.sententialTokens.length === 0 ? 'ε' : st.sententialTokens.join(' ')}
                      </span>
                      {idx < derivationSteps.length - 1 && (
                        <span className="text-cyan-500 font-bold" aria-hidden="true">
                          ⇒
                        </span>
                      )}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {grammar.exampleNote}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30 space-y-1.5">
                <div className="text-xs font-bold text-cyan-700 dark:text-cyan-300">
                  PDA Pengenal Singkat
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {grammar.pdaSummary}
                </p>
              </div>
            </div>
          )
        )}

        {/* Right: String Membership Tester */}
        <div className="lg:col-span-5 p-5 rounded-xl bg-slate-50 dark:bg-[#0E1428] border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div>
              <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Uji Keanggotaan String
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                {isNonCfl
                  ? `Uji pola ${nonCflLang === 'anbncn' ? '{aⁿbⁿcⁿ | n ≥ 1}' : '{ww}'} untuk melihat mengapa bahasa ini berada di luar CFL.`
                  : `Masukkan string untuk diperiksa oleh parser bahasa ${grammar?.shortLabel}.`}
              </p>
            </div>

            <form onSubmit={handleCheck} className="space-y-3">
              <div>
                <label
                  htmlFor="membership-input"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  String Uji
                </label>
                <div className="flex gap-2">
                  <input
                    id="membership-input"
                    type="text"
                    value={testInput}
                    onChange={(e) => setTestInput(e.target.value)}
                    placeholder={
                      isNonCfl
                        ? nonCflLang === 'anbncn'
                          ? 'Contoh: aabbcc'
                          : 'Contoh: abab'
                        : grammar?.placeholder
                    }
                    className="flex-1 min-w-0 px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-500 hover:opacity-95 text-white font-semibold text-xs sm:text-sm whitespace-nowrap shrink-0 transition-opacity cursor-pointer"
                  >
                    Uji string
                  </button>
                </div>
              </div>
            </form>

            {/* Quick sample buttons */}
            <div className="space-y-2">
              <div className="text-xs text-slate-500 dark:text-slate-400">Contoh cepat:</div>
              <div className="flex flex-wrap gap-1.5">
                {isNonCfl ? (
                  (nonCflLang === 'anbncn'
                    ? ['abc', 'aabbcc', 'aabbc', 'abbc']
                    : ['abab', 'aabbaabb', 'abba', 'aba']
                  ).map((s, idx) => (
                    <button
                      key={`nc-${s}`}
                      type="button"
                      onClick={() => handleQuickTest(s)}
                      className={`px-2.5 py-1 rounded-md border font-mono text-xs cursor-pointer ${
                        idx < 2
                          ? 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300 hover:bg-amber-500/20'
                          : 'border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-300 hover:bg-rose-500/20'
                      }`}
                    >
                      {s}
                    </button>
                  ))
                ) : (
                  <>
                    {grammar?.sampleValid.map((s) => (
                      <button
                        key={`v-${s}`}
                        type="button"
                        onClick={() => handleQuickTest(s)}
                        className="px-2.5 py-1 rounded-md border border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-mono text-xs hover:bg-emerald-500/20 cursor-pointer"
                      >
                        {s === '' ? 'ε (kosong)' : s}
                      </button>
                    ))}
                    {grammar?.sampleInvalid.map((s) => (
                      <button
                        key={`i-${s}`}
                        type="button"
                        onClick={() => handleQuickTest(s)}
                        className="px-2.5 py-1 rounded-md border border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-300 font-mono text-xs hover:bg-rose-500/20 cursor-pointer"
                      >
                        {s === '' ? 'ε (kosong)' : s}
                      </button>
                    ))}
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Result Banner */}
          <div
            data-testid="membership-result"
            className={`p-4 rounded-xl border ${
              result.accepted
                ? isNonCfl
                  ? 'bg-amber-500/10 border-amber-500/40 text-amber-800 dark:text-amber-200'
                  : 'bg-emerald-500/10 border-emerald-500/40 text-emerald-800 dark:text-emerald-200'
                : 'bg-rose-500/10 border-rose-500/40 text-rose-800 dark:text-rose-200'
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-sm">
              {result.accepted ? (
                <CheckCircleIcon
                  className={`w-5 h-5 shrink-0 ${isNonCfl ? 'text-amber-500' : 'text-emerald-500'}`}
                />
              ) : (
                <XCircleIcon className="w-5 h-5 text-rose-500 shrink-0" />
              )}
              <span>{result.reason}</span>
            </div>
            <p className="text-xs mt-1.5 leading-relaxed opacity-90">{result.detail}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
