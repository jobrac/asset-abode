import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function AccountBilling() {
  return (
    <div className="p-6 max-w-3xl">
      <div className="mb-6">
        <h1 className="text-xl font-semibold">Billing</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Manage your subscription and billing</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base">Current Plan</CardTitle>
              <CardDescription>Your organization's subscription</CardDescription>
            </div>
            <Badge className="bg-primary text-primary-foreground">Pro</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Workspaces</p>
              <p className="font-medium">Unlimited</p>
            </div>
            <div>
              <p className="text-muted-foreground">Members</p>
              <p className="font-medium">Unlimited</p>
            </div>
            <div>
              <p className="text-muted-foreground">Products</p>
              <p className="font-medium">Unlimited</p>
            </div>
            <div>
              <p className="text-muted-foreground">API Calls</p>
              <p className="font-medium">Unlimited</p>
            </div>
          </div>
          <Button variant="outline" size="sm">Manage subscription</Button>
        </CardContent>
      </Card>
    </div>
  );
}
