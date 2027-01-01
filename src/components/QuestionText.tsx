import React from 'react';

interface QuestionTextProps {
  text: string;
  compact?: boolean;
}

interface ParsedTable {
  headers: string[];
  rows: string[][];
}

interface PieSlice {
  label: string;
  value: number;
}

interface ParsedPieChart {
  title: string;
  slices: PieSlice[];
}

type Block =
  | {type: 'text'; content: string}
  | {type: 'table'; table: ParsedTable}
  | {type: 'pie'; chart: ParsedPieChart};

const PIE_COLORS = [
  '#1D4E89', // Civic Blue
  '#C9972C', // Civic Gold
  '#2E7D5B', // Civic Emerald
  '#C2593A', // Terracotta
  '#5A6D84', // Slate Blue
  '#7B5EA7', // Muted Violet
];

function isSeparatorLine(line: string): boolean {
  return /^\|?[\s:-]+(\|[\s:-]+)+\|?$/.test(line.trim());
}

function splitRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function isNumericCell(value: string): boolean {
  return /^[₱$€£]?[-+]?\d[\d,.]*%?$/.test(value.trim());
}

function parseTableBlock(lines: string[]): ParsedTable | null {
  if (lines.length < 3 || !isSeparatorLine(lines[1])) {
    return null;
  }
  const headers = splitRow(lines[0]);
  const rows = lines.slice(2).map(splitRow);
  if (headers.length < 2 || rows.some((row) => row.length !== headers.length)) {
    return null;
  }
  return {headers, rows};
}

