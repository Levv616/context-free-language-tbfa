'use client';

import { useState } from 'react';
import { CheckCircleIcon, ResetIcon, XCircleIcon } from './Icons';

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const TAKEAWAYS = [
  {
    num: '01',
    title: 'Definisi & Posisi CFL (Type-2)',
    body: 'Context-Free Language (CFL) adalah kelas bahasa yang dihasilkan oleh suatu CFG melalui L(G) = {w ∈ Σ* | S ⇒* w} dan dikenali oleh suatu PDA. CFL berada tepat di atas Regular Language (Regular ⊂ CFL ⊂ Context-Sensitive).',
  },
  {
    num: '02',
    title: 'Sifat Penutupan (Closure)',
    body: 'Kelas CFL tertutup terhadap operasi union, concatenation, dan Kleene star. Namun CFL TIDAK tertutup terhadap operasi intersection maupun complement.',
  },
  {
    num: '03',
    title: 'Pembuktian & Batas CFL',
    body: 'Suatu bahasa terbukti CFL dengan membangun CFG atau PDA-nya. Untuk membuktikan suatu bahasa BUKAN CFL (seperti {aⁿbⁿcⁿ} atau {ww}), digunakan Pumping Lemma untuk CFL.',
  },
  {
    num: '04',
    title: 'PDA sebagai Pengenal CFL',
    body: 'Pushdown Automata (NFA + 1 stack LIFO) ekuivalen dengan CFG dalam mengenali CFL. Berbeda dari DFA/NFA, PDA nondeterministik (NPDA) secara ketat lebih kuat daripada DPDA.',
  },
];

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question:
      'Manakah pernyataan yang TEPAT mengenai sifat penutupan (closure properties) dari kelas bahasa Context-Free Language (CFL)?',
    options: [
      'CFL tertutup terhadap union, intersection, dan complement.',
      'CFL tertutup terhadap union, concatenation, dan Kleene star, tetapi TIDAK tertutup terhadap intersection dan complement.',
      'CFL hanya tertutup terhadap intersection karena bersifat deterministik.',
      'CFL tidak tertutup terhadap operasi gabungan (union).',
    ],
    correctIndex: 1,
    explanation:
      'Jika L₁ dan L₂ adalah CFL, maka L₁ ∪ L₂, L₁L₂, dan L₁* pasti CFL. Namun irisan dua CFL (misalnya {aⁿbⁿcᵐ} ∩ {aᵐbⁿcⁿ} = {aⁿbⁿcⁿ}) bukan CFL, sehingga CFL tidak tertutup terhadap intersection maupun complement.',
  },
  {
    id: 2,
    question:
      'Bagaimana cara membuktikan secara formal bahwa L = {aⁿbⁿcⁿ | n ≥ 1} BUKAN merupakan Context-Free Language?',
    options: [
      'Menunjukkan bahwa DFA tidak bisa menghitung jumlah huruf a.',
      'Menggunakan Pumping Lemma untuk CFL: memilih s = aᵖbᵖcᵖ, lalu syarat |vxy| ≤ p membuat vy hanya menyentuh maksimal dua jenis huruf sehingga pemompaan merusak keseimbangan a, b, dan c.',
      'Karena huruf c tidak boleh ada dalam alfabet terminal CFG.',
      'Karena CFG tidak memiliki aturan produksi rekursif.',
    ],
    correctIndex: 1,
    explanation:
      'Pada Pumping Lemma CFL, sub-string vxy memiliki panjang ≤ p sehingga tidak bisa memuat a, b, dan c sekaligus. Memompa v dan y (i = 2 atau i = 0) mengubah jumlah maksimal dua huruf, membuat s tidak lagi berbentuk aⁿbⁿcⁿ.',
  },
  {
    id: 3,
    question:
      'Pada Pushdown Automata (PDA), bagaimana cara transisi δ(q1, b, A) = (q2, ε) bekerja?',
    options: [
      'Di state q1, membaca "b", mem-pop "A" dari puncak stack, pindah ke q2, dan tidak mendorong simbol baru (ε).',
      'Di state q1, mendorong "b" ke stack lalu menghapus seluruh isi stack.',
      'Menolak string karena menghasilkan ε.',
      'Mengubah input "b" menjadi "A" pada pita input.',
    ],
    correctIndex: 0,
    explanation:
      'Notasi δ(q, a, X) = (p, γ) berarti dari state q, membaca input a, mengambil (pop) simbol X dari puncak stack, lalu berpindah ke state p dan mendorong γ (ε artinya tidak push simbol apa pun).',
  },
  {
    id: 4,
    question:
      'Manakah pernyataan yang BENAR tentang hubungan CFL, NPDA (Nondeterministic PDA), dan DPDA (Deterministic PDA)?',
    options: [
      'Semua CFL dapat dikenali oleh DPDA tanpa nondeterminisme.',
      'DPDA lebih kuat daripada NPDA karena memiliki transisi unik.',
      'Kelas bahasa yang dikenali NPDA tepat sama dengan seluruh CFL, dan NPDA secara ketat lebih kuat daripada DPDA (contoh: palindrom wwᴿ butuh NPDA).',
      'PDA hanya mampu mengenali Regular Language.',
    ],
    correctIndex: 2,
    explanation:
      'Setiap CFL dapat dikenali oleh suatu NPDA dan sebaliknya (CFL ≡ NPDA). Namun DPDA hanya mengenali sub-kelas Deterministic CFL (DCFL), sedangkan bahasa seperti wwᴿ membutuhkan NPDA.',
  },
];

