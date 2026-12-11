'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { PDA_DEFINITIONS, PdaId, simulatePDA } from '@/lib/pda';
import {
  CheckCircleIcon,
  PauseIcon,
  PlayIcon,
  ResetIcon,
  StepForwardIcon,
  XCircleIcon,
} from './Icons';

gsap.registerPlugin(useGSAP);

export function PdaSimulator() {
  const [pdaId, setPdaId] = useState<PdaId>('anbn');
  const [inputString, setInputString] = useState<string>('aabb');
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [exitingItem, setExitingItem] = useState<{ id: number; symbol: string } | null>(null);

  const stackContainerRef = useRef<HTMLDivElement>(null);
  const stateDiagramRef = useRef<HTMLDivElement>(null);

  const definition = PDA_DEFINITIONS[pdaId];
  const steps = useMemo(() => simulatePDA(pdaId, inputString), [pdaId, inputString]);
  const safeStepIdx = Math.min(stepIndex, steps.length - 1);
  const currentStep = steps[safeStepIdx];

  const triggerStepTransition = (nextIdx: number, prevIdx: number) => {
    const prevStep = steps[prevIdx];
    const nextStep = steps[nextIdx];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (
      !reduced &&
      nextIdx > prevIdx &&
      nextStep?.action === 'pop' &&
      prevStep &&
      prevStep.stack.length > nextStep.stack.length
    ) {
      const poppedSymbol = prevStep.stack[prevStep.stack.length - 1];
      setExitingItem({ id: nextIdx, symbol: poppedSymbol });
    } else {
      setExitingItem(null);
    }
    setStepIndex(nextIdx);
  };

  useEffect(() => {
    if (!isRunning) return;
    if (safeStepIdx >= steps.length - 1) return;
    const timer = window.setTimeout(() => {
      const nextIdx = Math.min(steps.length - 1, safeStepIdx + 1);
      const prevStep = steps[safeStepIdx];
      const nextStep = steps[nextIdx];
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (
        !reduced &&
        nextIdx > safeStepIdx &&
        nextStep?.action === 'pop' &&
        prevStep &&
        prevStep.stack.length > nextStep.stack.length
      ) {
        const poppedSymbol = prevStep.stack[prevStep.stack.length - 1];
        setExitingItem({ id: nextIdx, symbol: poppedSymbol });
      } else {
        setExitingItem(null);
      }
      setStepIndex(nextIdx);
      if (nextIdx >= steps.length - 1) {
        setIsRunning(false);
      }
    }, 650);
    return () => window.clearTimeout(timer);
  }, [isRunning, safeStepIdx, steps]);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !stackContainerRef.current) return;
      const topItem = stackContainerRef.current.querySelector('[data-stack-top="true"]');
      if (topItem && currentStep.action === 'push') {
        gsap.fromTo(
          topItem,
          { y: -14, opacity: 0.2, scale: 0.92 },
          { y: 0, opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(1.7)' }
        );
      }
    },
    { scope: stackContainerRef, dependencies: [safeStepIdx, pdaId, inputString] }
  );

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !stackContainerRef.current || !exitingItem) return;
      const exitingEl = stackContainerRef.current.querySelector('[data-stack-exiting="true"]');
      if (exitingEl) {
        gsap.fromTo(
          exitingEl,
          { y: 0, opacity: 1, scale: 1 },
          {
            y: -24,
            opacity: 0,
            scale: 0.9,
            duration: 0.28,
            ease: 'power2.in',
            onComplete: () => setExitingItem(null),
          }
        );
      }
    },
    { scope: stackContainerRef, dependencies: [exitingItem] }
  );

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !stateDiagramRef.current) return;
      const activeEl = stateDiagramRef.current.querySelector('[data-active-state="true"]');
      if (activeEl) {
        gsap.fromTo(
          activeEl,
          { scale: 0.88 },
          { scale: 1.05, duration: 0.3, ease: 'back.out(2)', clearProps: 'transform' }
        );
      }
    },
    { scope: stateDiagramRef, dependencies: [currentStep.state, safeStepIdx, pdaId] }
  );

  const handleSwitchPda = (nextPda: PdaId) => {
    setIsRunning(false);
    setExitingItem(null);
    setPdaId(nextPda);
    setInputString(PDA_DEFINITIONS[nextPda].presets[0].value);
    setStepIndex(0);
  };

  const handleInputChange = (val: string) => {
    setIsRunning(false);
    setExitingItem(null);
    setInputString(val);
    setStepIndex(0);
  };

  const handleStep = () => {
    setIsRunning(false);
    const nextIdx = Math.min(steps.length - 1, safeStepIdx + 1);
    triggerStepTransition(nextIdx, safeStepIdx);
  };

  const handleRunToggle = () => {
    if (safeStepIdx >= steps.length - 1) {
      setExitingItem(null);
      setStepIndex(0);
      setIsRunning(true);
    } else {
      setIsRunning((prev) => !prev);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setExitingItem(null);
    setStepIndex(0);
  };

  const tapeChars = inputString.trim().split('');

  return (
    <div className="surface-card rounded-2xl border-t-4 border-t-cyan-500 p-5 sm:p-7">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Simulator Pushdown Automata
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {definition.subtitle}
          </p>
        </div>

        <div
          role="group"
          aria-label="Pilih mesin PDA"
          className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 self-start"
        >
          <button
            type="button"
            onClick={() => handleSwitchPda('anbn')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              pdaId === 'anbn'
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            PDA 1: aⁿbⁿ
          </button>
          <button
            type="button"
            onClick={() => handleSwitchPda('balanced')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              pdaId === 'balanced'
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            PDA 2: Kurung Seimbang
          </button>
        </div>
      </div>

      {/* Input & Presets */}
      <div className="pt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="flex-1 max-w-md">
          <label
            htmlFor="pda-input-string"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
          >
            String Input (Alfabet: {definition.alphabet.join(', ')})
          </label>
          <input
            id="pda-input-string"
            type="text"
            value={inputString}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder={definition.presets[0].value}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-500 dark:text-slate-400 mr-1">Preset:</span>
          {definition.presets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => handleInputChange(preset.value)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-mono font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                inputString === preset.value
                  ? 'border-cyan-500 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                  : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 hover:border-cyan-400'
              }`}
            >
              {preset.label} ({preset.expected})
            </button>
          ))}
        </div>
      </div>

      {/* Playback Toolbar */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 p-3.5 rounded-xl bg-slate-100/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleStep}
            disabled={safeStepIdx >= steps.length - 1}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <StepForwardIcon className="w-4 h-4" />
            <span>Step</span>
          </button>

          <button
            type="button"
            onClick={handleRunToggle}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isRunning ? <PauseIcon className="w-4 h-4" /> : <PlayIcon className="w-4 h-4" />}
            <span>{isRunning ? 'Pause' : 'Run'}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ResetIcon className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <span className="font-mono text-slate-600 dark:text-slate-300 tabular-nums">
            Langkah {safeStepIdx} / {steps.length - 1}
          </span>
          <span className="font-mono text-slate-700 dark:text-slate-200">
            Simbol terbaca: <strong className="text-cyan-600 dark:text-cyan-300">{currentStep.readSymbol}</strong>
          </span>
          {currentStep.status === 'accepted' && (
            <span
              data-testid="pda-verdict"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-semibold"
            >
              <CheckCircleIcon className="w-4 h-4" />
              <span>Accept</span>
            </span>
          )}
          {currentStep.status === 'rejected' && (
            <span
              data-testid="pda-verdict"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-rose-500/15 text-rose-700 dark:text-rose-300 font-semibold"
            >
              <XCircleIcon className="w-4 h-4" />
              <span>Reject</span>
            </span>
          )}
          {currentStep.status === 'running' && (
            <span
              data-testid="pda-verdict"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-300 font-semibold"
            >
              <span>Berjalan</span>
            </span>
          )}
        </div>
      </div>

      {/* Main Live Stage: State Diagram + Tape + Stack */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: States & Tape */}
        <div className="lg:col-span-8 space-y-5">
          {/* Active States Bar */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0E1428] border border-slate-200 dark:border-slate-800">
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-3">
              State Aktif Mesin
            </div>
            <div ref={stateDiagramRef} className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
              {definition.states.map((st, idx) => {
                const isActive = currentStep.state === st;
                const isAccept = st === definition.acceptState;
                return (
                  <div key={st} className="flex items-center gap-3">
                    <div
                      data-active-state={isActive ? 'true' : 'false'}
                      className={`relative w-14 h-14 rounded-full flex items-center justify-center font-mono text-sm font-bold transition-colors ${
                        isActive
                          ? isAccept
                            ? 'bg-emerald-600 text-white ring-4 ring-emerald-400/40 scale-105'
                            : currentStep.status === 'rejected'
                              ? 'bg-rose-600 text-white ring-4 ring-rose-400/40'
                              : 'bg-cyan-600 text-white ring-4 ring-cyan-400/40 scale-105'
                          : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-2 border-slate-300 dark:border-slate-600'
                      }`}
                    >
                      {isAccept && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-1 rounded-full border border-current opacity-60"
                        />
                      )}
                      {st}
                    </div>
                    {idx < definition.states.length - 1 && (
                      <span className="text-slate-400 font-mono text-sm" aria-hidden="true">
                        →
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Input Tape */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0E1428] border border-slate-200 dark:border-slate-800">
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-3">
              Pita Input &amp; Kepala Baca
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {tapeChars.length === 0 ? (
                <div className="px-4 py-2 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 font-mono text-sm text-slate-500">
                  ε (String kosong)
                </div>
              ) : (
                tapeChars.map((ch, idx) => {
                  const isRead = idx < currentStep.cursor;
                  const isHead = idx === currentStep.cursor;
                  return (
                    <div
                      key={`${ch}-${idx}`}
                      className={`w-11 h-12 rounded-lg border flex flex-col items-center justify-center font-mono text-base font-bold transition-all ${
                        isHead
                          ? 'border-cyan-500 bg-cyan-500/20 text-cyan-700 dark:text-cyan-200 ring-2 ring-cyan-400/40'
                          : isRead
                            ? 'border-slate-200 dark:border-slate-800 bg-slate-200/60 dark:bg-slate-800/40 text-slate-400 dark:text-slate-500'
                            : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      <span>{ch}</span>
                      {isHead && (
                        <span className="text-[9px] font-sans uppercase text-cyan-600 dark:text-cyan-300">
                          ▲
                        </span>
                      )}
                    </div>
                  );
                })
              )}
              <div
                className={`w-11 h-12 rounded-lg border flex flex-col items-center justify-center font-mono text-sm ${
                  currentStep.cursor >= tapeChars.length
                    ? 'border-cyan-500/60 bg-cyan-500/10 text-cyan-600 dark:text-cyan-300'
                    : 'border-dashed border-slate-300 dark:border-slate-700 text-slate-400'
                }`}
                title="Akhir pita (End of tape)"
              >
                ⊔
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-lg px-3.5 py-2.5">
              {currentStep.message}
            </p>
          </div>
        </div>

        {/* Right: Vertical Stack */}
        <div className="lg:col-span-4 p-4 rounded-xl bg-slate-50 dark:bg-[#0E1428] border border-slate-200 dark:border-slate-800 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              Stack Memori (LIFO)
            </span>
            <span className="text-xs font-mono text-purple-600 dark:text-purple-300 tabular-nums">
              Tinggi: {currentStep.stack.length}
            </span>
          </div>

          <div
            ref={stackContainerRef}
            data-testid="pda-stack"
            className="flex-1 min-h-[190px] border-x-2 border-b-2 border-purple-500/60 rounded-b-xl px-4 py-3 flex flex-col-reverse justify-start gap-2 bg-white/50 dark:bg-slate-900/50"
          >
            {currentStep.stack.length === 0 && !exitingItem ? (
              <div className="my-auto text-center text-xs font-mono text-slate-400">
                [ Stack Kosong ]
              </div>
            ) : (
              <>
                {currentStep.stack.map((sym, idx) => {
                  const isTop = idx === currentStep.stack.length - 1;
                  return (
                    <div
                      key={`${sym}-${idx}`}
                      data-stack-top={isTop ? 'true' : 'false'}
                      className={`w-full py-2 px-3 rounded-lg font-mono text-sm font-bold flex items-center justify-between border ${
                        isTop
                          ? 'bg-purple-600/20 border-purple-500 text-purple-800 dark:text-purple-200'
                          : sym === 'Z0'
                            ? 'bg-slate-200 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                            : 'bg-indigo-500/15 border-indigo-500/40 text-indigo-800 dark:text-indigo-200'
                      }`}
                    >
                      <span>{sym === 'Z0' ? 'Z₀' : sym}</span>
                      {isTop && (
                        <span className="text-[11px] font-sans font-semibold text-purple-600 dark:text-purple-300">
                          Top
                        </span>
                      )}
                    </div>
                  );
                })}
                {exitingItem && (
                  <div
                    key={`exit-${exitingItem.id}`}
                    data-stack-exiting="true"
                    className="pointer-events-none w-full py-2 px-3 rounded-lg font-mono text-sm font-bold flex items-center justify-between border bg-rose-500/20 border-rose-500 text-rose-700 dark:text-rose-200"
                  >
                    <span>{exitingItem.symbol === 'Z0' ? 'Z₀' : exitingItem.symbol}</span>
                    <span className="text-[11px] font-sans font-semibold text-rose-600 dark:text-rose-300">
                      Pop
                    </span>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Transition Table */}
      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-slate-100 dark:bg-slate-900/90 text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
              <th className="py-2.5 px-3 font-semibold">State</th>
              <th className="py-2.5 px-3 font-semibold">Input</th>
              <th className="py-2.5 px-3 font-semibold">Pop</th>
              <th className="py-2.5 px-3 font-semibold">Next State</th>
              <th className="py-2.5 px-3 font-semibold">Push</th>
              <th className="py-2.5 px-3 font-semibold">Keterangan Transisi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
            {definition.transitions.map((row) => {
              const isActive = currentStep.activeTransitionId === row.id;
              return (
                <tr
                  key={row.id}
                  data-active-row={isActive ? 'true' : 'false'}
                  className={`transition-colors ${
                    isActive
                      ? 'bg-cyan-500/15 text-slate-900 dark:text-white font-semibold'
                      : 'bg-white dark:bg-transparent text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <td className="py-2.5 px-3 font-mono">{row.from}</td>
                  <td className="py-2.5 px-3 font-mono">{row.input}</td>
                  <td className="py-2.5 px-3 font-mono">{row.pop === 'Z0' ? 'Z₀' : row.pop}</td>
                  <td className="py-2.5 px-3 font-mono">{row.to}</td>
                  <td className="py-2.5 px-3 font-mono">{row.push === 'Z0' ? 'Z₀' : row.push}</td>
                  <td className="py-2.5 px-3">{row.description}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
