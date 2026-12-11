'use client';

import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  DerivationMode,
  GRAMMARS,
  GrammarId,
  computeTreeLayout,
  generateDerivationSteps,
} from '@/lib/grammar';
import { ChevronLeftIcon, ChevronRightIcon, ResetIcon } from './Icons';

gsap.registerPlugin(useGSAP);

export function DerivationStepper() {
  const [grammarId, setGrammarId] = useState<GrammarId>('balanced');
  const [mode, setMode] = useState<DerivationMode>('leftmost');
  const [stepIndex, setStepIndex] = useState<number>(0);

  const treeSvgRef = useRef<SVGSVGElement>(null);
  const prevVisibleRef = useRef<Set<string>>(new Set());

  const grammar = GRAMMARS[grammarId];
  const steps = useMemo(() => generateDerivationSteps(grammarId, mode), [grammarId, mode]);
  const safeIndex = Math.min(stepIndex, steps.length - 1);
  const currentStep = steps[safeIndex];

  const treeLayout = useMemo(() => computeTreeLayout(grammar.tree), [grammar]);
  const visibleNodeSet = useMemo(
    () => new Set(currentStep.visibleNodeIds),
    [currentStep.visibleNodeIds]
  );

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const newlyVisible: string[] = [];
      for (const id of currentStep.visibleNodeIds) {
        if (!prevVisibleRef.current.has(id)) {
          newlyVisible.push(id);
        }
      }
      prevVisibleRef.current = new Set(currentStep.visibleNodeIds);

      if (reduced || newlyVisible.length === 0 || !treeSvgRef.current) return;

      for (const id of newlyVisible) {
        const nodeEl = treeSvgRef.current.querySelector(`[data-node-id="${id}"]`);
        if (nodeEl) {
          gsap.fromTo(
            nodeEl,
            { scale: 0.5, opacity: 0, transformOrigin: 'center center' },
            { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(1.6)' }
          );
        }
        const edgeEl = treeSvgRef.current.querySelector(`[data-edge-to="${id}"]`);
        if (edgeEl) {
          gsap.fromTo(
            edgeEl,
            { opacity: 0 },
            { opacity: 1, duration: 0.3, ease: 'power2.out' }
          );
        }
      }
    },
    { scope: treeSvgRef, dependencies: [grammarId, mode, safeIndex] }
  );

  const handleGrammarChange = (nextId: GrammarId) => {
    prevVisibleRef.current = new Set();
    setGrammarId(nextId);
    setStepIndex(0);
  };

  const handleModeChange = (nextMode: DerivationMode) => {
    prevVisibleRef.current = new Set();
    setMode(nextMode);
    setStepIndex(0);
  };

  const handleReset = () => {
    prevVisibleRef.current = new Set();
    setStepIndex(0);
  };

  return (
    <div className="surface-card rounded-2xl border-t-4 border-t-indigo-500 p-5 sm:p-7">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Derivation Stepper
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Amati bagaimana string target{' '}
            <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-300 font-mono text-xs">
              {grammar.targetString}
            </code>{' '}
            diturunkan dan membentuk parse tree langkah demi langkah.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label
              htmlFor="stepper-grammar-select"
              className="text-xs font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap"
            >
              Grammar:
            </label>
            <select
              id="stepper-grammar-select"
              value={grammarId}
              onChange={(e) => handleGrammarChange(e.target.value as GrammarId)}
              className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="anbn">aⁿbⁿ (aaabbb)</option>
              <option value="palindrome">Palindrom (ababa)</option>
              <option value="balanced">Kurung Seimbang ((()()))</option>
              <option value="arithmetic">Ekspresi Aritmetika (id + id * id)</option>
            </select>
          </div>

          <div
            role="group"
            aria-label="Mode derivasi"
            className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
          >
            <button
              type="button"
              onClick={() => handleModeChange('leftmost')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                mode === 'leftmost'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Leftmost
            </button>
            <button
              type="button"
              onClick={() => handleModeChange('rightmost')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                mode === 'rightmost'
                  ? 'bg-cyan-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Rightmost
            </button>
          </div>
        </div>
      </div>

      {/* Controls & Sentential Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-5">
        <div className="lg:col-span-5 space-y-5">
          {/* Step Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                disabled={safeIndex === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ChevronLeftIcon className="w-4 h-4" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={() => setStepIndex((i) => Math.min(steps.length - 1, i + 1))}
                disabled={safeIndex === steps.length - 1}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-500 hover:opacity-95 text-white text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Next</span>
                <ChevronRightIcon className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ResetIcon className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
            <span className="text-xs font-mono font-semibold text-slate-600 dark:text-slate-400 tabular-nums">
              Langkah {safeIndex} / {steps.length - 1}
            </span>
          </div>

          {/* Current Sentential Form */}
          <div className="p-4 rounded-xl bg-slate-100/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
              Bentuk Sentensial Saat Ini:
            </div>
            <div
              data-testid="sentential-form"
              className="flex flex-wrap items-center gap-1.5 min-h-[2.25rem]"
            >
              {currentStep.sententialTokens.map((tok, idx) => {
                const isNextTarget = idx === currentStep.targetTokenIndex;
                const isNonTerminal = ['S', 'E', 'T', 'F'].includes(tok);
                return (
                  <span
                    key={`${tok}-${idx}`}
                    className={`px-2.5 py-1 rounded-md font-mono text-sm font-bold transition-colors ${
                      isNextTarget
                        ? 'bg-cyan-500/20 text-cyan-700 dark:text-cyan-200 ring-2 ring-cyan-500'
                        : isNonTerminal
                          ? 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
                          : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    }`}
                  >
                    {tok}
                  </span>
                );
              })}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
              {currentStep.note}
            </p>
          </div>

          {/* Production Rules with Highlight */}
          <div className="p-4 rounded-xl bg-slate-100/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2.5">
              Aturan Produksi (Aturan aktif disorot):
            </div>
            <div className="flex flex-wrap gap-2">
              {grammar.rulesList.map((rule) => {
                const isActive = currentStep.ruleApplied === rule;
                return (
                  <div
                    key={rule}
                    className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold border transition-all ${
                      isActive
                        ? 'bg-indigo-600 text-white border-indigo-400 shadow-md shadow-indigo-500/25'
                        : 'bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {rule}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Parse Tree Visualization */}
        <div className="lg:col-span-7 p-4 rounded-xl bg-slate-50 dark:bg-[#0E1428] border border-slate-200 dark:border-slate-800 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Parse Tree ({mode === 'leftmost' ? 'Leftmost' : 'Rightmost'})
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Indigo = Nonterminal · Cyan = Terminal
            </span>
          </div>

          <div className="overflow-x-auto flex-1 flex items-center justify-center">
            <svg
              ref={treeSvgRef}
              viewBox={`0 0 ${treeLayout.width} ${treeLayout.height}`}
              className="w-full h-auto max-h-[320px]"
              role="img"
              aria-label={`Parse tree untuk ${grammar.targetString}`}
            >
              {treeLayout.edges.map((edge) => {
                if (!visibleNodeSet.has(edge.toId)) return null;
                const from = treeLayout.nodes.find((node) => node.id === edge.fromId);
                const to = treeLayout.nodes.find((node) => node.id === edge.toId);
                if (!from || !to) return null;
                return (
                  <line
                    key={`${edge.fromId}-${edge.toId}`}
                    data-edge-to={edge.toId}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    className="stroke-slate-400 dark:stroke-slate-600"
                    strokeWidth="1.8"
                  />
                );
              })}

              {treeLayout.nodes.map((node) => {
                if (!visibleNodeSet.has(node.id)) return null;
                const isJustExpanded = currentStep.expandedNodeId === node.id;
                return (
                  <g key={node.id} data-node-id={node.id}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={node.symbol === 'id' ? 17 : 15}
                      className={
                        isJustExpanded
                          ? 'fill-pink-600 stroke-pink-300'
                          : node.isTerminal
                            ? 'fill-emerald-600 stroke-emerald-300'
                            : 'fill-indigo-600 stroke-indigo-300'
                      }
                      strokeWidth={isJustExpanded ? '2.5' : '1.5'}
                    />
                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                      className="fill-white text-[12px] font-mono font-bold select-none"
                    >
                      {node.symbol}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
