import type { SoundLevel } from './SoundLevel';
import {
  LOUDEST_DB,
  QUIETEST_DB,
  dbAtDialFraction,
  dialFraction,
} from './SoundLevel';

/** How far the noise must fall below the limit before the alarm will fire again. */
export const REARM_MARGIN_DB = 3;

/** The line you drag onto the dial. */
export class Threshold {
  private constructor(readonly db: number) {}

  static of(db: number): Threshold {
    return new Threshold(
      Math.round(Math.min(LOUDEST_DB, Math.max(QUIETEST_DB, db))),
    );
  }

  /** From a position on the dial, 0 at the quiet end and 1 at the loud one. */
  static atFraction(fraction: number): Threshold {
    return Threshold.of(dbAtDialFraction(fraction));
  }

  get fraction(): number {
    return dialFraction(this.db);
  }

  isCrossedBy(level: SoundLevel): boolean {
    return level.db >= this.db;
  }

  /** Quiet enough that the alarm is worth arming again. */
  isClearedBy(level: SoundLevel): boolean {
    return level.db < this.db - REARM_MARGIN_DB;
  }
}
