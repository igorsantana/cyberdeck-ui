import * as React from "react";
import { cn } from "../../lib/utils";

export type PaneProps = React.HTMLAttributes<HTMLDivElement> & {
  header?: React.ReactNode;
  footer?: React.ReactNode;
  inset?: boolean;
  contentClassName?: string;
};

export function Pane({
  className,
  header,
  footer,
  inset = false,
  contentClassName,
  children,
  ...props
}: PaneProps) {
  return (
    <section
      className={cn(
        "flex flex-col rounded-md border border-border bg-card shadow-none transition-colors duration-200 animate-pane-in",
        inset && "bg-muted",
        className,
      )}
      {...props}
    >
      {header ? (
        <header className="border-b border-border px-4 py-3">{header}</header>
      ) : null}
      <div className={cn("flex-1 p-4", contentClassName)}>{children}</div>
      {footer ? (
        <footer className="border-t border-border px-4 py-3">{footer}</footer>
      ) : null}
    </section>
  );
}
