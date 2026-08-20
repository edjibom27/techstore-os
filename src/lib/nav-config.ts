import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  ScanLine,
  Receipt,
  Package,
  Boxes,
  Users,
  Truck,
  Wallet,
  BarChart3,
  UserCog,
  Settings,
} from "lucide-react";

export interface NavLeaf {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface NavSection {
  label: string;
  icon?: LucideIcon;
  href?: string;
  items?: NavLeaf[];
}

export const navSections: NavSection[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Sales",
    items: [
      { label: "POS", href: "/pos", icon: ScanLine },
      { label: "Transactions", href: "/transactions", icon: Receipt },
    ],
  },
  {
    label: "Inventory",
    items: [
      { label: "Products", href: "/products", icon: Package },
      { label: "Stock", href: "/stock", icon: Boxes },
    ],
  },
  {
    label: "Customers",
    href: "/customers",
    icon: Users,
  },
  {
    label: "Suppliers",
    href: "/suppliers",
    icon: Truck,
  },
  {
    label: "Expenses",
    href: "/expenses",
    icon: Wallet,
  },
  {
    label: "Reports",
    href: "/reports",
    icon: BarChart3,
  },
  {
    label: "Staff",
    href: "/staff",
    icon: UserCog,
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
  },
];
