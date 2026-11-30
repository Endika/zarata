/** The ends of the dial: nothing at all, and a rock concert. */
export const QUIETEST_DB = 0;
export const LOUDEST_DB = 110;

/**
 * How far the microphone's full scale sits from the room's, in dB.
 *
 * A browser reports level against digital full scale, not against 20 µPa, and the gap
 * between the two belongs to the microphone of each phone. This is the offset that makes a
 * typical handset read something recognisable, and it is the reason every number this app
 * shows is an approximation rather than a measurement.
 */
export const FULL_SCALE_DB = 94;

/** Where a level sits on the dial, 0 at the quiet end and 1 at the loud one. */
export const dialFraction = (db: number): number =>
  // Stryker disable next-line ArithmeticOperator: QUIETEST_DB is 0, so adding or subtracting it reads the same
  (db - QUIETEST_DB) / (LOUDEST_DB - QUIETEST_DB);

/** The level at a position on the dial, the inverse of `dialFraction`. */
export const dbAtDialFraction = (fraction: number): number =>
  // Stryker disable next-line ArithmeticOperator: QUIETEST_DB is 0, so adding or subtracting it reads the same
  QUIETEST_DB + fraction * (LOUDEST_DB - QUIETEST_DB);

/** A level, as the dial shows it: clamped to the scale, in approximate dB. */
export class SoundLevel {
  private constructor(readonly db: number) {}

  /** Root mean square of a frame of samples in [-1, 1], as Web Audio hands them over. */
  static fromSamples(samples: ArrayLike<number>): SoundLevel {
    if (samples.length === 0) return SoundLevel.silence();
    const sum = Array.from(samples, (sample) => sample * sample).reduce(
      (total, square) => total + square,
      0,
    );
    return SoundLevel.fromRms(Math.sqrt(sum / samples.length));
  }

  /** Total silence is minus infinity dB, which the dial clamps to its quiet end. */
  static fromRms(rms: number): SoundLevel {
    return SoundLevel.of(20 * Math.log10(rms) + FULL_SCALE_DB);
  }

  static of(db: number): SoundLevel {
    return new SoundLevel(Math.min(LOUDEST_DB, Math.max(QUIETEST_DB, db)));
  }

  static silence(): SoundLevel {
    return new SoundLevel(QUIETEST_DB);
  }

  get fraction(): number {
    return dialFraction(this.db);
  }

  louderOf(other: SoundLevel): SoundLevel {
    // Stryker disable next-line EqualityOperator: two equal levels are interchangeable
    return this.db >= other.db ? this : other;
  }
}
