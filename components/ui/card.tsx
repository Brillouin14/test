import * as React from "react";

export function Card({ className, children }: React.PropsWithChildren<{ className?: string }>) {
  return <div className={["rounded-2xl border", className].filter(Boolean).join(" ")}>{children}</div>;
}
export function CardHeader({ className, children }: React.PropsWithChildren<{ className?: string }>) {
  return <div className={["px-4 pt-4", className].filter(Boolean).join(" ")}>{children}</div>;
}
export function CardTitle({ className, children }: React.PropsWithChildren<{ className?: string }>) {
  return <h3 className={["font-semibold", className].filter(Boolean).join(" ")}>{children}</h3>;
}
export function CardContent({ className, children }: React.PropsWithChildren<{ className?: string }>) {
  return <div className={["px-4 pb-4", className].filter(Boolean).join(" ")}>{children}</div>;
}
