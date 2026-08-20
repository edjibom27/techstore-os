import { Smartphone } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatGHS } from "@/lib/utils";
import { getStockStatus } from "@/lib/mock-data";
import { StatusBadge } from "./status-badge";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
  selected?: boolean;
}

export function ProductCard({ product, onClick, selected }: ProductCardProps) {
  const status = getStockStatus(product);
  const disabled = status === "Out of Stock";

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "group flex flex-col items-start gap-3 rounded-lg border border-border bg-surface p-3.5 text-left shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-all hover:border-primary/40 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-border disabled:hover:shadow-none",
        selected && "border-primary ring-1 ring-primary"
      )}
    >
      <div className="flex h-20 w-full items-center justify-center rounded-md bg-surface-sunken text-subtle-foreground">
        <Smartphone className="h-7 w-7" strokeWidth={1.5} />
      </div>
      <div className="w-full space-y-1">
        <p className="line-clamp-2 text-sm font-medium leading-snug text-foreground">{product.name}</p>
        <p className="font-data text-xs text-muted-foreground">{product.sku}</p>
      </div>
      <div className="flex w-full items-center justify-between">
        <span className="font-data text-sm font-semibold text-foreground">
          {formatGHS(product.sellingPrice)}
        </span>
        <StatusBadge status={status} className="text-[10px]" />
      </div>
    </button>
  );
}