function parsePieChartBlock(headerLine: string, bodyLines: string[]): ParsedPieChart | null {
  const titleMatch = headerLine.match(/^\[PIE_CHART:\s*(.+?)\]$/);
  const title = titleMatch ? titleMatch[1].trim() : 'Distribution Chart';
  const slices: PieSlice[] = [];
  for (const raw of bodyLines) {
    const match = raw.trim().match(/^[-*]\s*(.+?):\s*([\d.]+)%$/);
    if (match) {
      const value = Number.parseFloat(match[2]);
      if (Number.isFinite(value) && value > 0) {
        slices.push({label: match[1].trim(), value});
      }
    }
  }
  if (slices.length < 2) {
    return null;
  }
  return {title, slices};
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeSlicePath(cx: number, cy: number, r: number, startAngle: number, endAngle: number): string {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)} Z`;
}

const PieChartFigure: React.FC<{chart: ParsedPieChart; compact: boolean}> = ({chart, compact}) => {
  const total = chart.slices.reduce((sum, s) => sum + s.value, 0) || 100;
  const cx = 100;
  const cy = 100;
  const radius = 84;

  let currentAngle = 0;
  const arcs = chart.slices.map((slice, idx) => {
    const sweep = (slice.value / total) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + sweep;
    const midAngle = startAngle + sweep / 2;
    currentAngle = endAngle;
    const labelPos = polarToCartesian(cx, cy, radius * 0.64, midAngle);
    return {
      ...slice,
      color: PIE_COLORS[idx % PIE_COLORS.length],
      path: describeSlicePath(cx, cy, radius, startAngle, endAngle),
      showInsideLabel: slice.value >= 9,
      labelPos,
    };
  });

  return (
    <figure className="rounded-lg border border-line bg-canvas p-4 sm:p-5">
      <figcaption className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-secondary">
        {chart.title}
      </figcaption>
      <div
        className={`flex flex-col items-center gap-5 ${
          compact ? 'sm:flex-row sm:items-center' : 'sm:flex-row sm:items-center sm:gap-8'
        }`}
      >
        <svg
          viewBox="0 0 200 200"
          className={`${compact ? 'h-40 w-40' : 'h-48 w-48 sm:h-52 sm:w-52'} shrink-0`}
          role="img"
          aria-label={chart.title}
        >
          {arcs.map((arc) => (
            <g key={arc.label}>
              <path
                d={arc.path}
                fill={arc.color}
                stroke="var(--theme-canvas)"
                strokeWidth="1.75"
              />
              {arc.showInsideLabel && (
                <text
                  x={arc.labelPos.x}
                  y={arc.labelPos.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontWeight="600"
                  className="tabular-nums"
                >
                  {arc.value.toFixed(arc.value % 1 === 0 ? 0 : 1)}%
                </text>
              )}
            </g>
          ))}
        </svg>

        <ul className="w-full min-w-0 flex-1 space-y-2 text-xs sm:text-sm">
          {arcs.map((arc) => (
            <li
              key={`legend-${arc.label}`}
              className="flex items-center justify-between gap-3 border-b border-line pb-1.5 last:border-b-0 last:pb-0"
            >
              <span className="flex min-w-0 items-center gap-2.5 text-ink">
                <span
                  className="h-3 w-3 shrink-0 rounded-sm"
                  style={{backgroundColor: arc.color}}
                  aria-hidden="true"
                />
                <span className="truncate">{arc.label}</span>
              </span>
              <span className="shrink-0 font-mono font-semibold text-navy tabular-nums">
                {arc.value.toFixed(1)}%
              </span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
};

function parseParagraphOrganization(
  text: string,
): {prompt: string; sentences: string[]} | null {
  if (!/\(1\)\s/.test(text) || !/\(2\)\s/.test(text)) {
    return null;
  }
  const firstMarkerIdx = text.search(/\(1\)\s/);
  if (firstMarkerIdx < 0) return null;

  const prompt = text.slice(0, firstMarkerIdx).trim();
  const rest = text.slice(firstMarkerIdx).trim();
  const sentences = rest
    .split(/\s+(?=\(\d+\)\s)/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);

  if (sentences.length < 2) {
    return null;
  }
  return {prompt, sentences};
}

function parseMultiStepExplanation(text: string): {intro: string; steps: string[]} | null {
  const firstStepIdx = text.search(/\bStep\s+1\s*:/i);
  if (firstStepIdx === -1) return null;

  const intro = text.slice(0, firstStepIdx).trim();
  const rest = text.slice(firstStepIdx).trim();
  const steps = rest
    .split(/\s+(?=Step\s+\d+\s*:)/i)
    .map((step) => step.trim())
    .filter(Boolean);

  if (steps.length < 2) {
    return null;
  }
  return {intro, steps};
}

interface ExplanationTextProps {
  text: string;
  className?: string;
}

const FRACTION_PATTERN = /(-?)(\d+)?\\frac\{([^{}]+)\}\{([^{}]+)\}/g;

/**
 * Converts embedded fraction markup (e.g., `1\frac{3}{20}`, `-\frac{5}{13}`)
 * into concise plain-text fractions (`1 3/20`, `-5/13`) for compact previews.
 */
export function stripFractionMarkup(text: string): string {
  if (!text.includes('\\frac')) return text;
  return text.replace(FRACTION_PATTERN, (_match, sign, whole, num, den) => {
    const prefix = sign ? '-' : '';
    if (whole) {
      return `${prefix}${whole} ${num}/${den}`;
    }
    return `${prefix}${num}/${den}`;
  });
}

/**
 * Renders inline textbook-style stacked fractions (numerator over vinculum
 * over denominator) with zero external font/CSS dependencies so fractions
 * inherit theme colors cleanly across all themes and relative deployments.
 */
export const MathText: React.FC<{text: string}> = ({text}) => {
  if (!text.includes('\\frac')) {
    return <>{text}</>;
  }

  const nodes: React.ReactNode[] = [];
  const regex = new RegExp(FRACTION_PATTERN.source, 'g');
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const [, sign, whole, num, den] = match;
    const isNegative = sign === '-';
    const spoken = [
      isNegative ? 'negative ' : '',
      whole ? `${whole} and ` : '',
      `${num} over ${den}`,
    ].join('');

    nodes.push(
      <span
        key={`frac-${keyIdx}`}
        aria-label={spoken}
        className="mx-[0.06em] inline-flex items-center gap-[0.12em] align-middle font-mono tabular-nums leading-none"
      >
        {isNegative && <span aria-hidden="true">−</span>}
        {whole && <span aria-hidden="true">{whole}</span>}
        <span
          aria-hidden="true"
          className="inline-flex flex-col items-center justify-center text-[0.78em] leading-[1.08]"
        >
          <span className="border-b border-current px-[0.14em] pb-[0.08em]">{num}</span>
          <span className="px-[0.14em] pt-[0.08em]">{den}</span>
        </span>
      </span>,
    );

    keyIdx += 1;
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return <>{nodes}</>;
};

export const ExplanationText: React.FC<ExplanationTextProps> = ({text, className = ''}) => {
  const parsed = parseMultiStepExplanation(text);
  if (!parsed) {
    return (
      <p className={`text-sm leading-relaxed text-ink ${className}`}>
        <span className="font-semibold text-navy">Explanation: </span>
        <MathText text={text} />
      </p>
    );
  }

  return (
    <div className={`text-sm leading-relaxed text-ink ${className}`}>
      <p className="font-semibold text-navy">Explanation:</p>
      {parsed.intro && (
        <p className="mt-1">
          <MathText text={parsed.intro} />
        </p>
      )}
      <div className="mt-1.5 space-y-1.5">
        {parsed.steps.map((step, idx) => (
          <p key={`explanation-step-${idx}`}>
            <MathText text={step} />
          </p>
        ))}
      </div>
    </div>
  );
};

/**
 * Renders plain question text directly, breaks Paragraph Organization prompts
 * onto separate lines per numbered sentence, renders stacked fractions via
 * MathText, and converts embedded pipe tables or [PIE_CHART: ...] blocks into
 * clean, responsive visual elements.
 */
export const QuestionText: React.FC<QuestionTextProps> = ({text, compact = false}) => {
  if (!text.includes('\n|') && !text.startsWith('|') && !text.includes('[PIE_CHART:')) {
    const paragraphOrg = parseParagraphOrganization(text);
    if (paragraphOrg) {
      return (
        <div className={compact ? 'space-y-2' : 'space-y-3'}>
          {paragraphOrg.prompt && (
            <p>
              <MathText text={paragraphOrg.prompt} />
            </p>
          )}
          <div className={compact ? 'space-y-1' : 'space-y-1.5'}>
            {paragraphOrg.sentences.map((sentence, idx) => (
              <p key={`po-sentence-${idx}`} className="leading-snug">
                <MathText text={sentence} />
              </p>
            ))}
          </div>
        </div>
      );
    }
    return <MathText text={text} />;
  }

  const lines = text.split('\n');
  const blocks: Block[] = [];

  let i = 0;
  let textBuffer: string[] = [];

  const flushText = () => {
    const joined = textBuffer.join('\n').trim();
    if (joined) {
      blocks.push({type: 'text', content: joined});
    }
    textBuffer = [];
  };

  while (i < lines.length) {
    const trimmed = lines[i].trim();
    if (trimmed.startsWith('[PIE_CHART:')) {
      const headerLine = trimmed;
      const bodyLines: string[] = [];
      let j = i + 1;
      while (j < lines.length && lines[j].trim() !== '[/PIE_CHART]') {
        bodyLines.push(lines[j]);
        j += 1;
      }
      const parsedChart =
        j < lines.length ? parsePieChartBlock(headerLine, bodyLines) : null;
      if (parsedChart) {
        flushText();
        blocks.push({type: 'pie', chart: parsedChart});
        i = j + 1;
        continue;
      }
    }

    if (trimmed.startsWith('|')) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i]);
        i += 1;
      }
      const parsed = parseTableBlock(tableLines);
      if (parsed) {
        flushText();
        blocks.push({type: 'table', table: parsed});
      } else {
        textBuffer.push(...tableLines);
      }
      continue;
    }

    textBuffer.push(lines[i]);
    i += 1;
  }
  flushText();

  return (
    <div className={compact ? 'space-y-2.5' : 'space-y-4'}>
      {blocks.map((block, blockIdx) => {
        if (block.type === 'text') {
          return (
            <p
              key={`txt-${blockIdx}`}
              className={
                compact
                  ? blockIdx === blocks.length - 1
                    ? 'font-semibold leading-relaxed text-navy'
                    : 'text-sm font-normal leading-relaxed text-ink-secondary sm:text-[15px]'
                  : 'text-sm font-medium leading-snug text-ink sm:text-[15px]'
              }
            >
              <MathText text={block.content} />
            </p>
          );
        }

        if (block.type === 'pie') {
          return <PieChartFigure key={`pie-${blockIdx}`} chart={block.chart} compact={compact} />;
        }

        const {headers, rows} = block.table;
        return (
          <div
            key={`tbl-${blockIdx}`}
            className="overflow-x-auto rounded-lg border border-line bg-canvas"
          >
            <table className="w-full min-w-[420px] border-collapse text-left text-xs tabular-nums sm:text-sm">
              <thead>
                <tr className="border-b border-line bg-surface-muted">
                  {headers.map((header, colIdx) => (
                    <th
                      key={header + colIdx}
                      className={`px-3 py-2 font-semibold text-navy ${
                        colIdx === 0 ? 'text-left' : 'text-right'
                      }`}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, rowIdx) => {
                  const isTotalRow = row[0].toLowerCase() === 'total';
                  return (
                    <tr
                      key={`row-${rowIdx}`}
                      className={
                        isTotalRow
                          ? 'border-t border-line-strong bg-surface-muted font-semibold text-navy'
                          : 'border-t border-line bg-surface text-ink'
                      }
                    >
                      {row.map((cell, colIdx) => {
                        const isTotalCol =
                          colIdx === headers.length - 1 &&
                          headers[colIdx].toLowerCase() === 'total';
                        const alignRight = colIdx > 0 && isNumericCell(cell);
                        return (
                          <td
                            key={`cell-${rowIdx}-${colIdx}`}
                            className={`px-3 py-2 ${
                              alignRight || colIdx > 0 ? 'text-right' : 'text-left'
                            } ${isTotalCol ? 'font-semibold text-navy' : ''} ${
                              colIdx === 0 ? 'font-medium text-navy' : ''
                            }`}
                          >
                            {cell}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
};
