export type GrammarId = 'anbn' | 'palindrome' | 'balanced' | 'arithmetic';

export type DerivationMode = 'leftmost' | 'rightmost';

export interface ParseNode {
  id: string;
  symbol: string;
  isTerminal: boolean;
  ruleApplied?: string;
  children: ParseNode[];
}

export interface PositionedTreeNode {
  id: string;
  symbol: string;
  isTerminal: boolean;
  x: number;
  y: number;
  parentId: string | null;
}

export interface DerivationStep {
  stepIndex: number;
  sententialTokens: string[];
  targetTokenIndex: number | null;
  ruleApplied: string | null;
  expandedNodeId: string | null;
  visibleNodeIds: string[];
  note: string;
}

export interface GrammarDefinition {
  id: GrammarId;
  title: string;
  shortLabel: string;
  formalLatex: string;
  rulesLatex: string[];
  rulesList: string[];
  targetString: string;
  description: string;
  exampleNote: string;
  pdaSummary: string;
  placeholder: string;
  sampleValid: string[];
  sampleInvalid: string[];
  tree: ParseNode;
}

function n(
  id: string,
  symbol: string,
  isTerminal: boolean,
  children: ParseNode[] = [],
  ruleApplied?: string
): ParseNode {
  return { id, symbol, isTerminal, children, ruleApplied };
}

