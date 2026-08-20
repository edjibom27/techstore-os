import { Plus, Truck } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import { StatusBadge } from "@/components/shared/status-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { suppliers } from "@/lib/mock-data";
import { formatGHS } from "@/lib/utils";

export default function SuppliersPage() {
  return (
    <AppShell title="Suppliers" description="Manage supplier relationships and orders" showSearch={false}>
      <PageHeader
        title="Suppliers"
        description={`${suppliers.length} suppliers on record`}
        actions={
          <Button size="sm">
            <Plus />
            Add supplier
          </Button>
        }
      />

      <Card>
        <CardContent className="space-y-4 p-5">
          <SearchInput placeholder="Search by supplier or contact name…" containerClassName="w-full sm:max-w-sm" />

          {suppliers.length === 0 ? (
            <EmptyState icon={Truck} title="No suppliers yet" description="Add a supplier to start tracking purchase orders." />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Supplier</TableHead>
                  <TableHead>Contact person</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead className="text-right">Products supplied</TableHead>
                  <TableHead className="text-right">Amount owed</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {suppliers.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="font-medium text-foreground">{s.name}</TableCell>
                    <TableCell className="text-muted-foreground">{s.contactPerson}</TableCell>
                    <TableCell className="font-data text-muted-foreground">{s.phone}</TableCell>
                    <TableCell className="text-muted-foreground">{s.location}</TableCell>
                    <TableCell className="font-data text-right text-foreground">{s.productsSupplied}</TableCell>
                    <TableCell className="font-data text-right font-medium text-foreground">
                      {s.totalOwed > 0 ? formatGHS(s.totalOwed) : "—"}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={s.status} />
                    </TableCell>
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
