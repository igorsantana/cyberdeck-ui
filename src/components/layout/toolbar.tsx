import * as React from "react";
import { cn } from "../../lib/utils";

export type ToolbarProps = React.HTMLAttributes<HTMLDivElement> & {
  title?: React.ReactNode;
  actions?: React.ReactNode;
};

export function Toolbar({
  className,
  title,
  actions,
  children,
  ...props
}: ToolbarProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-2",
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        {title ? (
          <h1 className="truncate font-mono text-xs uppercase tracking-[0.22em] text-foreground/90">
            {title}
          </h1>
        ) : null}
        {children}
      </div>
      {actions ? (
        <div className="flex shrink-0 items-center gap-2">{actions}</div>
      ) : null}
    </div>
  );
}