export const GRAMMARS: Record<GrammarId, GrammarDefinition> = {
  anbn: {
    id: 'anbn',
    title: 'Bahasa {aⁿbⁿ | n ≥ 1}',
    shortLabel: 'aⁿbⁿ (n ≥ 1)',
    formalLatex: 'G_1 = (\\{S\\}, \\{a, b\\}, R, S)',
    rulesLatex: ['S \\to aSb \\mid ab'],
    rulesList: ['S → aSb', 'S → ab'],
    targetString: 'aaabbb',
    description:
      'CFL klasik yang menuntut jumlah huruf a di awal tepat sama dengan jumlah huruf b di akhir.',
    exampleNote:
      'Setiap pemakaian aturan rekursif S → aSb menambahkan sepasang simbol a dan b secara simetris sebelum ditutup dengan S → ab.',
    pdaSummary:
      'PDA mendorong satu simbol A ke stack setiap membaca "a", lalu melakukan pop A untuk setiap "b". Diterima jika stack tepat menyisakan Z₀ saat input habis (deterministik / DCFL).',
    placeholder: 'Contoh: aabb atau aaabbb',
    sampleValid: ['ab', 'aabb', 'aaabbb'],
    sampleInvalid: ['aab', 'abb', 'ba', ''],
    tree: n('n0', 'S', false, [
      n('n1', 'a', true),
      n('n2', 'S', false, [
        n('n3', 'a', true),
        n('n4', 'S', false, [
          n('n5', 'a', true),
          n('n6', 'b', true),
        ], 'S → ab'),
        n('n7', 'b', true),
      ], 'S → aSb'),
      n('n8', 'b', true),
    ], 'S → aSb'),
  },
  palindrome: {
    id: 'palindrome',
    title: 'Palindrom wwᴿ pada {a, b}',
    shortLabel: 'Palindrom wwᴿ',
    formalLatex: 'G_2 = (\\{S\\}, \\{a, b\\}, R, S)',
    rulesLatex: ['S \\to aSa \\mid bSb \\mid a \\mid b \\mid \\varepsilon'],
    rulesList: ['S → aSa', 'S → bSb', 'S → a', 'S → b', 'S → ε'],
    targetString: 'ababa',
    description:
      'Himpunan string di atas {a, b} yang simetris terhadap titik tengahnya (dibaca sama dari kiri maupun kanan).',
    exampleNote:
      'Aturan S → aSa dan S → bSb membungkus bagian tengah secara simetris, lalu diakhiri simbol tengah (a, b, atau ε).',
    pdaSummary:
      'PDA mendorong paruh pertama simbol ke stack, lalu menebak secara nondeterministik titik tengah string (transisi ε) sebelum mencocokkan (pop) paruh kedua secara terbalik.',
    placeholder: 'Contoh: ababa atau abba',
    sampleValid: ['ababa', 'abba', 'a', ''],
    sampleInvalid: ['ab', 'aab', 'abc'],
    tree: n('p0', 'S', false, [
      n('p1', 'a', true),
      n('p2', 'S', false, [
        n('p3', 'b', true),
        n('p4', 'S', false, [
          n('p5', 'a', true),
        ], 'S → a'),
        n('p6', 'b', true),
      ], 'S → bSb'),
      n('p7', 'a', true),
    ], 'S → aSa'),
  },
  balanced: {
    id: 'balanced',
    title: 'Tanda Kurung Seimbang',
    shortLabel: 'Kurung Seimbang',
    formalLatex: 'G_3 = (\\{S\\}, \\{(, )\\}, R, S)',
    rulesLatex: ['S \\to (S)S \\mid \\varepsilon'],
    rulesList: ['S → (S)S', 'S → ε'],
    targetString: '(()())',
    description:
      'Bahasa Dyck untuk seluruh pasangan kurung buka dan tutup yang terstruktur bersarang secara valid.',
    exampleNote:
      'Perhatikan perbedaan Leftmost dan Rightmost pada S → (S)S: Leftmost menyelesaikan kurung di dalam dulu, sedangkan Rightmost memproses S di sisi kanan dulu.',
    pdaSummary:
      'PDA melakukan push "(" ke stack tiap menemui kurung buka dan pop "(" tiap menemui kurung tutup. String diterima jika stack kembali ke Z₀ di akhir input.',
    placeholder: 'Contoh: (()()) atau ()()',
    sampleValid: ['()', '(())', '(()())', ''],
    sampleInvalid: ['(()', '())(', ')('],
    tree: n('b0', 'S', false, [
      n('b1', '(', true),
      n('b2', 'S', false, [
        n('b3', '(', true),
        n('b4', 'S', false, [n('b5', 'ε', true)], 'S → ε'),
        n('b6', ')', true),
        n('b7', 'S', false, [
          n('b8', '(', true),
          n('b9', 'S', false, [n('b10', 'ε', true)], 'S → ε'),
          n('b11', ')', true),
          n('b12', 'S', false, [n('b13', 'ε', true)], 'S → ε'),
        ], 'S → (S)S'),
      ], 'S → (S)S'),
      n('b14', ')', true),
      n('b15', 'S', false, [n('b16', 'ε', true)], 'S → ε'),
    ], 'S → (S)S'),
  },
  arithmetic: {
    id: 'arithmetic',
    title: 'Ekspresi Aritmetika Sederhana',
    shortLabel: 'Ekspresi Aritmetika',
    formalLatex: 'G_4 = (\\{E, T, F\\}, \\{+, *, (, ), \\text{id}\\}, R, E)',
    rulesLatex: [
      'E \\to E + T \\mid T',
      'T \\to T * F \\mid F',
      'F \\to (E) \\mid \\text{id}',
    ],
    rulesList: [
      'E → E + T',
      'E → T',
      'T → T * F',
      'T → F',
      'F → (E)',
      'F → id',
    ],
    targetString: 'id + id * id',
    description:
      'CFL untuk ekspresi matematika berpresedensi: penjumlahan (+) berada di level E, sedangkan perkalian (*) berada lebih dalam di level T.',
    exampleNote:
      'Karena T berada di bawah E, perkalian id * id selalu terikat lebih erat sebelum dijumlahkan dengan id pertama—menghilangkan ambiguitas.',
    pdaSummary:
      'PDA mensimulasikan parser top-down (mengekspansi E, T, F di stack dan mencocokkan terminal) atau shift-reduce bottom-up dengan stack operator serta tanda kurung.',
    placeholder: 'Contoh: id + id * id atau (id + id) * id',
    sampleValid: ['id + id * id', '(id + id) * id', 'id'],
    sampleInvalid: ['id + * id', '(id + id', 'id id'],
    tree: n('e0', 'E', false, [
      n('e1', 'E', false, [
        n('e2', 'T', false, [
          n('e3', 'F', false, [
            n('e4', 'id', true),
          ], 'F → id'),
        ], 'T → F'),
      ], 'E → T'),
      n('e5', '+', true),
      n('e6', 'T', false, [
        n('e7', 'T', false, [
          n('e8', 'F', false, [
            n('e9', 'id', true),
          ], 'F → id'),
        ], 'T → F'),
        n('e10', '*', true),
        n('e11', 'F', false, [
          n('e12', 'id', true),
        ], 'F → id'),
      ], 'T → T * F'),
    ], 'E → E + T'),
  },
};

