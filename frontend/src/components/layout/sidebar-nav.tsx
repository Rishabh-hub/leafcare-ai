"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { NAV_GROUPS, NAV_ITEMS } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface SidebarNavProps {
  onNavigate?: () => void;
  showCloseButton?: boolean;
}

/** Branded botanical sidebar navigation using Moss Island ink/paper/lime tokens. */
export function SidebarNav({ onNavigate, showCloseButton = false }: SidebarNavProps) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 flex-col border-r border-border bg-paper text-foreground">
      <div className="flex h-16 items-center justify-between px-5">
        <Link
          href="/"
          onClick={onNavigate}
          className="flex items-center gap-2.5 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M16 2l12 7v14l-12 7-12-7V9z"
              fill="#10291a"
            />
            <path
              d="M16 8c-4 4-5 9-1 16 1-5 4-9 8-11-3 0-5 1-7 3 0-3 0-5 0-8z"
              fill="#c6f35c"
            />
          </svg>
          <div className="flex flex-col">
            <span className="text-[15px] font-semibold tracking-tight text-foreground">
              LeafCare AI
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              India Crop Shield
            </span>
          </div>
        </Link>
        {showCloseButton && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onNavigate}
            aria-label="Close navigation menu"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5" aria-label="Main">
        {NAV_GROUPS.map((group) => {
          const items = NAV_ITEMS.filter((item) => item.group === group);
          return (
            <div key={group} className="space-y-1.5">
              <p className="px-3 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground/80">
                {group}
              </p>
              <div className="space-y-0.5">
                {items.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onNavigate}
                      className={cn(
                        "group flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors",
                        active
                          ? "bg-[#10291a] text-[#f6f7f4]"
                          : "text-muted-foreground hover:bg-white/80 hover:text-foreground"
                      )}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={cn(
                            "h-4 w-4 shrink-0 transition-colors",
                            active ? "text-[#c6f35c]" : "text-muted-foreground group-hover:text-foreground"
                          )}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {active && (
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#c6f35c]"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      <div className="border-t border-border p-4">
        <div className="rounded-xl bg-white/80 p-3 border border-border">
          <span className="lime-chip">Phase 1 · Live</span>
          <p className="mt-2 text-xs font-medium text-foreground">
            Region Scope: India
          </p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            Honest ML &amp; telemetry guardrails active.
          </p>
        </div>
      </div>
    </aside>
  );
}
