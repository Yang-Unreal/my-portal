import gsap from "gsap";

export type Atmosphere = "midnight" | "dusk" | "daylight" | "solar" | "blaze";

/**
 * Hero non-blocking entrance: subtle 18px lift with expo-out feel.
 * Returns a cleanup callback suitable for Solid 2 `onSettled`.
 */
export function playHeroReveal(container: HTMLElement | undefined, selector = "[data-hero-item]") {
  if (typeof window === "undefined" || !container) return undefined;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

  const targets = Array.from(container.querySelectorAll<HTMLElement>(selector));
  if (targets.length === 0) return undefined;

  const ctx = gsap.context(() => {
    gsap.fromTo(
      targets,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform,opacity",
      },
    );
  }, container);

  return () => ctx.revert();
}

/**
 * Scroll-triggered stagger for mosaic tiles & editorial sections.
 * Uses native IntersectionObserver + GSAP GPU transforms so SPA navigation never stutters.
 */
export function observeSectionReveal(
  container: HTMLElement | undefined,
  selector = "[data-reveal]",
) {
  if (typeof window === "undefined" || !container) return undefined;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

  const items = Array.from(container.querySelectorAll<HTMLElement>(selector));
  if (items.length === 0) return undefined;

  gsap.set(items, { opacity: 0, y: 20 });

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .map((entry) => entry.target as HTMLElement);

      if (visible.length === 0) return;

      gsap.to(visible, {
        opacity: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      for (const el of visible) observer.unobserve(el);
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );

  for (const el of items) observer.observe(el);

  return () => {
    observer.disconnect();
    gsap.killTweensOf(items);
  };
}