export function generateDerivationSteps(
  grammarId: GrammarId,
  mode: DerivationMode
): DerivationStep[] {
  const grammar = GRAMMARS[grammarId];
  const root = grammar.tree;
  const steps: DerivationStep[] = [];

  let frontier: ParseNode[] = [root];
  const visibleSet = new Set<string>([root.id]);

  const formatFrontierTokens = (nodes: ParseNode[]): string[] =>
    nodes.filter((item) => item.symbol !== 'ε').map((item) => item.symbol);

  const pickNextExpandIndex = (nodes: ParseNode[]): number => {
    if (mode === 'leftmost') {
      return nodes.findIndex((item) => !item.isTerminal && item.children.length > 0);
    }
    for (let i = nodes.length - 1; i >= 0; i--) {
      if (!nodes[i].isTerminal && nodes[i].children.length > 0) {
        return i;
      }
    }
    return -1;
  };

  const initialIdx = pickNextExpandIndex(frontier);
  steps.push({
    stepIndex: 0,
    sententialTokens: formatFrontierTokens(frontier),
    targetTokenIndex: initialIdx >= 0 ? initialIdx : null,
    ruleApplied: null,
    expandedNodeId: null,
    visibleNodeIds: Array.from(visibleSet),
    note: `Mulai dari simbol awal ${root.symbol}.`,
  });

  let stepCounter = 1;
  while (true) {
    const expandIdx = pickNextExpandIndex(frontier);
    if (expandIdx === -1) break;

    const targetNode = frontier[expandIdx];
    const children = targetNode.children;
    for (const child of children) {
      visibleSet.add(child.id);
    }

    const nextFrontier = [
      ...frontier.slice(0, expandIdx),
      ...children,
      ...frontier.slice(expandIdx + 1),
    ];

    const nextTargetIdxRaw = pickNextExpandIndex(nextFrontier);
    let nextTargetDisplayIdx: number | null = null;
    if (nextTargetIdxRaw !== -1) {
      let displayIdx = 0;
      for (let i = 0; i < nextTargetIdxRaw; i++) {
        if (nextFrontier[i].symbol !== 'ε') displayIdx++;
      }
      nextTargetDisplayIdx = displayIdx;
    }

    const ruleText = targetNode.ruleApplied ?? `${targetNode.symbol} → ...`;
    const isFinished = nextTargetIdxRaw === -1;

    steps.push({
      stepIndex: stepCounter,
      sententialTokens: formatFrontierTokens(nextFrontier),
      targetTokenIndex: nextTargetDisplayIdx,
      ruleApplied: ruleText,
      expandedNodeId: targetNode.id,
      visibleNodeIds: Array.from(visibleSet),
      note: isFinished
        ? `Terapkan aturan ${ruleText}. Semua simbol kini berupa terminal — derivasi ${mode === 'leftmost' ? 'leftmost' : 'rightmost'} selesai!`
        : `Terapkan aturan ${ruleText} pada nonterminal ${mode === 'leftmost' ? 'paling kiri' : 'paling kanan'} (${targetNode.symbol}).`,
    });

    frontier = nextFrontier;
    stepCounter++;
  }

  return steps;
}

