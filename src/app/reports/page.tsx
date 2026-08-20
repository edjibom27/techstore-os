import { Download, TrendingUp, Wallet, Receipt, Package } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { SalesChart } from "@/components/shared/sales-chart";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { salesOverview, topSellingProducts, expenses } from "@/lib/mock-data";
import { formatGHS } from "@/lib/utils";

export default function ReportsPage() {
  const totalSales = salesOverview.reduce((s, d) => s + d.sales, 0);
  const totalProfit = salesOverview.reduce((s, d) => s + d.profit, 0);
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
  const margin = ((totalProfit / totalSales) * 100).toFixed(1);

  const categoryBreakdown = [
    { category: "Smartphones", value: 62, color: "bg-primary" },
    { category: "Laptops", value: 18, color: "bg-success" },
    { category: "Audio", value: 11, color: "bg-warning" },
    { category: "Accessories", value: 9, color: "bg-danger" },
  ];

  return (
    <AppShell title="Reports" description="Business performance at a glance" showSearch={false}>
      <PageHeader
        title="Reports"
        description="Last 7 days · 13 – 19 Aug 2026"
        actions={
          <>
            <Select defaultValue="7d">
              <SelectTrigger className="w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last quarter</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <Download />
              Export PDF
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Gross sales" value={formatGHS(totalSales)} icon={TrendingUp} />
        <StatCard label="Net profit" value={formatGHS(totalProfit)} icon={Wallet} tone="success" />
        <StatCard label="Total expenses" value={formatGHS(totalExpenses)} icon={Receipt} tone="danger" />
        <StatCard label="Profit margin" value={`${margin}%`} icon={Package} tone="default" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Sales &amp; Profit Trend</CardTitle>
            <CardDescription>Daily performance over the selected period</CardDescription>
          </CardHeader>
          <CardContent>
            <SalesChart data={salesOverview} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sales by Category</CardTitle>
            <CardDescription>Share of total revenue</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {categoryBreakdown.map((c) => (
              <div key={c.category}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="text-foreground">{c.category}</span>
                  <span className="font-data text-muted-foreground">{c.value}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-surface-sunken">
                  <div className={`h-full rounded-full ${c.color}`} style={{ width: `${c.value}%` }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle>Top Products by Revenue</CardTitle>
          <CardDescription>Best performers this period</CardDescription>
        </CardHeader>
        <CardContent className="space-y-1">
          {topSellingProducts.map((entry, i) => (
            <div key={entry.product.id} className="flex items-center gap-3 rounded-md px-1.5 py-2.5 hover:bg-surface-sunken">
              <span className="font-data flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-surface-sunken text-xs font-medium text-muted-foreground">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground">{entry.product.name}</p>
                <div className="mt-0.5 flex items-center gap-2">
                  <Badge variant="secondary">{entry.product.category}</Badge>
                  <span className="text-xs text-muted-foreground">{entry.unitsSold} units</span>
                </div>
              </div>
              <p className="font-data shrink-0 text-sm font-semibold text-foreground">{formatGHS(entry.revenue)}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </AppShell>
  );
}
