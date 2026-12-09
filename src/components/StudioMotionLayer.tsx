import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

// Minimal desktop-only cinema cursor aura (Aha! Concepts / studio interaction feel).
// Automatically disabled on touch devices and prefers-reduced-motion.
export function StudioMotionLayer() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion()) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const xRing = gsap.quickTo(ring, 'x', { duration: 0.32, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.32, ease: 'power3.out' });
    const xDot = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power2.out' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power2.out' });

    let visible = false;

    const onMove = (e: PointerEvent) => {
      if (!visible) {
        visible = true;
        gsap.to([ring, dot], { opacity: 1, duration: 0.25 });
      }
      xRing(e.clientX);
      yRing(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('button, a, [role="tab"], [role="button"], input, select')
      );

      gsap.to(ring, {
        scale: interactive ? 1.65 : 1,
        borderColor: interactive ? 'rgba(253, 230, 138, 0.85)' : 'rgba(110, 231, 183, 0.55)',
        backgroundColor: interactive ? 'rgba(253, 230, 138, 0.08)' : 'transparent',
        duration: 0.2,
        overwrite: 'auto',
      });
    };

    const onDown = () => {
      gsap.to(ring, { scale: 0.78, duration: 0.12, overwrite: 'auto' });
    };

    const onUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.2, ease: 'back.out(2)', overwrite: 'auto' });
    };

    const onLeave = () => {
      visible = false;
      gsap.to([ring, dot], { opacity: 0, duration: 0.2 });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[70] hidden h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#6EE7B7]/55 opacity-0 lg:block will-change-transform"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[70] hidden h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FDE68A] opacity-0 lg:block will-change-transform"
      />
    </>
  );
}
