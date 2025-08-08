import * as React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "secondary";
  asChild?: boolean;
  className?: string;
};

function mergeClasses(...cls: (string|undefined)[]) {
  return cls.filter(Boolean).join(" ");
}

export function Button({ variant = "default", asChild, className, children, ...props }: ButtonProps) {
  const base = "inline-flex items-center gap-2 rounded-2xl px-3 py-2 text-sm shadow-sm border transition-colors";
  const styles = variant === "secondary"
    ? "bg-white text-neutral-900 border-neutral-200 hover:bg-neutral-50"
    : "bg-neutral-900 text-white border-neutral-900 hover:bg-neutral-800";

  const classes = mergeClasses(base, styles, className);

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement, {
      className: mergeClasses((children as any).props?.className, classes),
    });
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
