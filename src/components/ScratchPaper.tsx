import React, {useCallback, useEffect, useId, useRef, useState} from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Eraser,
  Grid3x3,
  PenLine,
  Trash2,
  Undo2,
} from 'lucide-react';
import {ReviewerQuestion} from '../types';
import {QuestionText} from './QuestionText';

export interface ScratchPoint {
  x: number;
  y: number;
}

export interface ScratchStroke {
  tool: 'pen' | 'eraser';
  width: number;
  points: ScratchPoint[];
}

interface ScratchPaperProps {
  question: ReviewerQuestion;
  strokes: ScratchStroke[];
  onChangeStrokes: (next: ScratchStroke[]) => void;
  onBackToQuestion: () => void;
}

const STROKE_WIDTHS: {label: string; value: number; dotClass: string}[] = [
  {label: 'Fine', value: 2, dotClass: 'h-1 w-1'},
  {label: 'Medium', value: 4, dotClass: 'h-2 w-2'},
  {label: 'Thick', value: 8, dotClass: 'h-3 w-3'},
];

function getThemeInkColor(): string {
  const styles = getComputedStyle(document.documentElement);
  return styles.getPropertyValue('--theme-navy').trim() || '#0F2544';
}

function drawStrokeOnContext(
  ctx: CanvasRenderingContext2D,
  stroke: ScratchStroke,
  cssWidth: number,
  cssHeight: number,
  inkColor: string,
) {
  if (stroke.points.length === 0) return;

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (stroke.tool === 'eraser') {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.strokeStyle = 'rgba(0, 0, 0, 1)';
    ctx.fillStyle = 'rgba(0, 0, 0, 1)';
    ctx.lineWidth = Math.max(14, stroke.width * 3.5);
  } else {
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = inkColor;
    ctx.fillStyle = inkColor;
    ctx.lineWidth = stroke.width;
  }

  const first = stroke.points[0];
  const fx = first.x * cssWidth;
  const fy = first.y * cssHeight;

  if (stroke.points.length === 1) {
    ctx.beginPath();
    ctx.arc(fx, fy, ctx.lineWidth / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  ctx.beginPath();
  ctx.moveTo(fx, fy);

  for (let i = 1; i < stroke.points.length; i += 1) {
    const prev = stroke.points[i - 1];
    const curr = stroke.points[i];
    const px = prev.x * cssWidth;
    const py = prev.y * cssHeight;
    const cx = curr.x * cssWidth;
    const cy = curr.y * cssHeight;
    const mx = (px + cx) / 2;
    const my = (py + cy) / 2;
    ctx.quadraticCurveTo(px, py, mx, my);
  }

  const last = stroke.points[stroke.points.length - 1];
  ctx.lineTo(last.x * cssWidth, last.y * cssHeight);
  ctx.stroke();
  ctx.restore();
}

export function ScratchPaper({
  question,
  strokes,
  onChangeStrokes,
  onBackToQuestion,
}: ScratchPaperProps) {
  const [tool, setTool] = useState<'pen' | 'eraser'>('pen');
  const [strokeWidth, setStrokeWidth] = useState<number>(4);
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [showPrompt, setShowPrompt] = useState<boolean>(true);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeStrokeRef = useRef<ScratchStroke | null>(null);
  const activePointerIdRef = useRef<number | null>(null);
  const inkColorRef = useRef<string>('#0F2544');
  const strokesRef = useRef<ScratchStroke[]>(strokes);
  strokesRef.current = strokes;

  const gridPatternId = useId().replace(/:/g, '');

  const redrawAll = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const cssWidth = Math.max(1, Math.floor(rect.width));
    const cssHeight = Math.max(1, Math.floor(rect.height));
    const dpr = window.devicePixelRatio || 1;

    if (
      canvas.width !== Math.round(cssWidth * dpr) ||
      canvas.height !== Math.round(cssHeight * dpr)
    ) {
      canvas.width = Math.round(cssWidth * dpr);
      canvas.height = Math.round(cssHeight * dpr);
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    inkColorRef.current = getThemeInkColor();

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssWidth, cssHeight);

    for (const s of strokesRef.current) {
      drawStrokeOnContext(ctx, s, cssWidth, cssHeight, inkColorRef.current);
    }
    if (activeStrokeRef.current) {
      drawStrokeOnContext(ctx, activeStrokeRef.current, cssWidth, cssHeight, inkColorRef.current);
    }
  }, []);

  useEffect(() => {
    redrawAll();
  }, [strokes, redrawAll]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const resizeObserver = new ResizeObserver(() => {
      redrawAll();
    });
    resizeObserver.observe(container);

    const themeObserver = new MutationObserver(() => {
      redrawAll();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'class'],
    });

    return () => {
      resizeObserver.disconnect();
      themeObserver.disconnect();
    };
  }, [redrawAll]);

  const getNormalizedPoint = (event: React.PointerEvent<HTMLCanvasElement>): ScratchPoint | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    return {x, y};
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    if (activePointerIdRef.current !== null) return;

    const point = getNormalizedPoint(event);
    if (!point) return;

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    activePointerIdRef.current = event.pointerId;

    const nextStroke: ScratchStroke = {
      tool,
      width: strokeWidth,
      points: [point],
    };
    activeStrokeRef.current = nextStroke;
    inkColorRef.current = getThemeInkColor();

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      const rect = canvas.getBoundingClientRect();
      drawStrokeOnContext(ctx, nextStroke, rect.width, rect.height, inkColorRef.current);
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (activePointerIdRef.current !== event.pointerId) return;
    const stroke = activeStrokeRef.current;
    if (!stroke) return;

    const point = getNormalizedPoint(event);
    if (!point) return;

    event.preventDefault();
    stroke.points.push(point);

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const len = stroke.points.length;
      const tailPoints = stroke.points.slice(Math.max(0, len - 3));
      drawStrokeOnContext(
        ctx,
        {tool: stroke.tool, width: stroke.width, points: tailPoints},
        rect.width,
        rect.height,
        inkColorRef.current,
      );
    }
  };

  const commitActiveStroke = (pointerId: number) => {
    if (activePointerIdRef.current !== pointerId) return;
    const finished = activeStrokeRef.current;
    activePointerIdRef.current = null;
    activeStrokeRef.current = null;

    if (finished && finished.points.length > 0) {
      onChangeStrokes([...strokesRef.current, finished]);
    }
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLCanvasElement>) => {
    commitActiveStroke(event.pointerId);
  };

  const handlePointerCancel = (event: React.PointerEvent<HTMLCanvasElement>) => {
    commitActiveStroke(event.pointerId);
  };

  const handleUndo = () => {
    if (strokes.length === 0) return;
    onChangeStrokes(strokes.slice(0, -1));
  };

  const handleClear = () => {
    if (strokes.length === 0) return;
    onChangeStrokes([]);
  };

  return (
    <section
      aria-label="Scratch paper workspace"
      className="rounded-xl border border-line bg-surface p-4 shadow-[0_1px_2px_rgba(20,42,67,0.03)] sm:p-6 lg:col-span-8"
    >
      {/* Header & Back Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-gold-text">Scratch Paper</p>
          <p className="mt-0.5 text-xs text-ink-muted">
            {question.subject}
            <span className="mx-1.5 text-line-strong" aria-hidden="true">
              ·
            </span>
            {question.topic}
          </p>
        </div>

        <button
          type="button"
          onClick={onBackToQuestion}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-line-strong bg-canvas px-3.5 py-2 text-xs font-semibold text-navy transition-colors hover:border-navy hover:bg-navy-soft whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Back to question
        </button>
      </div>

      {/* Collapsible Question Prompt Peek */}
      <div className="mt-4 rounded-md border border-line bg-canvas">
        <button
          type="button"
          onClick={() => setShowPrompt((prev) => !prev)}
          aria-expanded={showPrompt}
          className="flex min-h-[40px] w-full items-center justify-between gap-2 px-3.5 py-2 text-left text-xs font-semibold text-navy transition-colors hover:bg-surface-muted/70"
        >
          <span>Question reference</span>
          {showPrompt ? (
            <ChevronUp className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
          )}
        </button>
        {showPrompt && (
          <div className="max-h-40 overflow-y-auto border-t border-line px-3.5 py-3 text-sm leading-relaxed text-navy">
            <QuestionText text={question.question} compact />
          </div>
        )}
      </div>

      {/* Drawing Toolbar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {/* Pen / Eraser */}
          <div
            className="inline-flex rounded-md border border-line bg-canvas p-0.5"
            role="group"
            aria-label="Drawing tool"
          >
            <button
              type="button"
              onClick={() => setTool('pen')}
              aria-pressed={tool === 'pen'}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                tool === 'pen'
                  ? 'bg-action text-action-fg'
                  : 'text-ink-muted hover:text-navy'
              }`}
            >
              <PenLine className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Pen
            </button>
            <button
              type="button"
              onClick={() => setTool('eraser')}
              aria-pressed={tool === 'eraser'}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                tool === 'eraser'
                  ? 'bg-action text-action-fg'
                  : 'text-ink-muted hover:text-navy'
              }`}
            >
              <Eraser className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Eraser
            </button>
          </div>

          {/* Stroke Widths */}
          <div
            className="inline-flex items-center gap-1 rounded-md border border-line bg-canvas p-0.5"
            role="group"
            aria-label="Stroke width"
          >
            {STROKE_WIDTHS.map((option) => {
              const active = strokeWidth === option.value;
              return (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => setStrokeWidth(option.value)}
                  aria-pressed={active}
                  aria-label={`${option.label} stroke`}
                  title={`${option.label} stroke`}
                  className={`inline-flex h-[38px] w-[38px] items-center justify-center rounded transition-colors ${
                    active
                      ? 'bg-navy-soft ring-1 ring-navy/40'
                      : 'hover:bg-surface-muted'
                  }`}
                >
                  <span
                    className={`rounded-full bg-navy ${option.dotClass}`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid, Undo, Clear */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowGrid((prev) => !prev)}
            aria-pressed={showGrid}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              showGrid
                ? 'border-navy/40 bg-navy-soft text-navy'
                : 'border-line bg-surface text-ink-muted hover:border-line-strong hover:text-navy'
            }`}
          >
            <Grid3x3 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Grid
          </button>

          <button
            type="button"
            onClick={handleUndo}
            disabled={strokes.length === 0}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-line-strong hover:text-navy disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
          >
            <Undo2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Undo
          </button>

          <button
            type="button"
            onClick={handleClear}
            disabled={strokes.length === 0}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-fail-line hover:text-fail disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
          >
            <Trash2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Clear
          </button>
        </div>
      </div>

      {/* Drawable Surface */}
      <div
        ref={containerRef}
        className="relative mt-3 h-[420px] w-full overflow-hidden rounded-md border border-line-strong bg-surface sm:h-[480px] lg:h-[520px]"
      >
        {showGrid && (
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
          >
            <defs>
              <pattern
                id={gridPatternId}
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="var(--theme-line)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${gridPatternId})`} />
          </svg>
        )}

        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          aria-label="Drawable scratch paper canvas"
          className={`relative z-10 h-full w-full touch-none select-none ${
            tool === 'eraser' ? 'cursor-cell' : 'cursor-crosshair'
          }`}
        />

        {strokes.length === 0 && (
          <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center p-6 text-center">
            <p className="text-sm text-ink-muted/75">
              Draw here with your mouse, finger, or stylus to work out computations.
            </p>
          </div>
        )}
      </div>

      <p className="mt-3 text-xs text-ink-muted">
        Notes are saved for this question during your current session and clear when the session
        ends.
      </p>
    </section>
  );
}
