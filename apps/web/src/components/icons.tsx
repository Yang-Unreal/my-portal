import type { JSX } from "@solidjs/web";

/**
 * Minimal inline icon set (Lucide geometry) so we do not depend on an icon
 * library that still targets the Solid 1 runtime.
 */
export type IconProps = JSX.SvgSVGAttributes<SVGSVGElement>;

function base(props: IconProps): IconProps {
  return {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "aria-hidden": "true",
    ...props,
  };
}

export function ArrowRight(props: IconProps) {
  return (
    <svg aria-hidden="true" {...base(props)}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function ArrowDownRight(props: IconProps) {
  return (
    <svg aria-hidden="true" {...base(props)}>
      <path d="m7 7 10 10" />
      <path d="M17 7v10H7" />
    </svg>
  );
}

export function X(props: IconProps) {
  return (
    <svg aria-hidden="true" {...base(props)}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export function Check(props: IconProps) {
  return (
    <svg aria-hidden="true" {...base(props)}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function Copy(props: IconProps) {
  return (
    <svg aria-hidden="true" {...base(props)}>
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

export function Loader2(props: IconProps) {
  return (
    <svg aria-hidden="true" {...base(props)}>
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}

export function Mail(props: IconProps) {
  return (
    <svg aria-hidden="true" {...base(props)}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function MessageCircle(props: IconProps) {
  return (
    <svg aria-hidden="true" {...base(props)}>
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>
  );
}

export function ChevronRight(props: IconProps) {
  return (
    <svg aria-hidden="true" {...base(props)}>
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export function CircleCheck(props: IconProps) {
  return (
    <svg aria-hidden="true" {...base(props)}>
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function Info(props: IconProps) {
  return (
    <svg aria-hidden="true" {...base(props)}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  );
}

export function TriangleAlert(props: IconProps) {
  return (
    <svg aria-hidden="true" {...base(props)}>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  );
}

export function OctagonAlert(props: IconProps) {
  return (
    <svg aria-hidden="true" {...base(props)}>
      <path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" />
      <path d="M12 8v4" />
      <path d="M12 16h.01" />
    </svg>
  );
}
