"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import type { RefObject } from "react";
import { useRef } from "react";
import { BrandLogo } from "@/components/brand-logo";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

// Module-level memory: survives SPA navigation, resets on hard refresh (F5).
let hasPlayedInSpaNavigation = false;

export function hasIntroPlayed(): boolean {
  return typeof window !== "undefined" && hasPlayedInSpaNavigation;
}

const DESKTOP_COLS = 5;
const MOBILE_VISIBLE_COLS = 3;
const FONT_FALLBACK_MS = 1200;

export interface IntroPreloaderProps {
  heroRef?: RefObject<HTMLDivElement | null>;
  onDone?: () => void;
}

export function IntroPreloader({ heroRef, onDone }: IntroPreloaderProps = {}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const logoWrapRef = useRef<HTMLDivElement | null>(null);
  const brightLogoRef = useRef<HTMLDivElement | null>(null);
  const topBlockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bottomBlockRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      if (hasPlayedInSpaNavigation) {
        onDone?.();
        return;
      }

      let cancelled = false;
      let timeoutId: ReturnType<typeof setTimeout> | null = null;

      const finish = () => {
        if (cancelled) return;
        if (typeof window !== "undefined") {
          hasPlayedInSpaNavigation = true;
        }
        onDone?.();
      };

      // Filter only visible columns (3 on mobile, 5 on desktop) so stagger has no dead frames.
      const topBlocks = topBlockRefs.current.filter(
        (el): el is HTMLDivElement => Boolean(el && el.getBoundingClientRect().width > 0),
      );
      const bottomBlocks = bottomBlockRefs.current.filter(
        (el): el is HTMLDivElement => Boolean(el && el.getBoundingClientRect().width > 0),
      );

      // Set Hero starting position while curtain still covers viewport.
      if (heroRef?.current) {
        gsap.set(heroRef.current, { opacity: 0, y: 28 });
      }

      // Stage 1: Immediate left-to-right logo illumination over dim watermark.
      const introTl = gsap.timeline();
      introTl
        .fromTo(
          brightLogoRef.current,
          { clipPath: "inset(0% 100% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.65,
            ease: "power3.inOut",
          },
        )
        .fromTo(
          logoWrapRef.current,
          { scale: 0.96 },
          {
            scale: 1,
            duration: 0.65,
            ease: "power2.out",
          },
          0,
        );

      // Stage 2: Build paused reveal timeline synchronously inside GSAP context for clean revert.
      const revealTl = gsap.timeline({
        paused: true,
        onComplete: finish,
      });

      revealTl.to(logoWrapRef.current, {
        opacity: 0,
        y: -12,
        duration: 0.28,
        ease: "power2.in",
      });

      revealTl.to(
        topBlocks,
        {
          scaleY: 0,
          duration: 0.85,
          ease: "power4.inOut",
          transformOrigin: "top center",
          stagger: { each: 0.055, from: "center" },
        },
        "-=0.08",
      );

      revealTl.to(
        bottomBlocks,
        {
          scaleY: 0,
          duration: 0.85,
          ease: "power4.inOut",
          transformOrigin: "bottom center",
          stagger: { each: 0.055, from: "center" },
        },
        "<",
      );

      if (heroRef?.current) {
        revealTl.to(
          heroRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.55",
        );
      }

      const introDone = new Promise<void>((resolve) => {
        introTl.eventCallback("onComplete", () => resolve());
      });

      const fontsReady = Promise.race([
        document.fonts?.ready ?? Promise.resolve(),
        new Promise<void>((resolve) => {
          timeoutId = setTimeout(resolve, FONT_FALLBACK_MS);
        }),
      ]);

      Promise.all([introDone, fontsReady]).then(() => {
        if (!cancelled) {
          revealTl.play();
        }
      });

      return () => {
        cancelled = true;
        if (timeoutId) clearTimeout(timeoutId);
      };
    },
    { scope: containerRef, dependencies: [heroRef] },
  );

  const colIndices = Array.from({ length: DESKTOP_COLS }, (_, idx) => idx);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-auto fixed inset-0 z-50 overflow-hidden"
    >
      {/* Top curtain row */}
      <div className="absolute inset-x-0 top-0 -ml-0.5 flex h-[51dvh] w-[calc(100%+4px)]">
        {colIndices.map((idx) => (
          <div
            key={`top-${idx}`}
            ref={(el) => {
              topBlockRefs.current[idx] = el;
            }}
            className={`bg-brand-visor -mr-px h-full flex-1 will-change-transform last:mr-0 ${
              idx >= MOBILE_VISIBLE_COLS ? "hidden sm:block" : ""
            }`}
          />
        ))}
      </div>

      {/* Bottom curtain row */}
      <div className="absolute inset-x-0 bottom-0 -ml-0.5 flex h-[51dvh] w-[calc(100%+4px)]">
        {colIndices.map((idx) => (
          <div
            key={`bottom-${idx}`}
            ref={(el) => {
              bottomBlockRefs.current[idx] = el;
            }}
            className={`bg-brand-visor -mr-px h-full flex-1 will-change-transform last:mr-0 ${
              idx >= MOBILE_VISIBLE_COLS ? "hidden sm:block" : ""
            }`}
          />
        ))}
      </div>

      {/* Center logo: subtle dim watermark + left-to-right bright wipe */}
      <div className="pointer-events-none relative z-10 flex h-full w-full items-center justify-center">
        <div ref={logoWrapRef} className="relative inline-block will-change-transform">
          <BrandLogo className="text-brand-chalk/15 block h-auto w-44 md:w-64" />
          <div
            ref={brightLogoRef}
            className="absolute inset-0"
            style={{ clipPath: "inset(0% 100% 0% 0%)" }}
          >
            <BrandLogo className="text-brand-chalk block h-auto w-44 md:w-64" />
          </div>
        </div>
      </div>
    </div>
  );
}