import type { Atmosphere } from "@/lib/motion";

export const SITE_CONTACT = {
  whatsappRaw: "8617723710484",
  whatsappDisplay: "+86 177 2371 0484",
  email: "yang@limingcn.com",
} as const;

export const SECTORS = [
  {
    id: "automobiles",
    code: "01",
    label: "Automobiles",
    eyebrow: "MOBILITY & FLEETS",
    shortDesc: "EVs, commercial vehicles, and passenger fleet exports directly from OEM hubs.",
    atmosphere: "midnight" as Atmosphere,
    leadSpec: "Regional Homologation Support",
    deliverables: ["Factory allocation", "Pre-shipment inspection", "Direct export booking"],
    previewTitle: "Fleet Batch · EV & ICE",
    previewMeta: "China → Europe & South America",
    previewStatus: "Audit Verified",
  },
  {
    id: "motorcycles",
    code: "02",
    label: "Motorcycles",
    eyebrow: "TWO-WHEELERS",
    shortDesc: "Street, off-road, and electric two-wheeler sourcing with spare-part continuity.",
    atmosphere: "dusk" as Atmosphere,
    leadSpec: "CKD / SKD & CBU Configurations",
    deliverables: ["OEM branding", "Compliance doc check", "Parts container pairing"],
    previewTitle: "250cc & Electric Lines",
    previewMeta: "China → South America & Africa",
    previewStatus: "Direct OEM",
  },
  {
    id: "machinery",
    code: "03",
    label: "Machinery",
    eyebrow: "HEAVY & INDUSTRIAL",
    shortDesc: "Construction, agricultural, and industrial equipment built for long-haul uptime.",
    atmosphere: "daylight" as Atmosphere,
    leadSpec: "Load Testing & Serial Traceability",
    deliverables: ["Compliance verification", "Factory floor testing", "Heavy cargo logistics"],
    previewTitle: "Excavators & Agro Units",
    previewMeta: "China → Africa & Southeast Asia",
    previewStatus: "QC Passed",
  },
  {
    id: "modular-houses",
    code: "04",
    label: "Modular Houses",
    eyebrow: "PREFAB ARCHITECTURE",
    shortDesc: "Prefabricated container and steel-frame living units engineered for rapid assembly.",
    atmosphere: "blaze" as Atmosphere,
    leadSpec: "40HQ Flat-Pack Optimization",
    deliverables: ["Structural drawing review", "Insulation & MEP audit", "On-site assembly guide"],
    previewTitle: "Expandable & Steel-Frame",
    previewMeta: "China → Europe & South America",
    previewStatus: "Specs Locked",
  },
  {
    id: "furniture",
    code: "05",
    label: "Furniture",
    eyebrow: "INTERIOR & HOSPITALITY",
    shortDesc: "Residential, hospitality, and commercial furnishing lines from China's craft hubs.",
    atmosphere: "solar" as Atmosphere,
    leadSpec: "Custom Finishes & Mixed Containers",
    deliverables: ["Material swatch sign-off", "Drop-test packaging", "Multi-factory consolidation"],
    previewTitle: "Hotel & Living Collections",
    previewMeta: "China → Europe & Southeast Asia",
    previewStatus: "Ready to Ship",
  },
  {
    id: "custom-sourcing",
    code: "06",
    label: "Custom Sourcing",
    eyebrow: "DEDICATED OEM",
    shortDesc: "Dedicated factory matching, tooling oversight, and custom spec procurement across China.",
    atmosphere: "midnight" as Atmosphere,
    leadSpec: "End-to-End Bilingual Execution",
    deliverables: ["3+ vetted factory quotes", "Contract & IP protection", "Accompanied factory visits"],
    previewTitle: "Bespoke Supplier Match",
    previewMeta: "China → Global Markets",
    previewStatus: "Active Desk",
  },
] as const;

export type SectorId = (typeof SECTORS)[number]["id"];

export function getSectorLabel(sectorId: SectorId | null): string {
  if (!sectorId) return "China Sourcing & Export";
  return SECTORS.find((s) => s.id === sectorId)?.label ?? "China Sourcing & Export";
}

export function buildWhatsAppUrl(params: {
  sectorId: SectorId | null;
  factoryVisit: boolean;
  note?: string;
}): string {
  const sectorLabel = getSectorLabel(params.sectorId);
  const lines = [
    `Hello Liming team, I would like to inquire about: ${sectorLabel}.`,
    params.factoryVisit ? "I am also planning an on-site factory visit in China." : null,
    params.note?.trim() ? `Details: ${params.note.trim()}` : null,
    "(Sent via limingcn.com)",
  ].filter((line): line is string => Boolean(line));

  return `https://wa.me/${SITE_CONTACT.whatsappRaw}?text=${encodeURIComponent(lines.join("\n"))}`;
}
