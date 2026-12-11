import katex from 'katex';

export function renderMathToHtml(latex: string, displayMode = false): string {
  return katex.renderToString(latex, {
    throwOnError: false,
    displayMode,
    strict: false,
  });
}