export function computeTreeLayout(root: ParseNode): {
  nodes: PositionedTreeNode[];
  edges: Array<{ fromId: string; toId: string }>;
  width: number;
  height: number;
} {
  let leafCounter = 0;
  const coords = new Map<string, { x: number; y: number }>();
  const edges: Array<{ fromId: string; toId: string }> = [];
  const allNodes: Array<{ node: ParseNode; parentId: string | null }> = [];
  let maxDepth = 0;

  function assignPositions(node: ParseNode, depth: number, parentId: string | null): number {
    maxDepth = Math.max(maxDepth, depth);
    allNodes.push({ node, parentId });
    if (parentId) {
      edges.push({ fromId: parentId, toId: node.id });
    }

    if (node.children.length === 0) {
      const x = leafCounter * 58 + 44;
      leafCounter += 1;
      coords.set(node.id, { x, y: depth * 64 + 34 });
      return x;
    }

    const childXs = node.children.map((c) => assignPositions(c, depth + 1, node.id));
    const avgX = (childXs[0] + childXs[childXs.length - 1]) / 2;
    coords.set(node.id, { x: avgX, y: depth * 64 + 34 });
    return avgX;
  }

  assignPositions(root, 0, null);

  const nodes: PositionedTreeNode[] = allNodes.map(({ node, parentId }) => {
    const pos = coords.get(node.id) ?? { x: 40, y: 34 };
    return {
      id: node.id,
      symbol: node.symbol,
      isTerminal: node.isTerminal,
      x: pos.x,
      y: pos.y,
      parentId,
    };
  });

  const width = Math.max(360, leafCounter * 58 + 30);
  const height = Math.max(220, (maxDepth + 1) * 64 + 26);

  return { nodes, edges, width, height };
}

export interface MembershipResult {
  accepted: boolean;
  reason: string;
  detail: string;
}

