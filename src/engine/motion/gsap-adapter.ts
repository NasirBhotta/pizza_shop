'use client';

type GsapModule = typeof import('gsap')['default'];
type ScrollTriggerModule = typeof import('gsap/ScrollTrigger')['ScrollTrigger'];

export interface LoadedGsap {
  readonly gsap: GsapModule;
  readonly ScrollTrigger: ScrollTriggerModule;
}

let cachedPromise: Promise<LoadedGsap> | null = null;

/**
 * Lazy-loads GSAP + ScrollTrigger strictly on demand (Full desktop tier only).
 * Mobile, Save-Data, and Reduced-Motion visitors download 0 KB of GSAP.
 */
export async function loadGsapAdapter(): Promise<LoadedGsap> {
  if (!cachedPromise) {
    cachedPromise = Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([gsapMod, stMod]) => {
        const gsap = gsapMod.default;
        const { ScrollTrigger } = stMod;
        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.config({ ignoreMobileResize: true });
        return { gsap, ScrollTrigger };
      },
    );
  }
  return cachedPromise;
}