export function QuizSection() {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const answeredCount = Object.keys(answers).length;
  const score = QUIZ_QUESTIONS.reduce((acc, q) => {
    return answers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const handleSelect = (questionId: number, optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleResetQuiz = () => {
    setAnswers({});
  };

  return (
    <div className="space-y-16">
      {/* 4 Key Takeaways */}
      <div id="ringkasan" className="scroll-mt-32 space-y-5">
        <div className="space-y-1">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
            Ringkasan Materi 1
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            4 Poin Utama Context-Free Language
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TAKEAWAYS.map((item) => (
            <div
              key={item.num}
              className="surface-card rounded-2xl border-t-4 border-t-cyan-500 p-5 sm:p-6 space-y-2"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-bold text-indigo-600 dark:text-cyan-400 tabular-nums">
                  {item.num}
                </span>
                <h4 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h4>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 4-Question Interactive Quiz */}
      <div id="kuis" className="scroll-mt-32 surface-card rounded-2xl border-t-4 border-t-indigo-500 p-5 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Kuis Evaluasi CFL &amp; PDA
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Pilih jawaban terbaik untuk menguji pemahaman Anda tentang Context-Free Language dan Pushdown Automata.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-center">
            <div
              data-testid="quiz-score"
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-sm font-bold text-slate-900 dark:text-white tabular-nums"
            >
              Skor: {score} / {QUIZ_QUESTIONS.length}
              <span className="text-xs font-normal text-slate-500 dark:text-slate-400 ml-2">
                ({answeredCount} terjawab)
              </span>
            </div>
            <button
              type="button"
              onClick={handleResetQuiz}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ResetIcon className="w-4 h-4" />
              <span>Ulangi</span>
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {QUIZ_QUESTIONS.map((q) => {
            const selected = answers[q.id];
            const isAnswered = selected !== undefined;
            const isCorrect = selected === q.correctIndex;

            return (
              <div
                key={q.id}
                className="p-5 rounded-xl bg-slate-50 dark:bg-[#0E1428] border border-slate-200 dark:border-slate-800 space-y-4"
              >
                <div className="flex items-start gap-3">
                  <span className="font-mono text-sm font-bold text-indigo-600 dark:text-cyan-400 tabular-nums pt-0.5">
                    0{q.id}.
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-snug">
                    {q.question}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2.5 pl-0 sm:pl-7">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = selected === optIdx;
                    const isRightOption = optIdx === q.correctIndex;
                    let optionStyle =
                      'border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900/70 text-slate-800 dark:text-slate-200 hover:border-cyan-400';

                    if (isAnswered) {
                      if (isRightOption) {
                        optionStyle =
                          'border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-100 font-medium';
                      } else if (isPicked && !isRightOption) {
                        optionStyle =
                          'border-rose-500 bg-rose-500/15 text-rose-900 dark:text-rose-100';
                      } else {
                        optionStyle =
                          'border-slate-200/70 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 text-slate-500 dark:text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelect(q.id, optIdx)}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition-colors flex items-start gap-3 cursor-pointer ${optionStyle}`}
                      >
                        <span className="font-mono font-bold shrink-0">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        <span className="flex-1">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div
                    className={`sm:ml-7 p-3.5 rounded-lg border text-xs sm:text-sm flex items-start gap-2.5 ${
                      isCorrect
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
                        : 'bg-rose-500/10 border-rose-500/30 text-rose-800 dark:text-rose-200'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircleIcon className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <XCircleIcon className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <span className="font-bold">
                        {isCorrect ? 'Benar!' : 'Kurang tepat.'}
                      </span>{' '}
                      {q.explanation}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