export function checkMembership(grammarId: GrammarId, rawInput: string): MembershipResult {
  const trimmed = rawInput.trim();

  switch (grammarId) {
    case 'anbn': {
      const compact = trimmed.replace(/\s+/g, '');
      if (compact.length === 0) {
        return {
          accepted: false,
          reason: 'Bukan anggota',
          detail: 'String kosong (ε) ditolak karena syarat bahasa ini adalah n ≥ 1 (minimal "ab").',
        };
      }
      if (!/^[ab]+$/.test(compact)) {
        return {
          accepted: false,
          reason: 'Bukan anggota',
          detail: 'Input mengandung karakter di luar alfabet Σ = {a, b}.',
        };
      }
      const match = compact.match(/^(a+)(b+)$/);
      if (!match) {
        return {
          accepted: false,
          reason: 'Bukan anggota',
          detail: 'Semua simbol "a" harus muncul terlebih dahulu sebelum semua simbol "b".',
        };
      }
      const aCount = match[1].length;
      const bCount = match[2].length;
      if (aCount !== bCount) {
        return {
          accepted: false,
          reason: 'Bukan anggota',
          detail: `Jumlah "a" (${aCount}) tidak sama dengan jumlah "b" (${bCount}).`,
        };
      }
      return {
        accepted: true,
        reason: 'Anggota CFL',
        detail: `Valid: terdapat ${aCount} huruf "a" diikuti tepat ${bCount} huruf "b" (n = ${aCount} ≥ 1).`,
      };
    }

    case 'palindrome': {
      const compact = trimmed === 'ε' ? '' : trimmed.replace(/\s+/g, '');
      if (!/^[ab]*$/.test(compact)) {
        return {
          accepted: false,
          reason: 'Bukan anggota',
          detail: 'Input mengandung karakter di luar alfabet Σ = {a, b}.',
        };
      }
      const reversed = compact.split('').reverse().join('');
      if (compact !== reversed) {
        return {
          accepted: false,
          reason: 'Bukan anggota',
          detail: `"${compact}" tidak sama jika dibaca terbalik ("${reversed}").`,
        };
      }
      return {
        accepted: true,
        reason: 'Anggota CFL',
        detail:
          compact.length === 0
            ? 'Valid: string kosong (ε) dihasilkan langsung oleh aturan S → ε.'
            : `Valid: "${compact}" simetris (dibaca sama dari kedua arah).`,
      };
    }

    case 'balanced': {
      const compact = trimmed === 'ε' ? '' : trimmed.replace(/\s+/g, '');
      if (!/^[()]*$/.test(compact)) {
        return {
          accepted: false,
          reason: 'Bukan anggota',
          detail: 'Input hanya boleh terdiri dari simbol "(" dan ")".',
        };
      }
      let depth = 0;
      for (let i = 0; i < compact.length; i++) {
        if (compact[i] === '(') {
          depth++;
        } else {
          depth--;
          if (depth < 0) {
            return {
              accepted: false,
              reason: 'Bukan anggota',
              detail: `Ditemukan kurung tutup ")" tanpa pasangan pada indeks ke-${i + 1}.`,
            };
          }
        }
      }
      if (depth !== 0) {
        return {
          accepted: false,
          reason: 'Bukan anggota',
          detail: `Masih terdapat ${depth} kurung buka "(" yang belum ditutup.`,
        };
      }
      return {
        accepted: true,
        reason: 'Anggota CFL',
        detail:
          compact.length === 0
            ? 'Valid: string kosong (ε) diterima oleh produksi S → ε.'
            : `Valid: seluruh ${compact.length / 2} pasang tanda kurung tertutup seimbang.`,
      };
    }

    case 'arithmetic': {
      if (trimmed.length === 0) {
        return {
          accepted: false,
          reason: 'Bukan anggota',
          detail: 'Ekspresi tidak boleh kosong.',
        };
      }

      const tokens: string[] = [];
      let i = 0;
      while (i < trimmed.length) {
        const ch = trimmed[i];
        if (/\s/.test(ch)) {
          i++;
          continue;
        }
        if (ch === '+' || ch === '*' || ch === '(' || ch === ')') {
          tokens.push(ch);
          i++;
          continue;
        }
        if (trimmed.slice(i, i + 2) === 'id' && (i + 2 >= trimmed.length || !/[a-zA-Z0-9_]/.test(trimmed[i + 2]))) {
          tokens.push('id');
          i += 2;
          continue;
        }
        return {
          accepted: false,
          reason: 'Bukan anggota',
          detail: `Token tidak dikenali di sekitar "${trimmed.slice(i, i + 6)}". Gunakan terminal "id", "+", "*", "(", dan ")".`,
        };
      }

      let pos = 0;
      let errorMsg = '';

      function parseE(): boolean {
        if (!parseT()) return false;
        while (pos < tokens.length && tokens[pos] === '+') {
          pos++;
          if (!parseT()) {
            if (!errorMsg) errorMsg = 'Diharapkan operand setelah operator "+".';
            return false;
          }
        }
        return true;
      }

      function parseT(): boolean {
        if (!parseF()) return false;
        while (pos < tokens.length && tokens[pos] === '*') {
          pos++;
          if (!parseF()) {
            if (!errorMsg) errorMsg = 'Diharapkan operand setelah operator "*".';
            return false;
          }
        }
        return true;
      }

      function parseF(): boolean {
        if (pos >= tokens.length) {
          if (!errorMsg) errorMsg = 'Ekspresi berakhir terlalu cepat.';
          return false;
        }
        if (tokens[pos] === 'id') {
          pos++;
          return true;
        }
        if (tokens[pos] === '(') {
          pos++;
          if (!parseE()) return false;
          if (pos >= tokens.length || tokens[pos] !== ')') {
            if (!errorMsg) errorMsg = 'Kurung buka "(" tidak memiliki pasangan ")".';
            return false;
          }
          pos++;
          return true;
        }
        if (!errorMsg) errorMsg = `Token tak terduga "${tokens[pos]}" saat mengharapkan "id" atau "(".`;
        return false;
      }

      const ok = parseE();
      if (!ok || pos < tokens.length) {
        return {
          accepted: false,
          reason: 'Bukan anggota',
          detail: errorMsg || `Token sisa tak valid di posisi "${tokens[pos]}".`,
        };
      }

      return {
        accepted: true,
        reason: 'Anggota CFL',
        detail: `Valid: ekspresi [${tokens.join(' ')}] berhasil diparsing sesuai hierarki presedensi E → T → F.`,
      };
    }
  }
}

