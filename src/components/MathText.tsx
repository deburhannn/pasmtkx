import React from 'react';

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Lightweight inline math renderer supporting:
 * - \frac{a}{b}
 * - \sqrt{x}
 * - ^{base}\log
 * - base^{exp} and base^n
 * - base_{sub}
 * - \times, \alpha, \theta, \sin, \cos, \tan
 */
function parseMathNodes(input: string, keyPrefix = 'm'): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let i = 0;
  let tokenIdx = 0;

  const pushText = (chunk: string) => {
    if (!chunk) return;
    const last = nodes[nodes.length - 1];
    if (typeof last === 'string') {
      nodes[nodes.length - 1] = last + chunk;
    } else {
      nodes.push(chunk);
    }
  };

  const readBraced = (start: number): { content: string; nextIndex: number } | null => {
    if (input[start] !== '{') return null;
    let depth = 0;
    let idx = start;
    while (idx < input.length) {
      if (input[idx] === '{') depth += 1;
      else if (input[idx] === '}') {
        depth -= 1;
        if (depth === 0) {
          return {
            content: input.slice(start + 1, idx),
            nextIndex: idx + 1,
          };
        }
      }
      idx += 1;
    }
    return null;
  };

  while (i < input.length) {
    // 1. \frac{num}{den}
    if (input.startsWith('\\frac{', i)) {
      const num = readBraced(i + 5);
      if (num) {
        const den = readBraced(num.nextIndex);
        if (den) {
          tokenIdx += 1;
          nodes.push(
            <span
              key={`${keyPrefix}-frac-${tokenIdx}`}
              className="math-serif inline-flex flex-col items-center align-middle mx-1 leading-none text-[0.9em]"
            >
              <span className="px-1 pb-0.5 border-b border-current">
                {parseMathNodes(num.content, `${keyPrefix}-n-${tokenIdx}`)}
              </span>
              <span className="px-1 pt-0.5">
                {parseMathNodes(den.content, `${keyPrefix}-d-${tokenIdx}`)}
              </span>
            </span>
          );
          i = den.nextIndex;
          continue;
        }
      }
    }

    // 2. \sqrt{content}
    if (input.startsWith('\\sqrt{', i)) {
      const inner = readBraced(i + 5);
      if (inner) {
        tokenIdx += 1;
        nodes.push(
          <span
            key={`${keyPrefix}-sqrt-${tokenIdx}`}
            className="math-serif inline-flex items-baseline whitespace-nowrap"
          >
            <span aria-hidden="true" className="text-[1.08em] leading-none mr-[1px]">
              √
            </span>
            <span className="border-t border-current pt-[1px] px-[2px] leading-tight">
              {parseMathNodes(inner.content, `${keyPrefix}-r-${tokenIdx}`)}
            </span>
          </span>
        );
        i = inner.nextIndex;
        continue;
      }
    }

    // 3. Named LaTeX symbols
    if (input.startsWith('\\times', i)) {
      pushText('×');
      i += 6;
      continue;
    }
    if (input.startsWith('\\alpha', i)) {
      tokenIdx += 1;
      nodes.push(
        <span key={`${keyPrefix}-alpha-${tokenIdx}`} className="math-serif italic">
          α
        </span>
      );
      i += 6;
      continue;
    }
    if (input.startsWith('\\theta', i)) {
      tokenIdx += 1;
      nodes.push(
        <span key={`${keyPrefix}-theta-${tokenIdx}`} className="math-serif italic">
          θ
        </span>
      );
      i += 6;
      continue;
    }
    if (input.startsWith('\\log', i)) {
      pushText('log');
      i += 4;
      continue;
    }
    if (input.startsWith('\\sin', i)) {
      pushText('sin');
      i += 4;
      continue;
    }
    if (input.startsWith('\\cos', i)) {
      pushText('cos');
      i += 4;
      continue;
    }
    if (input.startsWith('\\tan', i)) {
      pushText('tan');
      i += 4;
      continue;
    }

    // 4. Superscript ^{...} or ^x
    if (input[i] === '^') {
      if (input[i + 1] === '{') {
        const exp = readBraced(i + 1);
        if (exp) {
          tokenIdx += 1;
          nodes.push(
            <sup
              key={`${keyPrefix}-sup-${tokenIdx}`}
              className="math-serif text-[0.75em] leading-none align-super mx-[1px]"
            >
              {parseMathNodes(exp.content, `${keyPrefix}-sp-${tokenIdx}`)}
            </sup>
          );
          i = exp.nextIndex;
          continue;
        }
      } else if (i + 1 < input.length) {
        tokenIdx += 1;
        nodes.push(
          <sup
            key={`${keyPrefix}-supc-${tokenIdx}`}
            className="math-serif text-[0.75em] leading-none align-super"
          >
            {input[i + 1]}
          </sup>
        );
        i += 2;
        continue;
      }
    }

    // 5. Subscript _{...}
    if (input[i] === '_' && input[i + 1] === '{') {
      const sub = readBraced(i + 1);
      if (sub) {
        tokenIdx += 1;
        nodes.push(
          <sub
            key={`${keyPrefix}-sub-${tokenIdx}`}
            className="math-serif text-[0.75em] leading-none align-sub"
          >
            {parseMathNodes(sub.content, `${keyPrefix}-sb-${tokenIdx}`)}
          </sub>
        );
        i = sub.nextIndex;
        continue;
      }
    }

    pushText(input[i]);
    i += 1;
  }

  return nodes;
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  return <span className={className}>{parseMathNodes(text)}</span>;
};
