"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronsLeft, ChevronsRight, Cpu } from "lucide-react";
import { navSections } from "@/lib/nav-config";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface AppSidebarProps {
  collapsed: boolean;
  onToggleCollapsed: () => void;
  onNavigate?: () => void;
}

function isActive(pathname: string, href?: string) {
  if (!href) return false;
  return pathname === href || pathname.startsWith(href + "/");
}

export function AppSidebar({ collapsed, onToggleCollapsed, onNavigate }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <TooltipProvider delayDuration={200}>
      <aside
        className={cn(
          "flex h-full flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-200 ease-in-out",
          collapsed ? "w-[68px]" : "w-64"
        )}
      >
        {/* Brand */}
        <div
          className={cn(
            "flex h-16 shrink-0 items-center border-b border-sidebar-border px-4",
            collapsed && "justify-center px-0"
          )}
        >
          <Link href="/dashboard" className="flex items-center gap-2.5 overflow-hidden" onClick={onNavigate}>
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary text-white">
              <Cpu className="h-4.5 w-4.5" strokeWidth={2.25} />
            </div>
            {!collapsed && (
              <span className="truncate text-[15px] font-semibold tracking-tight text-foreground">
                TechStore<span className="text-primary">OS</span>
              </span>
            )}
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto scrollbar-thin px-2.5 py-4">
          <ul className="flex flex-col gap-0.5">
            {navSections.map((section) => {
              if (!section.items) {
                const active = isActive(pathname, section.href);
                const Icon = section.icon!;
                return (
                  <li key={section.label}>
                    <NavLink
                      href={section.href!}
                      icon={Icon}
                      label={section.label}
                      active={active}
                      collapsed={collapsed}
                      onNavigate={onNavigate}
                    />
                  </li>
                );
              }
              return (
                <li key={section.label} className="mt-3 first:mt-0">
                  {!collapsed && (
                    <div className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-subtle-foreground">
                      {section.label}
                    </div>
                  )}
                  <ul className="flex flex-col gap-0.5">
                    {section.items.map((item) => (
                      <li key={item.href}>
                        <NavLink
                          href={item.href}
                          icon={item.icon}
                          label={item.label}
                          active={isActive(pathname, item.href)}
                          collapsed={collapsed}
                          onNavigate={onNavigate}
                        />
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Collapse toggle (desktop only) */}
        <div className="hidden shrink-0 border-t border-sidebar-border p-2.5 lg:block">
          <button
            onClick={onToggleCollapsed}
            className={cn(
              "flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-surface-sunken hover:text-foreground",
              collapsed && "justify-center px-0"
            )}
          >
            {collapsed ? <ChevronsRight className="h-4 w-4" /> : <ChevronsLeft className="h-4 w-4" />}
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>
    </TooltipProvider>
  );
}

function NavLink({
  href,
  icon: Icon,
  label,
  active,
  collapsed,
  onNavigate,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  active: boolean;
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const link = (
    <Link
      href={href}
      onClick={onNavigate}
      className={cn(
        "group relative flex items-center gap-3 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
        collapsed && "justify-center px-0",
        active
          ? "bg-sidebar-active text-sidebar-active-foreground"
          : "text-sidebar-foreground hover:bg-surface-sunken hover:text-foreground"
      )}
    >
      {active && (
        <span className="absolute left-0 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-r-full bg-primary" />
      )}
      <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={2} />
      {!collapsed && <span className="truncate">{label}</span>}
    </Link>
  );

  if (collapsed) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>{link}</TooltipTrigger>
        <TooltipContent side="right">{label}</TooltipContent>
      </Tooltip>
    );
  }

  return link;
}