export type NonCflId = 'anbncn' | 'ww';

export function checkNonCflLanguage(lang: NonCflId, rawInput: string): MembershipResult {
  const compact = rawInput.trim().replace(/\s+/g, '');

  if (lang === 'anbncn') {
    if (compact.length === 0) {
      return {
        accepted: false,
        reason: 'Bukan anggota',
        detail: 'String kosong ditolak karena syarat {aⁿbⁿcⁿ | n ≥ 1} menuntut minimal satu triplet "abc".',
      };
    }
    if (!/^[abc]+$/.test(compact)) {
      return {
        accepted: false,
        reason: 'Bukan anggota',
        detail: 'Input mengandung karakter di luar alfabet Σ = {a, b, c}.',
      };
    }
    const match = compact.match(/^(a+)(b+)(c+)$/);
    if (!match) {
      return {
        accepted: false,
        reason: 'Bukan anggota',
        detail: 'Urutan harus berupa semua "a", diikuti semua "b", lalu semua "c".',
      };
    }
    const na = match[1].length;
    const nb = match[2].length;
    const nc = match[3].length;
    if (na === nb && nb === nc) {
      return {
        accepted: true,
        reason: 'Anggota {aⁿbⁿcⁿ} (Bahasa Non-CFL)',
        detail: `String memiliki ${na} "a", ${nb} "b", dan ${nc} "c". Meskipun valid secara pola, {aⁿbⁿcⁿ} BUKAN CFL karena satu stack PDA tidak dapat membandingkan tiga hitungan sekaligus.`,
      };
    }
    return {
      accepted: false,
      reason: 'Bukan anggota',
      detail: `Jumlah tidak seimbang: a=${na}, b=${nb}, c=${nc}.`,
    };
  }

  // {ww | w ∈ {a, b}*}
  if (!/^[ab]*$/.test(compact)) {
    return {
      accepted: false,
      reason: 'Bukan anggota',
      detail: 'Input mengandung karakter di luar alfabet Σ = {a, b}.',
    };
  }
  if (compact.length % 2 !== 0) {
    return {
      accepted: false,
      reason: 'Bukan anggota',
      detail: `Panjang string (${compact.length}) ganjil sehingga tidak mungkin berbentuk duplikasi ww.`,
    };
  }
  const half = compact.length / 2;
  const first = compact.slice(0, half);
  const second = compact.slice(half);
  if (first === second) {
    return {
      accepted: true,
      reason: 'Anggota {ww} (Bahasa Non-CFL)',
      detail: `Valid sebagai ww dengan w = "${first || 'ε'}". Namun bahasa {ww} BUKAN CFL karena pencocokan urutan searah (FIFO) melampaui memori LIFO pada satu stack PDA.`,
    };
  }
  return {
    accepted: false,
    reason: 'Bukan anggota',
    detail: `Paruh pertama ("${first}") tidak sama dengan paruh kedua ("${second}").`,
  };
}
