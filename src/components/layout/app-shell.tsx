import * as React from "react";
import { cn } from "../../lib/utils";

export type AppShellProps = React.HTMLAttributes<HTMLDivElement> & {
  sidebar?: React.ReactNode;
  toolbar?: React.ReactNode;
};

export function AppShell({
  className,
  sidebar,
  toolbar,
  children,
  ...props
}: AppShellProps) {
  return (
    <div
      className={cn(
        "min-h-screen bg-chassis text-chassis-foreground p-2 md:p-3",
        className,
      )}
      {...props}
    >
      <div className="mx-auto flex min-h-[calc(100vh-1rem)] max-w-[1600px] overflow-hidden rounded-lg border border-border/60 bg-background text-foreground shadow-none md:min-h-[calc(100vh-1.5rem)]">
        {sidebar ? (
          <aside className="flex w-56 shrink-0 flex-col border-r border-border bg-chassis/30 md:w-60">
            {sidebar}
          </aside>
        ) : null}
        <div className="flex min-w-0 flex-1 flex-col">
          {toolbar ? (
            <header className="shrink-0 border-b border-border px-4 py-2">
              {toolbar}
            </header>
          ) : null}
          <main className="relative flex-1 overflow-auto cyber-scrollbar bg-background text-foreground">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
