export type SectorId =
  | "automobiles"
  | "motorcycles"
  | "machinery"
  | "furniture"
  | "modular-housing";

export interface SectorItem {
  id: SectorId;
  index: string;
  name: string;
  scope: string;
  focusLabel: string;
  summary: string;
  groundSupport: string;
}

export const SECTORS: SectorItem[] = [
  {
    id: "automobiles",
    index: "01",
    name: "Automobiles",
    scope: "Passenger & Commercial Vehicles",
    focusLabel: "Vehicle Sourcing & Factory Alignment",
    summary:
      "Direct sourcing connections across Chinese automotive manufacturers, managed on the ground for buyers serving European and South American markets.",
    groundSupport: "Factory floor inspections, specification review, and export coordination.",
  },
  {
    id: "motorcycles",
    index: "02",
    name: "Motorcycles",
    scope: "Two-Wheelers & Utility Models",
    focusLabel: "Production & Assembly Oversight",
    summary:
      "Hands-on coordination with motorcycle and powertrain manufacturers, bridging technical requirements and consistent batch assembly.",
    groundSupport: "On-site factory visits, supplier vetting, and pre-shipment follow-through.",
  },
  {
    id: "machinery",
    index: "03",
    name: "Machinery",
    scope: "Industrial & Heavy Equipment",
    focusLabel: "Technical Supplier Coordination",
    summary:
      "Navigated sourcing across China’s industrial machinery hubs, giving international procurement teams direct visibility at the plant level.",
    groundSupport: "Local manufacturing knowledge, component verification, and export handling.",
  },
  {
    id: "furniture",
    index: "04",
    name: "Furniture",
    scope: "Contract, Hospitality & Residential",
    focusLabel: "Craftsmanship & Material Checks",
    summary:
      "Close collaboration with furniture factories to align finishes, structural build quality, and packaging readiness before container loading.",
    groundSupport: "Walk-through factory checks, sample alignment, and schedule coordination.",
  },
  {
    id: "modular-housing",
    index: "05",
    name: "Modular Housing",
    scope: "Prefabricated & Container Structures",
    focusLabel: "Structural Systems & Export Readiness",
    summary:
      "End-to-end coordination with prefabricated housing fabricators—supporting structural fit-out, flat-pack consolidation, and cross-border shipping.",
    groundSupport: "Fabrication yard visits, supplier coordination, and hands-on export support.",
  },
];

export interface TrustPillar {
  index: string;
  title: string;
  detail: string;
}

export const TRUST_PILLARS: TrustPillar[] = [
  {
    index: "01",
    title: "Established 2006",
    detail: "Two decades operating directly inside China’s manufacturing base.",
  },
  {
    index: "02",
    title: "In-Person Factory Visits",
    detail: "On-the-ground facility walkthroughs and direct floor verification.",
  },
  {
    index: "03",
    title: "Supplier Coordination",
    detail: "Clear technical and commercial alignment between buyers and plants.",
  },
  {
    index: "04",
    title: "Europe & South America",
    detail: "Hands-on export execution tailored to our core partner regions.",
  },
];
