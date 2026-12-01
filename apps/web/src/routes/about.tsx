import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="bg-brand-chalk text-brand-visor flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-5 py-12 md:px-6 md:py-16">
        <p className="text-muted-foreground text-xs tracking-[0.14em] uppercase">
          03 / About Liming
        </p>
        <h1 className="font-display text-brand-visor mt-3 text-4xl leading-[0.95] font-extrabold tracking-[-0.02em] uppercase md:text-6xl">
          TRUSTED LIKE FAMILY SINCE 2006
        </h1>
        <p className="text-brand-visor/75 mt-5 max-w-2xl text-base leading-relaxed">
          Two decades connecting international buyers in Europe and South America directly with
          reliable Chinese manufacturers.
        </p>
      </main>
    </div>
  );
}
