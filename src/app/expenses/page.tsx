import { Plus, Wallet } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { EmptyState } from "@/components/shared/empty-state";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { expenses } from "@/lib/mock-data";
import { formatGHS } from "@/lib/utils";

export default function ExpensesPage() {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const thisMonthCount = expenses.length;
  const largest = expenses.reduce((max, e) => (e.amount > max.amount ? e : max), expenses[0]);

  return (
    <AppShell title="Expenses" description="Track operating costs" showSearch={false}>
      <PageHeader
        title="Expenses"
        description="August 2026"
        actions={
          <Button size="sm">
            <Plus />
            Record expense
          </Button>
        }
      />

      <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total expenses" value={formatGHS(total)} icon={Wallet} tone="danger" />
        <StatCard label="Entries this month" value={String(thisMonthCount)} icon={Wallet} tone="default" />
        <StatCard label="Largest expense" value={formatGHS(largest.amount)} icon={Wallet} tone="warning" />
      </div>

      <Card>
        <CardContent className="p-0">
          {expenses.length === 0 ? (
            <EmptyState icon={Wallet} title="No expenses recorded" description="Record your first expense to start tracking costs." className="border-0 p-8" />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Expense</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Payment method</TableHead>
                  <TableHead>Recorded by</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="text-right">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {expenses.map((e) => (
                  <TableRow key={e.id}>
                    <TableCell>
                      <p className="text-sm font-medium text-foreground">{e.title}</p>
                      {e.notes && <p className="text-xs text-muted-foreground">{e.notes}</p>}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{e.category}</Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{e.paymentMethod}</TableCell>
                    <TableCell className="text-muted-foreground">{e.recordedBy}</TableCell>
                    <TableCell className="font-data text-right font-medium text-foreground">
                      {formatGHS(e.amount)}
                    </TableCell>
                    <TableCell className="font-data text-right text-muted-foreground">{e.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </AppShell>
  );
}
