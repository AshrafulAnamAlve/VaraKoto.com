import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { Geolocation, Position } from '@capacitor/geolocation';
import { Share, ShareOptions } from '@capacitor/share';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';

@Injectable({
  providedIn: 'root'
})
export class NativeMobileService {
  /**
   * Whether the app is running as a native mobile app (Capacitor Android or iOS).
   */
  readonly isNative = Capacitor.isNativePlatform();

  /**
   * The current platform name ('android' | 'ios' | 'web').
   */
  readonly platform = Capacitor.getPlatform();

  constructor() {
    this.initNativeFeatures();
  }

  private async initNativeFeatures(): Promise<void> {
    if (!this.isNative) return;

    try {
      // Hide native splash screen after Angular app bootstrap
      await SplashScreen.hide({ fadeOutDuration: 300 });
    } catch {
      // Ignored if splash screen is unavailable
    }
  }

  /**
   * Light haptic feedback for button taps and vehicle selectors.
   */
  async hapticSelection(): Promise<void> {
    try {
      if (this.isNative) {
        await Haptics.selectionChanged();
      } else if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate(10);
      }
    } catch {
      // Silently catch if unsupported
    }
  }

  /**
   * Impact haptic feedback (e.g. on fare calculation button click).
   */
  async hapticImpact(style: 'light' | 'medium' | 'heavy' = 'medium'): Promise<void> {
    try {
      if (this.isNative) {
        const capStyle =
          style === 'heavy'
            ? ImpactStyle.Heavy
            : style === 'light'
            ? ImpactStyle.Light
            : ImpactStyle.Medium;
        await Haptics.impact({ style: capStyle });
      } else if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate(style === 'heavy' ? 30 : style === 'light' ? 12 : 20);
      }
    } catch {
      // Silently catch if unsupported
    }
  }

  /**
   * Notification haptic feedback (success on fare result or fare submission).
   */
  async hapticSuccess(): Promise<void> {
    try {
      if (this.isNative) {
        await Haptics.notification({ type: NotificationType.Success });
      } else if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate([15, 30, 15]);
      }
    } catch {
      // Silently catch if unsupported
    }
  }

  /**
   * Native device GPS location detection with high accuracy, coarse/network fallback,
   * and fast error/IP-network recovery across Android & Web browsers.
   */
  async getCurrentPosition(): Promise<{
    latitude: number;
    longitude: number;
    isApproximate?: boolean;
    approximateCity?: string;
  }> {
    if (this.isNative) {
      let hasFinePermission = false;
      let hasCoarsePermission = false;

      try {
        const isGranted = (p: any) => p?.location === 'granted' || p?.coarseLocation === 'granted';
        try {
          let perm = await Geolocation.checkPermissions();
          if (!isGranted(perm)) {
            perm = await Geolocation.requestPermissions({ permissions: ['location', 'coarseLocation'] });
            if (!isGranted(perm)) {
              throw new Error('ফোনের সেটিংসে গিয়ে VaraKoto অ্যাপের লোকেশন পারমিশন অন করুন');
            }
          }
          hasFinePermission = perm?.location === 'granted';
          hasCoarsePermission = perm?.coarseLocation === 'granted';
        } catch (permErr: any) {
          // NOTE: On Android, Capacitor Geolocation.checkPermissions() rejects with
          // OS-PLUG-GLOC-0007 when GPS toggle is off; calling getCurrentPosition triggers
          // Google Play Services' native "Turn on device location" prompt automatically.
          const permMsg = `${permErr?.code || ''} ${permErr?.message || ''}`.toLowerCase();
          if (permMsg.includes('denied') || permMsg.includes('gloc-0003')) {
            throw permErr;
          }
        }

        // If Android 12+ granted ONLY approximate location, skip high-accuracy call so plugin
        // doesn't fail or re-prompt for missing ACCESS_FINE_LOCATION.
        if (hasCoarsePermission && !hasFinePermission) {
          const coarsePos: Position = await Geolocation.getCurrentPosition({
            enableHighAccuracy: false,
            timeout: 7000,
            maximumAge: 300000
          });
          return {
            latitude: coarsePos.coords.latitude,
            longitude: coarsePos.coords.longitude
          };
        }

        // 1. Try high accuracy (short timeout so indoors falls back quickly to network/Wi-Fi)
        try {
          const pos: Position = await Geolocation.getCurrentPosition({
            enableHighAccuracy: true,
            timeout: 4500,
            maximumAge: 180000
          });

          return {
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude
          };
        } catch (highAccErr: any) {
          const highMsg = `${highAccErr?.code || ''} ${highAccErr?.message || ''}`.toLowerCase();
          if (this.isNativeLocationDisabledError(highMsg)) {
            throw new Error('ফোনের জিপিএস / লোকেশন সার্ভিসটি অন করুন');
          }
          if (this.isNativePermissionDeniedError(highMsg)) {
            throw new Error('লোকেশন পারমিশন দেওয়া হয়নি। ফোনের সেটিংসে গিয়ে পারমিশন অন করুন অথবা ম্যাপে পিন করুন।');
          }

          // 2. Fallback to network/Wi-Fi/cell triangulation (fast indoors)
          const fallbackPos: Position = await Geolocation.getCurrentPosition({
            enableHighAccuracy: false,
            timeout: 7000,
            maximumAge: 600000
          });

          return {
            latitude: fallbackPos.coords.latitude,
            longitude: fallbackPos.coords.longitude
          };
        }
      } catch (err: any) {
        const msg = `${err?.code || ''} ${err?.message || ''}`.toLowerCase();
        if (this.isNativeLocationDisabledError(msg)) {
          throw new Error('ফোনের জিপিএস / লোকেশন সার্ভিসটি অন করুন');
        }
        if (this.isNativePermissionDeniedError(msg)) {
          throw new Error('লোকেশন পারমিশন দেওয়া হয়নি। ফোনের সেটিংসে গিয়ে পারমিশন অন করুন অথবা ম্যাপে পিন করুন।');
        }

        // Unexpected plugin failure fallback -> try WebView geolocation or approximate IP
        try {
          return await this.getBrowserPosition();
        } catch {
          throw new Error(err?.message || 'জিপিএস অবস্থান পাওয়া যায়নি। অনুগ্রহ করে ম্যাপ থেকে পিন করুন।');
        }
      }
    }

    // Web browser flow
    return this.getBrowserPosition();
  }

  private isNativeLocationDisabledError(msg: string): boolean {
    return (
      msg.includes('disabled') ||
      msg.includes('not enabled') ||
      msg.includes('turned off') ||
      msg.includes('settings error') ||
      msg.includes('enable location') ||
      msg.includes('gloc-0007') ||
      msg.includes('gloc-0009') ||
      msg.includes('gloc-0016') ||
      msg.includes('gloc-0017')
    );
  }

  private isNativePermissionDeniedError(msg: string): boolean {
    return (
      msg.includes('denied') ||
      msg.includes('permission') ||
      msg.includes('পারমিশন') ||
      msg.includes('gloc-0003')
    );
  }

  private async getBrowserPosition(): Promise<{
    latitude: number;
    longitude: number;
    isApproximate?: boolean;
    approximateCity?: string;
  }> {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      throw new Error('এই ডিভাইসে লোকেশন ফিচার সমর্থিত নয়');
    }

    if (typeof window !== 'undefined' && window.isSecureContext === false) {
      throw new Error('নিরাপদ সংযোগ (HTTPS) ছাড়া ব্রাউজারে লোকেশন কাজ করে না। ম্যাপ থেকে স্থান পিন করুন।');
    }

    // Fail fast if browser explicitly blocked location permission for this origin
    try {
      if (navigator.permissions && typeof navigator.permissions.query === 'function') {
        const permStatus = await navigator.permissions.query({ name: 'geolocation' as PermissionName });
        if (permStatus.state === 'denied') {
          throw new Error('ব্রাউজারে লোকেশন পারমিশন ব্লক করা আছে। অ্যাড্রেস বারের লোকেশন আইকন থেকে অনুমতি দিন অথবা ম্যাপে পিন করুন।');
        }
      }
    } catch (permErr: any) {
      if (permErr?.message?.includes('পারমিশন')) {
        throw permErr;
      }
      // Ignore Permissions API unsupported errors (e.g., older Safari / Firefox)
    }

    try {
      const pos = await this.requestBrowserCoords(true, 5000, 120000);
      return {
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude
      };
    } catch (err: any) {
      // Explicit permission denial -> do NOT retry or spoof
      if (err?.code === 1) {
        throw new Error('ব্রাউজার বা ডিভাইসে লোকেশন পারমিশন দেওয়া হয়নি। অনুমতি দিন অথবা ম্যাপে পিন করুন।');
      }

      // Retry quickly with low accuracy (Wi-Fi / OS location provider)
      try {
        const fallbackPos = await this.requestBrowserCoords(false, 5500, 600000);
        return {
          latitude: fallbackPos.coords.latitude,
          longitude: fallbackPos.coords.longitude
        };
      } catch (err2: any) {
        if (err2?.code === 1) {
          throw new Error('ব্রাউজার বা ডিভাইসে লোকেশন পারমিশন দেওয়া হয়নি। অনুমতি দিন অথবা ম্যাপে পিন করুন।');
        }

        // On desktop / OS location unavailable (code 2 or 3), try approximate IP geolocation in BD
        const ipFallback = await this.getApproximateIpPositionInBangladesh();
        if (ipFallback) {
          return ipFallback;
        }

        const effectiveCode = err2?.code ?? err?.code;
        if (effectiveCode === 2) {
          throw new Error('ফোনের জিপিএস / লোকেশন সার্ভিসটি অন করুন অথবা ম্যাপ থেকে পিন করুন।');
        }
        throw new Error('লোকেশন অবস্থান পেতে সময় বেশি লাগছে। ম্যাপ থেকে পিন করুন।');
      }
    }
  }

  private requestBrowserCoords(
    enableHighAccuracy: boolean,
    timeout: number,
    maximumAge: number
  ): Promise<GeolocationPosition> {
    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy,
        timeout,
        maximumAge
      });
    });
  }

  private async getApproximateIpPositionInBangladesh(): Promise<{
    latitude: number;
    longitude: number;
    isApproximate: boolean;
    approximateCity?: string;
  } | null> {
    if (typeof fetch !== 'function') return null;

    const endpoints = [
      'https://get.geojs.io/v1/ip/geo.json',
      'https://ipwho.is/'
    ];

    for (const url of endpoints) {
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), 3000) : null;
      try {
        const resp = await fetch(url, {
          signal: controller?.signal,
          headers: { Accept: 'application/json' }
        });
        if (!resp.ok) continue;
        const data: any = await resp.json();
        const lat = Number(data?.latitude);
        const lng = Number(data?.longitude);
        const countryCode = String(data?.country_code || data?.countryCode || '').toUpperCase();
        const withinBd = lat >= 20.0 && lat <= 27.0 && lng >= 88.0 && lng <= 93.0;
        if (Number.isFinite(lat) && Number.isFinite(lng) && withinBd && (!countryCode || countryCode === 'BD')) {
          return {
            latitude: lat,
            longitude: lng,
            isApproximate: true,
            approximateCity: typeof data?.city === 'string' && data.city.trim() ? data.city.trim() : undefined
          };
        }
      } catch {
        // Try next provider silently
      } finally {
        if (timer) clearTimeout(timer);
      }
    }

    return null;
  }

  /**
   * Native Share sheet (share fare results via WhatsApp, Facebook, SMS, etc.).
   */
  async shareFare(options: { title: string; text: string; url?: string }): Promise<boolean> {
    try {
      if (this.isNative) {
        const canShare = await Share.canShare();
        if (canShare.value) {
          await Share.share({
            title: options.title,
            text: options.text,
            url: options.url || 'https://varakoto.com',
            dialogTitle: options.title
          });
          return true;
        }
      }

      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({
          title: options.title,
          text: options.text,
          url: options.url || window.location.href
        });
        return true;
      }
    } catch {
      // User cancelled share or unsupported
    }
    return false;
  }

  /**
   * Configure native Android/iOS status bar for Dark/Light mode theme.
   */
  async updateStatusBarTheme(isDark: boolean): Promise<void> {
    if (!this.isNative) return;

    try {
      await StatusBar.setStyle({ style: isDark ? Style.Dark : Style.Light });
      await StatusBar.setBackgroundColor({ color: isDark ? '#071F1B' : '#FFF6E5' });
    } catch {
      // Ignored if unsupported on platform
    }
  }
}
