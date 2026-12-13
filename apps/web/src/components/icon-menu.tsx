import type { JSX } from "@solidjs/web";

type IconMenuProps = JSX.SvgSVGAttributes<SVGSVGElement> & { size?: number | string };

export function IconMenu(props: IconMenuProps) {
  const size = () => props.size ?? 24;

  return (
    <svg
      width={size()}
      height={size()}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
      {...props}
    >
      <title>Menu</title>
      <line x1="4" y1="9" x2="15" y2="9" />
      <line x1="8" y1="15" x2="20" y2="15" />
    </svg>
  );
}
