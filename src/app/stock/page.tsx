import { ArrowDownLeft, ArrowUpRight, Boxes, RefreshCcw } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { products, stockMovements, getLowStockProducts, getStockStatus } from "@/lib/mock-data";

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-GH", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const movementIcon = {
  "Stock In": ArrowDownLeft,
  "Stock Out": ArrowUpRight,
  Adjustment: RefreshCcw,
  Return: ArrowDownLeft,
};

export default function StockPage() {
  const lowStock = getLowStockProducts();

  return (
    <AppShell title="Stock" description="Track stock levels and movement" showSearch={false}>
      <PageHeader
        title="Stock Management"
        description="Monitor stock levels and recent movements"
        actions={<Button size="sm">Record stock movement</Button>}
      />

      <Tabs defaultValue="levels">
        <TabsList>
          <TabsTrigger value="levels">Stock levels</TabsTrigger>
          <TabsTrigger value="movements">Movements</TabsTrigger>
        </TabsList>

        <TabsContent value="levels">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead className="text-right">Current stock</TableHead>
                    <TableHead className="text-right">Minimum stock</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Last updated</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-medium text-foreground">{p.name}</TableCell>
                      <TableCell className="font-data text-muted-foreground">{p.sku}</TableCell>
                      <TableCell className="font-data text-right text-foreground">{p.stockQty}</TableCell>
                      <TableCell className="font-data text-right text-muted-foreground">{p.minStock}</TableCell>
                      <TableCell>
                        <StatusBadge status={getStockStatus(p)} />
                      </TableCell>
                      <TableCell className="font-data text-right text-muted-foreground">
                        {formatDate(p.updatedAt)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="movements">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Quantity</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Staff</TableHead>
                    <TableHead className="text-right">Date &amp; time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {stockMovements.map((m) => {
                    const Icon = movementIcon[m.type];
                    return (
                      <TableRow key={m.id}>
                        <TableCell className="font-medium text-foreground">{m.productName}</TableCell>
                        <TableCell>
                          <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Icon
                              className={`h-3.5 w-3.5 ${
                                m.type === "Stock In" || m.type === "Return" ? "text-success" : "text-danger"
                              }`}
                            />
                            {m.type}
                          </span>
                        </TableCell>
                        <TableCell className="font-data text-right text-foreground">
                          {m.quantity > 0 ? `+${m.quantity}` : m.quantity}
                        </TableCell>
                        <TableCell className="text-muted-foreground">{m.reason}</TableCell>
                        <TableCell className="text-muted-foreground">{m.staffName}</TableCell>
                        <TableCell className="font-data text-right text-muted-foreground">
                          {formatDate(m.date)}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Boxes className="h-4 w-4 text-warning" />
            Items needing reorder
          </CardTitle>
          <CardDescription>{lowStock.length} products at or below minimum stock</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {lowStock.map((p) => (
            <div key={p.id} className="flex items-center justify-between rounded-lg border border-border p-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">{p.name}</p>
                <p className="font-data text-xs text-muted-foreground">
                  {p.stockQty} / {p.minStock} min
                </p>
              </div>
              <StatusBadge status={p.stockQty <= 0 ? "Out of Stock" : "Low Stock"} />
            </div>
          ))}
        </CardContent>
      </Card>
    </AppShell>
  );
}
