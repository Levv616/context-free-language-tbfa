export type PdaId = 'anbn' | 'balanced';

export interface PdaTransitionRow {
  id: string;
  from: string;
  input: string;
  pop: string;
  to: string;
  push: string;
  description: string;
}

export interface PdaDefinition {
  id: PdaId;
  title: string;
  subtitle: string;
  formalLatex: string;
  states: string[];
  acceptState: string;
  alphabet: string[];
  transitions: PdaTransitionRow[];
  presets: Array<{ label: string; value: string; expected: 'Accept' | 'Reject' }>;
}

export interface PdaStep {
  stepIndex: number;
  state: string;
  cursor: number;
  stack: string[];
  activeTransitionId: string | null;
  action: 'init' | 'push' | 'pop' | 'accept' | 'reject';
  readSymbol: string;
  message: string;
  status: 'running' | 'accepted' | 'rejected';
}

export const PDA_DEFINITIONS: Record<PdaId, PdaDefinition> = {
  anbn: {
    id: 'anbn',
    title: 'PDA 1: Pengenal {aⁿbⁿ | n ≥ 1}',
    subtitle: 'Memastikan setiap simbol a didorong ke stack, lalu dicocokkan satu per satu oleh simbol b.',
    formalLatex: 'M_1 = (\\{q_0, q_1, q_2, q_3\\}, \\{a, b\\}, \\{A, Z_0\\}, \\delta, q_0, \\{q_3\\})',
    states: ['q0', 'q1', 'q2', 'q3'],
    acceptState: 'q3',
    alphabet: ['a', 'b'],
    transitions: [
      {
        id: 't1',
        from: 'q0',
        input: 'ε',
        pop: 'ε',
        to: 'q1',
        push: 'Z0',
        description: 'Dorong penanda dasar stack Z₀ dan mulai fase membaca "a".',
      },
      {
        id: 't2',
        from: 'q1',
        input: 'a',
        pop: 'ε',
        to: 'q1',
        push: 'A',
        description: 'Setiap membaca "a", dorong satu simbol "A" ke atas stack.',
      },
      {
        id: 't3',
        from: 'q1',
        input: 'b',
        pop: 'A',
        to: 'q2',
        push: 'ε',
        description: 'Saat "b" pertama terbaca, pop "A" dan berpindah ke fase membaca "b" (q2).',
      },
      {
        id: 't4',
        from: 'q2',
        input: 'b',
        pop: 'A',
        to: 'q2',
        push: 'ε',
        description: 'Untuk setiap "b" berikutnya, keluarkan (pop) satu "A" dari stack.',
      },
      {
        id: 't5',
        from: 'q2',
        input: 'ε',
        pop: 'Z0',
        to: 'q3',
        push: 'ε',
        description: 'Input habis dan stack kembali ke dasar Z₀: pindah ke final state q3 (Accept).',
      },
    ],
    presets: [
      { label: 'aabb', value: 'aabb', expected: 'Accept' },
      { label: 'aaabbb', value: 'aaabbb', expected: 'Accept' },
      { label: 'aab', value: 'aab', expected: 'Reject' },
      { label: 'abb', value: 'abb', expected: 'Reject' },
    ],
  },
  balanced: {
    id: 'balanced',
    title: 'PDA 2: Pengenal Tanda Kurung Seimbang',
    subtitle: 'Menyimpan setiap "(" ke dalam stack dan mencocokkannya saat menemukan ")".',
    formalLatex: 'M_2 = (\\{q_0, q_1, q_2\\}, \\{(, )\\}, \\{(, Z_0\\}, \\delta, q_0, \\{q_2\\})',
    states: ['q0', 'q1', 'q2'],
    acceptState: 'q2',
    alphabet: ['(', ')'],
    transitions: [
      {
        id: 'p1',
        from: 'q0',
        input: 'ε',
        pop: 'ε',
        to: 'q1',
        push: 'Z0',
        description: 'Inisialisasi dasar stack dengan Z₀ dan mulai membaca tanda kurung.',
      },
      {
        id: 'p2',
        from: 'q1',
        input: '(',
        pop: 'ε',
        to: 'q1',
        push: '(',
        description: 'Baca kurung buka "(", dorong "(" ke puncak stack.',
      },
      {
        id: 'p3',
        from: 'q1',
        input: ')',
        pop: '(',
        to: 'q1',
        push: 'ε',
        description: 'Baca kurung tutup ")", pop "(" yang berpasangan dari stack.',
      },
      {
        id: 'p4',
        from: 'q1',
        input: 'ε',
        pop: 'Z0',
        to: 'q2',
        push: 'ε',
        description: 'Semua input telah terbaca dan tidak ada "(" tersisa: terima di q2.',
      },
    ],
    presets: [
      { label: '(())()', value: '(())()', expected: 'Accept' },
      { label: '((()))', value: '((()))', expected: 'Accept' },
      { label: '(()', value: '(()', expected: 'Reject' },
      { label: '())(', value: '())(', expected: 'Reject' },
    ],
  },
};

