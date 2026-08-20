import { Plus, UserCog } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import { StatusBadge } from "@/components/shared/status-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { staff } from "@/lib/mock-data";
import { formatGHS } from "@/lib/utils";

export default function StaffPage() {
  return (
    <AppShell title="Staff" description="Manage your team and permissions" showSearch={false}>
      <PageHeader
        title="Staff"
        description={`${staff.length} team members`}
        actions={
          <Button size="sm">
            <Plus />
            Add staff member
          </Button>
        }
      />

      <Card>
        <CardContent className="space-y-4 p-5">
          <SearchInput placeholder="Search by name or role…" containerClassName="w-full sm:max-w-sm" />

          {staff.length === 0 ? (
            <EmptyState icon={UserCog} title="No staff added yet" description="Add your team to start assigning sales and permissions." />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Staff member</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead className="text-right">Sales this month</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {staff.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>{s.avatarInitials}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium text-foreground">{s.name}</p>
                          <p className="text-xs text-muted-foreground">{s.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{s.role}</Badge>
                    </TableCell>
                    <TableCell className="font-data text-muted-foreground">{s.phone}</TableCell>
                    <TableCell className="font-data text-muted-foreground">{s.joinedDate}</TableCell>
                    <TableCell className="font-data text-right font-medium text-foreground">
                      {s.salesThisMonth > 0 ? formatGHS(s.salesThisMonth) : "—"}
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
