"use client";

import * as React from "react";
import { Minus, Plus, ScanLine, Trash2 } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { ProductCard } from "@/components/shared/product-card";
import { SearchInput } from "@/components/shared/search-input";
import { EmptyState } from "@/components/shared/empty-state";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { products } from "@/lib/mock-data";
import type { Product, PaymentMethod } from "@/lib/types";
import { formatGHS } from "@/lib/utils";

const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];

interface CartLine {
  product: Product;
  quantity: number;
}

export default function POSPage() {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("All");
  const [cart, setCart] = React.useState<CartLine[]>([]);
  const [paymentMethod, setPaymentMethod] = React.useState<PaymentMethod>("Cash");

  const filtered = products.filter((p) => {
    const matchesQuery =
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.sku.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "All" || p.category === category;
    return matchesQuery && matchesCategory;
  });

  function addToCart(product: Product) {
    setCart((prev) => {
      const existing = prev.find((l) => l.product.id === product.id);
      if (existing) {
        return prev.map((l) =>
          l.product.id === product.id ? { ...l, quantity: Math.min(l.quantity + 1, product.stockQty) } : l
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }

  function updateQuantity(id: string, delta: number) {
    setCart((prev) =>
      prev
        .map((l) =>
          l.product.id === id
            ? { ...l, quantity: Math.max(0, Math.min(l.quantity + delta, l.product.stockQty)) }
            : l
        )
        .filter((l) => l.quantity > 0)
    );
  }

  function removeLine(id: string) {
    setCart((prev) => prev.filter((l) => l.product.id !== id));
  }

  const subtotal = cart.reduce((sum, l) => sum + l.product.sellingPrice * l.quantity, 0);
  const tax = subtotal * 0.03; // NHIL/COVID levy-style placeholder rate
  const total = subtotal + tax;

  return (
    <AppShell title="Point of Sale" description="Ring up a new sale" showSearch={false}>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_380px]">
        {/* Product picker */}
        <div>
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <SearchInput
              placeholder="Search by product name or SKU…"
              containerClassName="w-full sm:max-w-sm"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Button variant="outline" size="sm" className="w-full shrink-0 sm:w-auto">
              <ScanLine />
              Scan barcode
            </Button>
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  category === c
                    ? "border-primary bg-primary-tint text-primary"
                    : "border-border text-muted-foreground hover:bg-surface-sunken"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <EmptyState icon={ScanLine} title="No products found" description="Try a different search term or category." />
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} onClick={() => addToCart(p)} />
              ))}
            </div>
          )}
        </div>

        {/* Cart */}
        <Card className="h-fit xl:sticky xl:top-[88px]">
          <CardHeader>
            <CardTitle>Current Sale</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {cart.length === 0 ? (
              <EmptyState
                icon={ScanLine}
                title="Cart is empty"
                description="Tap a product on the left to add it to this sale."
                className="border-0 py-8"
              />
            ) : (
              <div className="max-h-[340px] space-y-3 overflow-y-auto scrollbar-thin pr-1">
                {cart.map((line) => (
                  <div key={line.product.id} className="flex items-start gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-foreground">{line.product.name}</p>
                      <p className="font-data text-xs text-muted-foreground">
                        {formatGHS(line.product.sellingPrice)} each
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => updateQuantity(line.product.id, -1)}
                        className="flex h-6 w-6 items-center justify-center rounded-md border border-border text-muted-foreground hover:bg-surface-sunken"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="font-data w-5 text-center text-sm">{line.quantity}</span>
                      <button
                        onClick={() => updateQuantity(line.product.id, 1)}
                        className="flex h-6 w-6 items-center justify-center rounded-md border border-border text-muted-foreground hover:bg-surface-sunken"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeLine(line.product.id)}
                      className="text-subtle-foreground hover:text-danger"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <Separator />

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-data text-foreground">{formatGHS(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Levies (3%)</span>
                <span className="font-data text-foreground">{formatGHS(tax)}</span>
              </div>
              <div className="flex items-center justify-between pt-1 text-base font-semibold">
                <span className="text-foreground">Total</span>
                <span className="font-data text-foreground">{formatGHS(total)}</span>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">Payment method</label>
              <Select value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as PaymentMethod)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Cash">Cash</SelectItem>
                  <SelectItem value="Mobile Money">Mobile Money</SelectItem>
                  <SelectItem value="Card">Card</SelectItem>
                  <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                  <SelectItem value="Credit">Credit</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button className="w-full" size="lg" disabled={cart.length === 0}>
              Charge {cart.length > 0 ? formatGHS(total) : ""}
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
