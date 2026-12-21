import { Link } from "@tanstack/solid-router";
import { createSignal, For, onSettled, Show } from "solid-js";
import { toast } from "solid-sonner";
import { BrandLogo } from "@/components/brand-logo";
import { ArrowRight, Check, Copy } from "@/components/icons";
import { useInquiry } from "@/components/inquiry-provider";
import { SECTORS, SITE_CONTACT } from "@/config/site";

export function SiteFooter() {
  const { openInquiry } = useInquiry();
  const [copiedEmail, setCopiedEmail] = createSignal(false);
  let timer: ReturnType<typeof setTimeout> | undefined;

  onSettled(() => () => {
    if (timer) clearTimeout(timer);
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONTACT.email);
      setCopiedEmail(true);
      toast.success(`Copied ${SITE_CONTACT.email}`);
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast.error(`Please copy email manually: ${SITE_CONTACT.email}`);
    }
  };

  return (
    <footer class="bg-canvas-sand border-hairline text-ink border-t">
      <div class="mx-auto w-full max-w-[1200px] px-5 py-14 md:px-6 md:py-16">
        <div class="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div class="md:col-span-4">
            <Link to="/" aria-label="Liming Home" class="inline-block">
              <BrandLogo class="text-ink h-auto w-28" />
            </Link>
            <p class="text-ink-mute mt-4 max-w-xs text-[13px] leading-[19px]">
              China-based direct sourcing, supplier audits, and export execution for buyers across
              Europe and South America since 2006.
            </p>
            <button
              type="button"
              onClick={() => openInquiry()}
              class="bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover mt-5 inline-flex items-center gap-1.5 rounded-[12px] px-3 py-2 text-[14px] leading-none transition-colors"
            >
              Start an Inquiry
              <ArrowRight class="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div class="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            <div>
              <p class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">Export Sectors</p>
              <ul class="mt-4 space-y-2.5">
                <For each={SECTORS}>
                  {(sector) => (
                    <li>
                      <Link
                        to="/products"
                        class="text-ink-secondary hover:text-ink text-[13px] transition-colors"
                      >
                        {sector.label}
                      </Link>
                    </li>
                  )}
                </For>
              </ul>
            </div>

            <div>
              <p class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">Operations</p>
              <ul class="mt-4 space-y-2.5">
                <li>
                  <Link to="/services" class="text-ink-secondary hover:text-ink text-[13px]">
                    Sourcing &amp; Audits
                  </Link>
                </li>
                <li>
                  <Link to="/services" class="text-ink-secondary hover:text-ink text-[13px]">
                    On-Site Factory Visits
                  </Link>
                </li>
                <li>
                  <Link to="/about" class="text-ink-secondary hover:text-ink text-[13px]">
                    About Liming
                  </Link>
                </li>
                <li>
                  <Link to="/contact" class="text-ink-secondary hover:text-ink text-[13px]">
                    Contact Desk
                  </Link>
                </li>
              </ul>
            </div>

            <div class="col-span-2 sm:col-span-1">
              <p class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">Direct Channels</p>
              <div class="mt-4 space-y-3 text-[13px]">
                <div>
                  <p class="text-ink-mute text-[12px]">WhatsApp</p>
                  <a
                    href={`https://wa.me/${SITE_CONTACT.whatsappRaw}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="text-ink hover:underline"
                  >
                    {SITE_CONTACT.whatsappDisplay}
                  </a>
                </div>
                <div>
                  <p class="text-ink-mute text-[12px]">Business Email</p>
                  <div class="flex items-center gap-2">
                    <span class="text-ink">{SITE_CONTACT.email}</span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy business email"
                      class="border-hairline bg-canvas text-ink-mute hover:text-ink inline-flex h-6 items-center gap-1 rounded-[6px] border px-1.5 text-[11px] transition-colors"
                    >
                      <Show when={copiedEmail()} fallback={<Copy class="h-3 w-3" />}>
                        <Check class="text-success h-3 w-3" />
                      </Show>
                      {copiedEmail() ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="border-hairline text-ink-mute mt-12 flex flex-col justify-between gap-3 border-t pt-6 text-[12px] sm:flex-row sm:items-center">
          <span>&copy; {new Date().getFullYear()} Liming China Sourcing. All rights reserved.</span>
          <span>Serving Europe &amp; South America · Since 2006</span>
        </div>
      </div>
    </footer>
  );
}
