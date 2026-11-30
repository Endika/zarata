import {
  LOUDEST_DB,
  QUIETEST_DB,
} from '@contexts/noise/domain/model/SoundLevel';
import { CX, CY, fractionAtPointer } from './dial';

const R = 118;
const ARC_LENGTH = Math.PI * R;

/** Where a fraction of the dial sits, in the coordinates of the drawing. */
const pointAt = (fraction: number): { x: number; y: number } => {
  const angle = Math.PI + fraction * Math.PI;
  return { x: CX + R * Math.cos(angle), y: CY + R * Math.sin(angle) };
};

export const gaugeMarkup = (): string => {
  const start = pointAt(0);
  const end = pointAt(1);
  const arc = `M ${start.x} ${start.y} A ${R} ${R} 0 0 1 ${end.x} ${end.y}`;
  return `
    <svg class="gauge" viewBox="0 0 300 172" role="img" aria-label="Sound level">
      <path class="gauge-track" d="${arc}" />
      <path class="gauge-fill" d="${arc}" stroke-dasharray="${ARC_LENGTH}"
            stroke-dashoffset="${ARC_LENGTH}" />
      <line class="gauge-limit" x1="0" y1="0" x2="0" y2="0" />
      <text class="gauge-reading" x="${CX}" y="${CY - 34}">–</text>
      <text class="gauge-unit" x="${CX}" y="${CY - 6}">dB approx.</text>
      <text class="gauge-min" x="14" y="168">${QUIETEST_DB}</text>
      <text class="gauge-max" x="286" y="168">${LOUDEST_DB}</text>
    </svg>`;
};

export interface GaugeElements {
  readonly svg: SVGSVGElement;
  readonly fill: SVGPathElement;
  readonly limit: SVGLineElement;
  readonly reading: SVGTextElement;
}

export const gaugeElements = (root: ParentNode): GaugeElements => ({
  svg: root.querySelector('.gauge') as SVGSVGElement,
  fill: root.querySelector('.gauge-fill') as SVGPathElement,
  limit: root.querySelector('.gauge-limit') as SVGLineElement,
  reading: root.querySelector('.gauge-reading') as SVGTextElement,
});

export const drawLevel = (elements: GaugeElements, fraction: number): void => {
  elements.fill.setAttribute(
    'stroke-dashoffset',
    String(ARC_LENGTH * (1 - fraction)),
  );
};

export const drawLimit = (elements: GaugeElements, fraction: number): void => {
  const angle = Math.PI + fraction * Math.PI;
  const inner = {
    x: CX + (R - 17) * Math.cos(angle),
    y: CY + (R - 17) * Math.sin(angle),
  };
  const outer = {
    x: CX + (R + 17) * Math.cos(angle),
    y: CY + (R + 17) * Math.sin(angle),
  };
  elements.limit.setAttribute('x1', String(inner.x));
  elements.limit.setAttribute('y1', String(inner.y));
  elements.limit.setAttribute('x2', String(outer.x));
  elements.limit.setAttribute('y2', String(outer.y));
};

/** Turns a pointer event into a position on the dial, in the drawing's own coordinates. */
export const pointerFraction = (
  svg: SVGSVGElement,
  event: PointerEvent,
): number => {
  const box = svg.getBoundingClientRect();
  const scale = 300 / box.width;
  return fractionAtPointer(
    (event.clientX - box.left) * scale,
    (event.clientY - box.top) * scale,
  );
};
