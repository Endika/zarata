/** The centre of the dial, in the coordinates of its drawing. */
export const CX = 150;
export const CY = 150;

/**
 * A pointer's position on the dial, as a fraction.
 *
 * The arc is a couple of millimetres wide and a thumb is not, so the whole half-disc
 * answers: touch anywhere and the mark goes to that angle.
 */
export const fractionAtPointer = (x: number, y: number): number => {
  const dx = x - CX;
  const dy = y - CY;
  // Below the dial there is no angle to read: pi and minus pi meet exactly at the quiet
  // end, so a thumb one pixel low would jump to the loud end. Side decides it instead.
  if (dy >= 0) return dx < 0 ? 0 : 1;
  return Math.min(1, Math.max(0, (Math.atan2(dy, dx) + Math.PI) / Math.PI));
};