export function simulatePDA(pdaId: PdaId, rawInput: string): PdaStep[] {
  const input = rawInput.trim();
  const steps: PdaStep[] = [];

  if (pdaId === 'anbn') {
    steps.push({
      stepIndex: 0,
      state: 'q0',
      cursor: 0,
      stack: [],
      activeTransitionId: null,
      action: 'init',
      readSymbol: '—',
      message: 'State awal q0, stack masih kosong.',
      status: 'running',
    });

    const stack: string[] = ['Z0'];
    let state = 'q1';
    let cursor = 0;

    steps.push({
      stepIndex: 1,
      state,
      cursor,
      stack: [...stack],
      activeTransitionId: 't1',
      action: 'push',
      readSymbol: 'ε',
      message: 'Transisi δ(q0, ε, ε) → (q1, Z₀): inisialisasi dasar stack.',
      status: 'running',
    });

    let stepIdx = 2;
    while (cursor < input.length) {
      const ch = input[cursor];
      if (ch !== 'a' && ch !== 'b') {
        steps.push({
          stepIndex: stepIdx,
          state,
          cursor,
          stack: [...stack],
          activeTransitionId: null,
          action: 'reject',
          readSymbol: ch,
          message: `Simbol "${ch}" tidak termasuk alfabet Σ = {a, b}. String ditolak (Reject).`,
          status: 'rejected',
        });
        return steps;
      }

      if (state === 'q1') {
        if (ch === 'a') {
          stack.push('A');
          cursor++;
          steps.push({
            stepIndex: stepIdx++,
            state: 'q1',
            cursor,
            stack: [...stack],
            activeTransitionId: 't2',
            action: 'push',
            readSymbol: 'a',
            message: `Membaca "a": push "A" ke stack (tinggi stack: ${stack.length}).`,
            status: 'running',
          });
        } else {
          if (stack[stack.length - 1] === 'A') {
            stack.pop();
            state = 'q2';
            cursor++;
            steps.push({
              stepIndex: stepIdx++,
              state: 'q2',
              cursor,
              stack: [...stack],
              activeTransitionId: 't3',
              action: 'pop',
              readSymbol: 'b',
              message: 'Membaca "b" pertama: pop "A" dari stack dan pindah ke state q2.',
              status: 'running',
            });
          } else {
            steps.push({
              stepIndex: stepIdx,
              state,
              cursor,
              stack: [...stack],
              activeTransitionId: null,
              action: 'reject',
              readSymbol: 'b',
              message: 'Membaca "b" saat tidak ada "A" di puncak stack. String ditolak (Reject).',
              status: 'rejected',
            });
            return steps;
          }
        }
      } else if (state === 'q2') {
        if (ch === 'b') {
          if (stack[stack.length - 1] === 'A') {
            stack.pop();
            cursor++;
            steps.push({
              stepIndex: stepIdx++,
              state: 'q2',
              cursor,
              stack: [...stack],
              activeTransitionId: 't4',
              action: 'pop',
              readSymbol: 'b',
              message: 'Membaca "b": pop "A" dari stack.',
              status: 'running',
            });
          } else {
            steps.push({
              stepIndex: stepIdx,
              state: 'q2',
              cursor,
              stack: [...stack],
              activeTransitionId: null,
              action: 'reject',
              readSymbol: 'b',
              message: 'Jumlah "b" melebihi "a" (puncak stack Z₀, bukan A). String ditolak (Reject).',
              status: 'rejected',
            });
            return steps;
          }
        } else {
          steps.push({
            stepIndex: stepIdx,
            state: 'q2',
            cursor,
            stack: [...stack],
            activeTransitionId: null,
            action: 'reject',
            readSymbol: 'a',
            message: 'Ditemukan "a" setelah fase "b" dimulai (di state q2). String ditolak (Reject).',
            status: 'rejected',
          });
          return steps;
        }
      }
    }

    if (state === 'q2' && stack.length === 1 && stack[0] === 'Z0') {
      stack.pop();
      steps.push({
        stepIndex: stepIdx,
        state: 'q3',
        cursor,
        stack: [...stack],
        activeTransitionId: 't5',
        action: 'accept',
        readSymbol: 'ε',
        message: 'Input selesai dan puncak stack adalah Z₀: pop Z₀, masuk ke final state q3 (Accept).',
        status: 'accepted',
      });
    } else if (state === 'q1') {
      steps.push({
        stepIndex: stepIdx,
        state,
        cursor,
        stack: [...stack],
        activeTransitionId: null,
        action: 'reject',
        readSymbol: 'ε',
        message:
          input.length === 0
            ? 'Input kosong tidak memiliki simbol "b" untuk menuju q2 (n ≥ 1). String ditolak (Reject).'
            : 'Input habis saat masih di q1 (tidak ada simbol "b"). String ditolak (Reject).',
        status: 'rejected',
      });
    } else {
      steps.push({
        stepIndex: stepIdx,
        state,
        cursor,
        stack: [...stack],
        activeTransitionId: null,
        action: 'reject',
        readSymbol: 'ε',
        message: `Input habis tetapi masih tersisa ${stack.length - 1} simbol "A" di stack ("a" lebih banyak dari "b"). String ditolak (Reject).`,
        status: 'rejected',
      });
    }

    return steps;
  }

  // PDA 2: Balanced Parentheses
  steps.push({
    stepIndex: 0,
    state: 'q0',
    cursor: 0,
    stack: [],
    activeTransitionId: null,
    action: 'init',
    readSymbol: '—',
    message: 'State awal q0, stack masih kosong.',
    status: 'running',
  });

  const stack: string[] = ['Z0'];
  const state = 'q1';
  let cursor = 0;

  steps.push({
    stepIndex: 1,
    state,
    cursor,
    stack: [...stack],
    activeTransitionId: 'p1',
    action: 'push',
    readSymbol: 'ε',
    message: 'Transisi δ(q0, ε, ε) → (q1, Z₀): inisialisasi dasar stack.',
    status: 'running',
  });

  let stepIdx = 2;
  while (cursor < input.length) {
    const ch = input[cursor];
    if (ch !== '(' && ch !== ')') {
      steps.push({
        stepIndex: stepIdx,
        state,
        cursor,
        stack: [...stack],
        activeTransitionId: null,
        action: 'reject',
        readSymbol: ch,
        message: `Simbol "${ch}" tidak valid. Gunakan hanya "(" dan ")". String ditolak (Reject).`,
        status: 'rejected',
      });
      return steps;
    }

    if (ch === '(') {
      stack.push('(');
      cursor++;
      steps.push({
        stepIndex: stepIdx++,
        state: 'q1',
        cursor,
        stack: [...stack],
        activeTransitionId: 'p2',
        action: 'push',
        readSymbol: '(',
        message: 'Membaca "(": push "(" ke puncak stack.',
        status: 'running',
      });
    } else {
      if (stack[stack.length - 1] === '(') {
        stack.pop();
        cursor++;
        steps.push({
          stepIndex: stepIdx++,
          state: 'q1',
          cursor,
          stack: [...stack],
          activeTransitionId: 'p3',
          action: 'pop',
          readSymbol: ')',
          message: 'Membaca ")": pop "(" yang berpasangan dari stack.',
          status: 'running',
        });
      } else {
        steps.push({
          stepIndex: stepIdx,
          state: 'q1',
          cursor,
          stack: [...stack],
          activeTransitionId: null,
          action: 'reject',
          readSymbol: ')',
          message: 'Membaca ")" saat tidak ada "(" di stack (puncak adalah Z₀). String ditolak (Reject).',
          status: 'rejected',
        });
        return steps;
      }
    }
  }

  if (stack.length === 1 && stack[0] === 'Z0') {
    stack.pop();
    steps.push({
      stepIndex: stepIdx,
      state: 'q2',
      cursor,
      stack: [...stack],
      activeTransitionId: 'p4',
      action: 'accept',
      readSymbol: 'ε',
      message: 'Input selesai dan seluruh kurung seimbang (puncak stack Z₀): diterima di q2 (Accept).',
      status: 'accepted',
    });
  } else {
    steps.push({
      stepIndex: stepIdx,
      state: 'q1',
      cursor,
      stack: [...stack],
      activeTransitionId: null,
      action: 'reject',
      readSymbol: 'ε',
      message: `Input habis tetapi masih tersisa ${stack.length - 1} kurung buka "(" di stack. String ditolak (Reject).`,
      status: 'rejected',
    });
  }

  return steps;
}
