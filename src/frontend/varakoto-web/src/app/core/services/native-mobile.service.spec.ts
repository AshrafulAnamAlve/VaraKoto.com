import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { NativeMobileService } from './native-mobile.service';

describe('NativeMobileService', () => {
  let service: NativeMobileService;
  const originalGeoDescriptor = Object.getOwnPropertyDescriptor(navigator, 'geolocation');
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [NativeMobileService]
    });
    service = TestBed.inject(NativeMobileService);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    if (originalGeoDescriptor) {
      Object.defineProperty(navigator, 'geolocation', originalGeoDescriptor);
    } else {
      delete (navigator as any).geolocation;
    }
    globalThis.fetch = originalFetch;
  });

  it('should be created successfully', () => {
    expect(service).toBeTruthy();
  });

  it('should detect current platform environment', () => {
    expect(typeof service.isNative).toBe('boolean');
    expect(typeof service.platform).toBe('string');
  });

  it('should safely execute haptic triggers without crashing on web', async () => {
    await expect(service.hapticSelection()).resolves.toBeUndefined();
    await expect(service.hapticImpact('light')).resolves.toBeUndefined();
    await expect(service.hapticSuccess()).resolves.toBeUndefined();
  });

  it('should handle shareFare gracefully', async () => {
    const result = await service.shareFare({
      title: 'মিরপুর থেকে ফার্মগেট বাস ভাড়া',
      text: 'ভাড়া ৩৫ টাকা - VaraKoto.com'
    });
    expect(typeof result).toBe('boolean');
  });

  it('should safely execute status bar theme updates', async () => {
    await expect(service.updateStatusBarTheme(true)).resolves.toBeUndefined();
    await expect(service.updateStatusBarTheme(false)).resolves.toBeUndefined();
  });

  it('should fail immediately without retrying when browser geolocation permission is denied', async () => {
    const getCurrentPositionMock = vi.fn((_ok, err) => err({ code: 1, message: 'User denied' }));
    Object.defineProperty(navigator, 'geolocation', {
      configurable: true,
      value: { getCurrentPosition: getCurrentPositionMock }
    });

    await expect(service.getCurrentPosition()).rejects.toThrow('লোকেশন পারমিশন দেওয়া হয়নি');
    expect(getCurrentPositionMock).toHaveBeenCalledTimes(1);
  });

  it('should retry low-accuracy and fall back to Bangladesh IP location when browser geolocation is unavailable', async () => {
    const getCurrentPositionMock = vi.fn((_ok, err) => err({ code: 2, message: 'Position unavailable' }));
    Object.defineProperty(navigator, 'geolocation', {
      configurable: true,
      value: { getCurrentPosition: getCurrentPositionMock }
    });
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        latitude: 23.8103,
        longitude: 90.4125,
        country_code: 'BD',
        city: 'Dhaka'
      })
    } as any);

    const pos = await service.getCurrentPosition();

    expect(getCurrentPositionMock).toHaveBeenCalledTimes(2);
    expect(pos.latitude).toBe(23.8103);
    expect(pos.longitude).toBe(90.4125);
    expect(pos.isApproximate).toBe(true);
    expect(pos.approximateCity).toBe('Dhaka');
  });
});
