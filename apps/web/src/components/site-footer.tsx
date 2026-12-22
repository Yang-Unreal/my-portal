import { Link } from "@tanstack/solid-router";
import { createSignal, For, onSettled, Show } from "solid-js";
import { toast } from "solid-sonner";
import { BrandLogo } from "@/components/brand-logo";
import { Check, Copy } from "@/components/icons";
import { useInquiry } from "@/components/inquiry-provider";
import { SECTORS, SITE_CONTACT } from "@/config/site";

export function SiteFooter() {
  const { openInquiry } = useInquiry();
  const [footerEmail, setFooterEmail] = createSignal("");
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

  const handleFooterSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    openInquiry({ email: footerEmail().trim() });
  };

  return (
    <footer class="bg-ink-charcoal mt-24 w-full text-white md:mt-32">
      <div class="mx-auto w-full max-w-[1440px] px-5 py-20 md:px-10 md:py-32 xl:px-16">
        <div class="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-6">
          <div class="col-span-2 md:col-span-1">
            <p class="text-[14px] leading-[20px] text-white">Products</p>
            <ul class="mt-4 space-y-2.5 text-[14px] leading-[20px]">
              <For each={SECTORS.slice(0, 4)}>
                {(s) => (
                  <li>
                    <Link
                      to="/products"
                      class="text-white/60 transition-colors duration-200 hover:text-white"
                    >
                      {s.label}
                    </Link>
                  </li>
                )}
              </For>
            </ul>
          </div>

          <div>
            <p class="text-[14px] leading-[20px] text-white">Sourcing</p>
            <ul class="mt-4 space-y-2.5 text-[14px] leading-[20px]">
              <For each={SECTORS.slice(4)}>
                {(s) => (
                  <li>
                    <Link
                      to="/products"
                      class="text-white/60 transition-colors duration-200 hover:text-white"
                    >
                      {s.label}
                    </Link>
                  </li>
                )}
              </For>
              <li>
                <Link
                  to="/services"
                  class="text-white/60 transition-colors duration-200 hover:text-white"
                >
                  Supplier Audits
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  class="text-white/60 transition-colors duration-200 hover:text-white"
                >
                  On-Site Visits
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p class="text-[14px] leading-[20px] text-white">Regions</p>
            <ul class="mt-4 space-y-2.5 text-[14px] leading-[20px]">
              <li>
                <Link
                  to="/about"
                  class="text-white/60 transition-colors duration-200 hover:text-white"
                >
                  European Union
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  class="text-white/60 transition-colors duration-200 hover:text-white"
                >
                  South America
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  class="text-white/60 transition-colors duration-200 hover:text-white"
                >
                  Port Logistics
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p class="text-[14px] leading-[20px] text-white">Company</p>
            <ul class="mt-4 space-y-2.5 text-[14px] leading-[20px]">
              <li>
                <Link
                  to="/about"
                  class="text-white/60 transition-colors duration-200 hover:text-white"
                >
                  Since 2006
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  class="text-white/60 transition-colors duration-200 hover:text-white"
                >
                  Contact Desk
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openInquiry()}
                  class="text-white/60 transition-colors duration-200 hover:text-white"
                >
                  Start an Inquiry
                </button>
              </li>
            </ul>
          </div>

          <div class="col-span-2">
            <p class="text-[14px] leading-[20px] text-white">Direct Desk</p>
            <div class="mt-4 space-y-2.5 text-[14px] leading-[20px]">
              <p class="text-white/60">
                WhatsApp:{" "}
                <a
                  href={`https://wa.me/${SITE_CONTACT.whatsappRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-white hover:underline"
                >
                  {SITE_CONTACT.whatsappDisplay}
                </a>
              </p>
              <div class="flex items-center gap-2 text-white/60">
                <span>Email: {SITE_CONTACT.email}</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  class="inline-flex items-center gap-1 rounded-[6px] border border-white/15 px-2 py-0.5 text-[11px] text-white/80 transition-colors hover:border-white/30 hover:text-white"
                >
                  <Show when={copiedEmail()} fallback={<Copy class="h-3 w-3" />}>
                    <Check class="text-ramp-lime h-3 w-3" />
                  </Show>
                  {copiedEmail() ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            {/* Ramp-style Dark Newsletter / Quick Inquiry Capsule */}
            <form
              onSubmit={handleFooterSubmit}
              class="mt-6 flex max-w-md items-center rounded-[12px] border border-white/20 bg-white/5 p-1"
            >
              <input
                type="email"
                value={footerEmail()}
                onInput={(e) => setFooterEmail(e.currentTarget.value)}
                placeholder="What's your work email?"
                aria-label="Work email"
                class="h-11 flex-1 rounded-[10px] bg-transparent px-4 text-[15px] text-white placeholder:text-white/45 focus:outline-none"
              />
              <button
                type="submit"
                class="bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover h-11 shrink-0 rounded-[8px] px-4 text-[14px] transition-colors duration-300"
              >
                Get started
              </button>
            </form>
          </div>
        </div>

        <div class="mt-16 flex flex-col justify-between gap-6 border-t border-white/15 pt-10 md:flex-row md:items-end">
          <div class="max-w-xl">
            <BrandLogo class="h-auto w-24 text-white" />
            <p class="mt-4 text-[12px] leading-[18px] text-white/50">
              &copy; {new Date().getFullYear()} Liming China Sourcing &amp; Export. Connecting buyers
              in Europe and South America directly with audited manufacturers across China since
              2006.
            </p>
          </div>
          <p class="text-[12px] text-white/50">China Direct Export · Europe &amp; South America</p>
        </div>
      </div>
    </footer>
  );
}
