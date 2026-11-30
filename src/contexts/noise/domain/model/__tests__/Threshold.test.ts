import { describe, expect, it } from 'vitest';
import { LOUDEST_DB, QUIETEST_DB, SoundLevel } from '../SoundLevel';
import { REARM_MARGIN_DB, Threshold } from '../Threshold';

describe('Threshold', () => {
  it('rounds to a whole dB and stays on the dial', () => {
    expect(Threshold.of(84.6).db).toBe(85);
    expect(Threshold.of(-20).db).toBe(QUIETEST_DB);
    expect(Threshold.of(500).db).toBe(LOUDEST_DB);
  });

  it('turns a position on the dial into a limit and back', () => {
    expect(Threshold.atFraction(0.5).db).toBe(55);
    expect(Threshold.atFraction(1).db).toBe(LOUDEST_DB);
    expect(Threshold.of(55).fraction).toBe(0.5);
  });

  it('rearms only once the room is a full margin below the limit', () => {
    const limit = Threshold.of(85);

    expect(limit.isClearedBy(SoundLevel.of(85 - REARM_MARGIN_DB))).toBe(false);
    expect(limit.isClearedBy(SoundLevel.of(85 - REARM_MARGIN_DB - 1))).toBe(
      true,
    );
  });
});
