import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function SettingsPage() {
  return (
    <AppShell title="Settings" description="Configure your store preferences" showSearch={false}>
      <PageHeader title="Settings" description="Manage store details, preferences and integrations" />

      <Tabs defaultValue="store">
        <TabsList>
          <TabsTrigger value="store">Store</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
        </TabsList>

        <TabsContent value="store" className="max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle>Store information</CardTitle>
              <CardDescription>This appears on receipts and reports.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="storeName">Store name</Label>
                  <Input id="storeName" defaultValue="TechStoreOS — East Legon Branch" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="storePhone">Phone number</Label>
                  <Input id="storePhone" defaultValue="030 274 5510" />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="storeAddress">Store address</Label>
                <Input id="storeAddress" defaultValue="12 Lagos Avenue, East Legon, Accra" />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="currency">Currency</Label>
                  <Select defaultValue="ghs">
                    <SelectTrigger id="currency">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ghs">Ghanaian Cedi (GH₵)</SelectItem>
                      <SelectItem value="usd">US Dollar ($)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="timezone">Time zone</Label>
                  <Select defaultValue="accra">
                    <SelectTrigger id="timezone">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="accra">Accra (GMT)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-4 flex justify-end gap-2">
            <Button variant="outline">Cancel</Button>
            <Button>Save changes</Button>
          </div>
        </TabsContent>

        <TabsContent value="preferences" className="max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle>Inventory preferences</CardTitle>
              <CardDescription>Control how stock alerts and IMEI tracking behave.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <SettingRow
                title="Low stock alerts"
                description="Notify staff when a product falls at or below its minimum stock level."
                defaultChecked
              />
              <Separator />
              <SettingRow
                title="Require IMEI/serial on sale"
                description="Prompt for a serial number when selling products that require tracking."
                defaultChecked
              />
              <Separator />
              <SettingRow
                title="Auto-generate SKU"
                description="Create a SKU automatically when a new product is added without one."
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle>Notification preferences</CardTitle>
              <CardDescription>Choose what you want to be notified about.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <SettingRow title="Daily sales summary" description="Get a summary of sales and profit at the end of each day." defaultChecked />
              <Separator />
              <SettingRow title="Low stock warnings" description="Get notified as soon as an item crosses its minimum stock level." defaultChecked />
              <Separator />
              <SettingRow title="Staff activity" description="Get notified when staff record large or unusual transactions." />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle>Subscription</CardTitle>
              <CardDescription>You&apos;re currently on the Growth plan.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Billing and payment integrations will be available once TechStoreOS is connected to a
                backend.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </AppShell>
  );
}

function SettingRow({
  title,
  description,
  defaultChecked,
}: {
  title: string;
  description: string;
  defaultChecked?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-foreground">{title}</p>
        <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
      </div>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}
