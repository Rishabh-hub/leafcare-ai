"use client";

import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { NAV_ITEMS } from "@/config/navigation";
import { Button } from "@/components/ui/button";
import { MlStatusBadge } from "@/components/modules/ml-status-badge";

interface TopHeaderProps {
  onOpenMobileMenu: () => void;
}

/** Top bar displaying active route metadata and live ML service health. */
export function TopHeader({ onOpenMobileMenu }: TopHeaderProps) {
  const pathname = usePathname();
  const current =
    NAV_ITEMS.find((item) => item.href === pathname) ?? NAV_ITEMS[0];

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-border bg-paper/90 px-4 backdrop-blur-md sm:px-6">
      <div className="flex items-center gap-3 min-w-0">
        <Button
          variant="outline"
          size="icon"
          className="lg:hidden shrink-0 bg-white"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <Menu className="h-4 w-4" />
        </Button>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="truncate text-[15px] font-semibold tracking-tight text-foreground sm:text-base">
              {current.label}
            </h1>
            <span className="hidden rounded bg-white px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground border border-border sm:inline-block">
              {current.phaseTarget}
            </span>
          </div>
          <p className="hidden truncate text-xs text-muted-foreground sm:block">
            {current.description}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <span className="hidden font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground md:inline-block">
          IN · 20.59° N
        </span>
        <MlStatusBadge />
      </div>
    </header>
  );
}
