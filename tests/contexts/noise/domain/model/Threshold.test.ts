import { describe, expect, it } from 'vitest';
import {
  LOUDEST_DB,
  SoundLevel,
} from '@contexts/noise/domain/model/SoundLevel';
import {
  REARM_MARGIN_DB,
  Threshold,
} from '@contexts/noise/domain/model/Threshold';

describe('Threshold', () => {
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
