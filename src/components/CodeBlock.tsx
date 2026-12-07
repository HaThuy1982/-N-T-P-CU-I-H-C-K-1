import React from 'react';

interface CodeBlockProps {
  code: string;
}

const PYTHON_KEYWORDS = new Set([
  'if',
  'elif',
  'else',
  'for',
  'in',
  'while',
  'and',
  'or',
  'not',
  'break',
  'continue',
  'def',
  'return',
  'True',
  'False',
  'None',
]);

const PYTHON_BUILTINS = new Set([
  'print',
  'input',
  'int',
  'float',
  'str',
  'len',
  'range',
  'map',
  'max',
  'min',
  'sum',
  'type',
  'sorted',
]);

function highlightLine(line: string, lineIndex: number): React.ReactNode[] {
  const tokens: React.ReactNode[] = [];
  const regex = /(#.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_][A-Za-z0-9_]*)\b/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let tokenIdx = 0;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(line.slice(lastIndex, match.index));
    }

    const [full, comment, str, num, ident] = match;
    if (comment) {
      tokens.push(
        <span key={`${lineIndex}-${tokenIdx++}`} className="text-slate-400 italic">
          {full}
        </span>
      );
    } else if (str) {
      tokens.push(
        <span key={`${lineIndex}-${tokenIdx++}`} className="text-emerald-300">
          {full}
        </span>
      );
    } else if (num) {
      tokens.push(
        <span key={`${lineIndex}-${tokenIdx++}`} className="text-amber-300">
          {full}
        </span>
      );
    } else if (ident) {
      if (PYTHON_KEYWORDS.has(ident)) {
        tokens.push(
          <span key={`${lineIndex}-${tokenIdx++}`} className="font-semibold text-sky-300">
            {full}
          </span>
        );
      } else if (PYTHON_BUILTINS.has(ident)) {
        tokens.push(
          <span key={`${lineIndex}-${tokenIdx++}`} className="text-indigo-300">
            {full}
          </span>
        );
      } else {
        tokens.push(
          <span key={`${lineIndex}-${tokenIdx++}`} className="text-slate-100">
            {full}
          </span>
        );
      }
    }

    lastIndex = match.index + full.length;
  }

  if (lastIndex < line.length) {
    tokens.push(line.slice(lastIndex));
  }

  return tokens;
}

export function CodeBlock({ code }: CodeBlockProps) {
  const lines = code.split('\n');

  return (
    <div className="my-4 overflow-x-auto rounded-xl border border-slate-800 bg-[#0F172A] px-4 py-3.5 text-sm shadow-xs">
      <div className="mb-2 flex items-center justify-between border-b border-slate-800 pb-2 text-xs text-slate-400">
        <span className="font-mono">Python 3</span>
        <span>Đoạn chương trình</span>
      </div>
      <pre className="font-mono text-[13.5px] leading-6 text-slate-100">
        {lines.map((line, idx) => (
          <div key={idx} className="flex gap-4">
            <span className="w-5 shrink-0 select-none text-right text-xs leading-6 text-slate-500 tabular-nums">
              {idx + 1}
            </span>
            <code className="whitespace-pre">{highlightLine(line, idx)}</code>
          </div>
        ))}
      </pre>
    </div>
  );
}
