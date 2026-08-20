import { Plus, Users } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import { StatusBadge } from "@/components/shared/status-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { customers } from "@/lib/mock-data";
import { formatGHS } from "@/lib/utils";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function CustomersPage() {
  return (
    <AppShell title="Customers" description="Manage your customer relationships" showSearch={false}>
      <PageHeader
        title="Customers"
        description={`${customers.length} customers on record`}
        actions={
          <Button size="sm">
            <Plus />
            Add customer
          </Button>
        }
      />

      <Card>
        <CardContent className="space-y-4 p-5">
          <SearchInput placeholder="Search by name or phone number…" containerClassName="w-full sm:max-w-sm" />

          {customers.length === 0 ? (
            <EmptyState icon={Users} title="No customers yet" description="Customers appear here once you record a sale." />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead className="text-right">Total spent</TableHead>
                  <TableHead className="text-right">Orders</TableHead>
                  <TableHead>Tier</TableHead>
                  <TableHead className="text-right">Last purchase</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {customers.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>{initials(c.name)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium text-foreground">{c.name}</p>
                          {c.email && <p className="text-xs text-muted-foreground">{c.email}</p>}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-data text-muted-foreground">{c.phone}</TableCell>
                    <TableCell className="text-muted-foreground">{c.location}</TableCell>
                    <TableCell className="font-data text-right font-medium text-foreground">
                      {formatGHS(c.totalSpent)}
                    </TableCell>
                    <TableCell className="font-data text-right text-foreground">{c.totalOrders}</TableCell>
                    <TableCell>
                      <StatusBadge status={c.loyaltyTier} />
                    </TableCell>
                    <TableCell className="font-data text-right text-muted-foreground">{c.lastPurchase}</TableCell>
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
