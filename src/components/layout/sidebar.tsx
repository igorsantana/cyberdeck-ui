import * as React from "react";
import { cn } from "../../lib/utils";

export type SidebarItem = {
  id: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
};

export type SidebarProps = React.HTMLAttributes<HTMLElement> & {
  title?: React.ReactNode;
  items: SidebarItem[];
  footer?: React.ReactNode;
};

export function Sidebar({
  className,
  title,
  items,
  footer,
  ...props
}: SidebarProps) {
  return (
    <nav
      className={cn("flex h-full flex-col py-3", className)}
      {...props}
    >
      {title ? (
        <div className="mb-4 px-4 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          {title}
        </div>
      ) : null}
      <ul className="flex flex-1 flex-col gap-0.5 px-2">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={item.onClick}
              className={cn(
                "flex w-full items-center gap-2 rounded-md border border-transparent px-3 py-2 text-left text-sm transition-all duration-200",
                item.active
                  ? "neon-edge border-border bg-card text-accent"
                  : "text-foreground/80 hover:bg-card/80 hover:text-foreground",
              )}
            >
              {item.icon ? (
                <span className="shrink-0 opacity-80">{item.icon}</span>
              ) : null}
              <span className="truncate">{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
      {footer ? (
        <div className="mt-auto border-t border-border px-4 pt-3">{footer}</div>
      ) : null}
    </nav>
  );
}
