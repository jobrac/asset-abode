import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShoppingBag, Globe, Package } from 'lucide-react';

const channels = [
  { name: 'Shopify', description: 'Sync products with your Shopify store', icon: ShoppingBag },
  { name: 'WooCommerce', description: 'Push product data to WooCommerce', icon: Globe },
  { name: 'Amazon', description: 'Manage Amazon product listings', icon: Package },
];

export default function ChannelsPage() {
  return (
    <div className="p-6 max-w-3xl">
      <div className="mb-6">
        <h1 className="text-xl font-semibold">Channels</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Publish products to sales channels</p>
      </div>

      <Card className="mb-6">
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground text-sm">Channel integrations coming soon</p>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {channels.map(ch => (
          <Card key={ch.name} className="opacity-60">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                <ch.icon className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <CardTitle className="text-sm">{ch.name}</CardTitle>
                <p className="text-xs text-muted-foreground">{ch.description}</p>
              </div>
              <Badge variant="secondary" className="text-xs">Coming soon</Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
