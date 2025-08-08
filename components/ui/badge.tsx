import * as React from "react";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & { variant?: "secondary" | "outline" };
export function Badge({ variant = "secondary", className, children, ...rest }: BadgeProps) {
  const base = "inline-flex items-center rounded-full px-3 py-1 text-xs border";
  const styles = variant === "secondary"
    ? "bg-neutral-100 border-neutral-200 text-neutral-700"
    : "bg-white border-neutral-300 text-neutral-700";
  return <span className={[base, styles, className].filter(Boolean).join(" ")} {...rest}>{children}</span>;
}
