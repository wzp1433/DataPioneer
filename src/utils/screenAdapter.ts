const DESIGN_WIDTH = 1920;
const DESIGN_HEIGHT = 1080;

export function calcScale(
  containerWidth: number,
  containerHeight: number,
  designWidth = DESIGN_WIDTH,
  designHeight = DESIGN_HEIGHT
): { scale: number; left: number; top: number } {
  const scaleX = containerWidth / designWidth;
  const scaleY = containerHeight / designHeight;
  const scale = Math.min(scaleX, scaleY);
  const left = (containerWidth - designWidth * scale) / 2;
  const top = (containerHeight - designHeight * scale) / 2;
  return { scale, left, top };
}

export function pxToVw(px: number, designWidth = DESIGN_WIDTH): string {
  return `${(px / designWidth) * 100}vw`;
}

export function pxToVh(px: number, designHeight = DESIGN_HEIGHT): string {
  return `${(px / designHeight) * 100}vh`;
}
