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
    shortDesc: "EVs, commercial vehicles, and passenger fleet exports.",
  },
  {
    id: "motorcycles",
    code: "02",
    label: "Motorcycles",
    shortDesc: "Street, off-road, and electric two-wheeler sourcing.",
  },
  {
    id: "machinery",
    code: "03",
    label: "Machinery",
    shortDesc: "Construction, agricultural, and industrial equipment.",
  },
  {
    id: "furniture",
    code: "04",
    label: "Furniture",
    shortDesc: "Residential, hospitality, and commercial furnishing lines.",
  },
  {
    id: "modular-houses",
    code: "05",
    label: "Modular Houses",
    shortDesc: "Prefabricated container and steel-frame living units.",
  },
  {
    id: "custom-sourcing",
    code: "06",
    label: "Custom Sourcing",
    shortDesc: "Dedicated OEM factory matching across China.",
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
