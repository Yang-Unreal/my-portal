import type * as React from "react";

interface IconMenuProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

export function IconMenu({ size, ...props }: IconMenuProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <title>Menu</title>
      <line x1="4" y1="9" x2="15" y2="9" />
      <line x1="8" y1="15" x2="20" y2="15" />
    </svg>
  );
}
