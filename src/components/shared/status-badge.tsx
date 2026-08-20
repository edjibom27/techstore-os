import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Tone = "success" | "warning" | "danger" | "secondary" | "default";

const STATUS_TONE: Record<string, Tone> = {
  Completed: "success",
  "In Stock": "success",
  Active: "success",
  Paid: "success",
  Gold: "success",

  Pending: "warning",
  "Low Stock": "warning",
  "On Leave": "warning",
  Silver: "warning",

  Refunded: "secondary",
  Standard: "secondary",
  Inactive: "secondary",

  Failed: "danger",
  "Out of Stock": "danger",
};

const DOT_TONE: Record<Tone, string> = {
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  secondary: "bg-subtle-foreground",
  default: "bg-primary",
};

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  const tone = STATUS_TONE[status] ?? "default";
  return (
    <Badge variant={tone} className={cn("font-medium", className)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", DOT_TONE[tone])} />
      {status}
    </Badge>
  );
}
