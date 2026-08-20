import { AlertTriangle, Receipt, TrendingUp, Wallet } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { StatCard } from "@/components/shared/stat-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { SalesChart } from "@/components/shared/sales-chart";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  kpiSummary,
  salesOverview,
  transactions,
  topSellingProducts,
  getLowStockProducts,
} from "@/lib/mock-data";
import { formatGHS } from "@/lib/utils";

function formatTime(iso: string) {
  return new Date(iso).toLocaleString("en-GH", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function DashboardPage() {
  const lowStock = getLowStockProducts();
  const recentTransactions = transactions.slice(0, 6);

  return (
    <AppShell title="Dashboard" description="Here's what's happening at your store today.">
      <PageHeader
        title="Welcome back, Kwabena"
        description="Tuesday, 19 August 2026"
        actions={
          <>
            <Button variant="outline" size="sm">
              Export report
            </Button>
            <Button size="sm">New sale</Button>
          </>
        }
      />

      {/* KPI cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Today's Sales"
          value={formatGHS(kpiSummary.todaysSales)}
          change={kpiSummary.todaysSalesChange}
          icon={TrendingUp}
          tone="default"
        />
        <StatCard
          label="Today's Profit"
          value={formatGHS(kpiSummary.todaysProfit)}
          change={kpiSummary.todaysProfitChange}
          icon={Wallet}
          tone="success"
        />
        <StatCard
          label="Transactions"
          value={String(kpiSummary.transactionsCount)}
          change={kpiSummary.transactionsChange}
          icon={Receipt}
          tone="default"
        />
        <StatCard
          label="Low Stock"
          value={String(kpiSummary.lowStockCount)}
          changeLabel="items need reordering"
          icon={AlertTriangle}
          tone="warning"
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-3">
        {/* Sales overview */}
        <Card className="xl:col-span-2">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Sales Overview</CardTitle>
              <CardDescription>Sales and profit performance, last 7 days</CardDescription>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-primary" /> Sales
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-success" /> Profit
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <SalesChart data={salesOverview} />
          </CardContent>
        </Card>

        {/* Top selling products */}
        <Card>
          <CardHeader>
            <CardTitle>Top Selling Products</CardTitle>
            <CardDescription>By units sold this week</CardDescription>
          </CardHeader>
          <CardContent className="space-y-1">
            {topSellingProducts.map((entry, i) => (
              <div
                key={entry.product.id}
                className="flex items-center gap-3 rounded-md px-1.5 py-2 transition-colors hover:bg-surface-sunken"
              >
                <span className="font-data flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-surface-sunken text-xs font-medium text-muted-foreground">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{entry.product.name}</p>
                  <p className="text-xs text-muted-foreground">{entry.unitsSold} units sold</p>
                </div>
                <p className="font-data shrink-0 text-sm font-semibold text-foreground">
                  {formatGHS(entry.revenue)}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        {/* Recent transactions */}
        <Card className="xl:col-span-2">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Latest sales across all channels</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <a href="/transactions">View all</a>
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Transaction</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead className="hidden md:table-cell">Payment</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="hidden sm:table-cell">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentTransactions.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell>
                      <p className="font-data text-sm font-medium text-foreground">{t.id}</p>
                      <p className="truncate text-xs text-muted-foreground">{t.productSummary}</p>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm text-foreground">{t.customerName}</p>
                      <p className="font-data text-xs text-muted-foreground">{formatTime(t.date)}</p>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <span className="text-sm text-muted-foreground">{t.paymentMethod}</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="font-data text-sm font-semibold text-foreground">
                        {formatGHS(t.amount)}
                      </span>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <StatusBadge status={t.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Low stock */}
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Low Stock</CardTitle>
              <CardDescription>Approaching minimum stock level</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <a href="/stock">View all</a>
            </Button>
          </CardHeader>
          <CardContent className="space-y-1">
            {lowStock.slice(0, 6).map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between gap-3 rounded-md px-1.5 py-2 transition-colors hover:bg-surface-sunken"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{p.name}</p>
                  <p className="font-data text-xs text-muted-foreground">
                    {p.stockQty} left · min {p.minStock}
                  </p>
                </div>
                <StatusBadge status={p.stockQty <= 0 ? "Out of Stock" : "Low Stock"} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
