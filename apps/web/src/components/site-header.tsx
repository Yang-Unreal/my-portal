import { Link } from "@tanstack/react-router";
import { BrandLogo } from "@/components/brand-logo";
import { IconMenu } from "@/components/icon-menu";

export function SiteHeader() {
  return (
    <header className="bg-brand-chalk text-brand-visor z-30 w-full">
      <div className="flex w-full items-center justify-between px-5 py-4 md:px-6 md:py-5">
        <Link to="/" className="flex items-center" aria-label="LIMING Home">
          <BrandLogo className="block h-auto w-40 sm:w-48 md:w-55" />
        </Link>

        <button
          type="button"
          aria-label="Open menu"
          className="border-brand-visor/85 bg-card text-brand-visor hover:bg-brand-signal hover:border-brand-visor flex h-10 w-10 items-center justify-center rounded-xl border-[1.5px] transition-colors md:h-11 md:w-11"
        >
          <IconMenu className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
