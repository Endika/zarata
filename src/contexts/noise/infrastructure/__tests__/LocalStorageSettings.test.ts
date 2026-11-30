import { afterEach, describe, expect, it, vi } from 'vitest';
import { LocalStorageSettings } from '../LocalStorageSettings';

// The key is a contract with every limit already saved on someone's phone.
const KEY = 'zarata.threshold-db';

describe('the saved limit', () => {
  afterEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('reads back a limit saved by an earlier version', () => {
    localStorage.setItem(KEY, '72');

    expect(new LocalStorageSettings().readThresholdDb()).toBe(72);
  });

  it('saves a limit under the same key', () => {
    new LocalStorageSettings().writeThresholdDb(64);

    expect(localStorage.getItem(KEY)).toBe('64');
  });

  it.each([
    ['nothing saved', null],
    ['something unreadable', 'loud'],
  ])('has no limit with %s', (_, stored) => {
    if (stored !== null) localStorage.setItem(KEY, stored);

    expect(new LocalStorageSettings().readThresholdDb()).toBeNull();
  });

  it('carries on without storage, as in private browsing', () => {
    vi.spyOn(localStorage, 'getItem').mockImplementation(() => {
      throw new DOMException('', 'SecurityError');
    });
    vi.spyOn(localStorage, 'setItem').mockImplementation(() => {
      throw new DOMException('', 'QuotaExceededError');
    });
    const settings = new LocalStorageSettings();

    expect(() => settings.writeThresholdDb(64)).not.toThrow();
    expect(settings.readThresholdDb()).toBeNull();
  });
});
