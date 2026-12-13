import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { For, onSettled } from "solid-js";
import { BrandLogo } from "@/components/brand-logo";

if (typeof window !== "undefined") {
  gsap.registerPlugin(CustomEase);
  // Signature luxury motion curves
  CustomEase.create("liming-wipe", "M0,0 C0.65,0 0.25,1 1,1");
  CustomEase.create("liming-curtain", "M0,0 C0.66,0 0.2,1 1,1");
  CustomEase.create("liming-out", "M0,0 C0.16,1 0.3,1 1,1");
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
  hero?: () => HTMLDivElement | undefined;
  onDone?: () => void;
}

export function IntroPreloader(props: IntroPreloaderProps) {
  let logoWrapRef: HTMLDivElement | undefined;
  let brightLogoRef: HTMLDivElement | undefined;
  const topBlockRefs: HTMLDivElement[] = [];
  const bottomBlockRefs: HTMLDivElement[] = [];

  onSettled(() => {
    if (hasPlayedInSpaNavigation) {
      props.onDone?.();
      return;
    }

    let cancelled = false;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const logoWrap = logoWrapRef;
    const brightLogo = brightLogoRef;
    if (!logoWrap || !brightLogo) return;

    const finish = () => {
      if (cancelled) return;
      hasPlayedInSpaNavigation = true;
      props.onDone?.();
    };

    const topBlocks = topBlockRefs.filter((el) => el.getBoundingClientRect().width > 0);
    const bottomBlocks = bottomBlockRefs.filter((el) => el.getBoundingClientRect().width > 0);

    // Animate Hero children (H1 + CTA) in staggered sequence for editorial depth.
    const heroElement = props.hero?.();
    const heroTargets = heroElement ? Array.from(heroElement.children) : [];
    if (heroTargets.length > 0) {
      gsap.set(heroTargets, { opacity: 0, y: 32 });
    }

    // Stage 1: Logo scales smoothly with long-tail deceleration while light sweeps across.
    const introTl = gsap.timeline();
    introTl
      .to(logoWrap, {
        scale: 1,
        duration: 1.05,
        ease: "liming-out",
      })
      .to(
        brightLogo,
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.85,
          ease: "liming-wipe",
        },
        0,
      );

    // Stage 2: Graceful logo dissolve overlapping with cohesive center-out curtain wave.
    const revealTl = gsap.timeline({
      paused: true,
      onComplete: finish,
    });

    revealTl.to(
      logoWrap,
      {
        opacity: 0,
        y: -8,
        scale: 1.02,
        duration: 0.4,
        ease: "power2.inOut",
      },
      0.04,
    );

    revealTl.to(
      topBlocks,
      {
        scaleY: 0,
        duration: 0.85,
        ease: "liming-curtain",
        transformOrigin: "top center",
        stagger: { each: 0.04, from: "center" },
      },
      "-=0.22",
    );

    revealTl.to(
      bottomBlocks,
      {
        scaleY: 0,
        duration: 0.85,
        ease: "liming-curtain",
        transformOrigin: "bottom center",
        stagger: { each: 0.04, from: "center" },
      },
      "<",
    );

    if (heroTargets.length > 0) {
      revealTl.to(
        heroTargets,
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          ease: "liming-out",
          stagger: 0.12,
        },
        "-=0.58",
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
      introTl.kill();
      revealTl.kill();
      if (timeoutId) clearTimeout(timeoutId);
    };
  });

  const colIndices = Array.from({ length: DESKTOP_COLS }, (_, idx) => idx);

  return (
    <div
      data-intro-preloader=""
      aria-hidden="true"
      class="pointer-events-auto fixed inset-0 z-50 overflow-hidden"
    >
      {/* Top curtain row */}
      <div
        data-intro-curtain-row="top"
        class="absolute inset-x-0 top-0 -ml-0.5 flex h-[51dvh] w-[calc(100%+4px)]"
      >
        <For each={colIndices}>
          {(idx) => (
            <div
              data-intro-curtain-block=""
              data-intro-hidden-mobile={idx >= MOBILE_VISIBLE_COLS ? "" : undefined}
              ref={(el) => {
                topBlockRefs[idx] = el;
              }}
              class={[
                "bg-brand-visor -mr-px h-full flex-1 will-change-transform last:mr-0",
                { "hidden sm:block": idx >= MOBILE_VISIBLE_COLS },
              ]}
            />
          )}
        </For>
      </div>

      {/* Bottom curtain row */}
      <div
        data-intro-curtain-row="bottom"
        class="absolute inset-x-0 bottom-0 -ml-0.5 flex h-[51dvh] w-[calc(100%+4px)]"
      >
        <For each={colIndices}>
          {(idx) => (
            <div
              data-intro-curtain-block=""
              data-intro-hidden-mobile={idx >= MOBILE_VISIBLE_COLS ? "" : undefined}
              ref={(el) => {
                bottomBlockRefs[idx] = el;
              }}
              class={[
                "bg-brand-visor -mr-px h-full flex-1 will-change-transform last:mr-0",
                { "hidden sm:block": idx >= MOBILE_VISIBLE_COLS },
              ]}
            />
          )}
        </For>
      </div>

      {/* Center logo: starts at 0.84 scale in initial DOM */}
      <div
        data-intro-logo-stage=""
        class="pointer-events-none relative z-10 flex h-full w-full items-center justify-center"
      >
        <div
          ref={(el) => {
            logoWrapRef = el;
          }}
          data-intro-logo-wrap=""
          class="relative inline-block will-change-transform"
          style={{ transform: "scale(0.84)" }}
        >
          <BrandLogo data-intro-logo-dim="" class="text-brand-chalk/15 block h-auto w-44 md:w-64" />
          <div
            ref={(el) => {
              brightLogoRef = el;
            }}
            class="absolute inset-0"
            style={{ "clip-path": "inset(0% 100% 0% 0%)" }}
          >
            <BrandLogo
              data-intro-logo-bright=""
              class="text-brand-chalk block h-auto w-44 md:w-64"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
