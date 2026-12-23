import type { ScratchCategory, ScratchShape } from '../data/sections';

const NOTCH = 'c2 0 3 1 4 2l4 4c1 1 2 2 4 2h12c2 0 3-1 4-2l4-4c1-1 2-2 4-2';
const BACK = 'c-2 0-3 1-4 2l-4 4c-1 1-2 2-4 2H24c-2 0-3-1-4-2l-4-4c-1-1-2-2-4-2';

const topPath = (w: number) => `M0 4a4 4 0 0 1 4-4h8${NOTCH}H${w - 4}a4 4 0 0 1 4 4`;
const botPath = (h: number, tab = true) => `V${h - 4}a4 4 0 0 1-4 4H48${tab ? BACK : ''}H4a4 4 0 0 1-4-4Z`;

const SHAPES: Record<ScratchShape, (w: number) => [string, number, number]> = {
  stack: (w) => [topPath(w) + botPath(44), 52, 28],
  cap: (w) => [topPath(w) + botPath(44, false), 44, 28],
  hat: (w) => [`M0 16C25-6 75-6 100 16H${w - 4}a4 4 0 0 1 4 4` + botPath(60), 68, 42],
  c: (w) => [
    topPath(w) + `V40a4 4 0 0 1-4 4H64${BACK.replace('H24', 'H40')}h-8a4 4 0 0 0-4 4V76a4 4 0 0 0 4 4H${w - 4}a4 4 0 0 1 4 4` + botPath(104),
    112,
    28,
  ],
  reporter: (w) => [`M20 0H${w - 20}a20 20 0 0 1 0 40H20a20 20 0 0 1 0-40Z`, 40, 25],
  boolean: (w) => [`M20 0H${w - 20}L${w} 20L${w - 20} 40H20L0 20Z`, 40, 25],
};

let measureCtx: CanvasRenderingContext2D | null = null;

function getMeasureCtx(): CanvasRenderingContext2D | null {
  if (typeof document === 'undefined') return null;
  if (!measureCtx) {
    measureCtx = document.createElement('canvas').getContext('2d');
  }
  return measureCtx;
}

export interface ScratchBlockGeometry {
  width: number;
  height: number;
  viewBox: string;
  path: string;
  textX: number;
  textY: number;
  fill: string;
  label: string;
}

export function getScratchBlockGeometry(
  shape: ScratchShape,
  category: ScratchCategory,
  text: string,
): ScratchBlockGeometry {
  const ctx = getMeasureCtx();
  let measuredWidth = text.length * 9.8;
  if (ctx) {
    ctx.font = '800 16px Nunito, ui-rounded, system-ui, sans-serif';
    measuredWidth = ctx.measureText(text).width;
  }
  const width = Math.max(130, Math.ceil(measuredWidth) + 52);
  const [path, h, textY] = SHAPES[shape](width);
  const textX = shape === 'reporter' || shape === 'boolean' ? 24 : 14;
  return {
    width,
    height: h + 7,
    viewBox: `0 0 ${width} ${h + 7}`,
    path,
    textX,
    textY,
    fill: `var(--${category})`,
    label: text,
  };
}
