import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { mockProducts } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowLeft } from 'lucide-react';

const statusColors: Record<string, string> = {
  active: 'bg-success/10 text-success border-success/20',
  draft: 'bg-warning/10 text-warning border-warning/20',
  archived: 'bg-muted text-muted-foreground',
};

const mockVariants = [
  { sku: 'TSH-001-S-BLK', price: 29.99, compareAt: 39.99, cost: 12.00, stock: 45, barcode: '123456789', status: 'active' },
  { sku: 'TSH-001-M-BLK', price: 29.99, compareAt: 39.99, cost: 12.00, stock: 32, barcode: '123456790', status: 'active' },
  { sku: 'TSH-001-L-BLK', price: 29.99, compareAt: 39.99, cost: 12.00, stock: 18, barcode: '123456791', status: 'active' },
  { sku: 'TSH-001-S-WHT', price: 29.99, compareAt: 39.99, cost: 12.00, stock: 0, barcode: '123456792', status: 'draft' },
];

export default function ProductDetail() {
  const { id } = useParams();
  const { currentWorkspace } = useAuth();
  const navigate = useNavigate();
  const slug = currentWorkspace?.slug || '';
  const product = mockProducts.find(p => p.id === id) || mockProducts[0];

  return (
    <div className="p-6 max-w-5xl">
      <Button variant="ghost" size="sm" className="mb-4 -ml-2" onClick={() => navigate(`/w/${slug}/products`)}>
        <ArrowLeft className="h-4 w-4 mr-1.5" />Products
      </Button>

      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold">{product.name}</h1>
          <div className="flex items-center gap-2 mt-1">
            <span className="font-mono text-xs text-muted-foreground">{product.sku}</span>
            <Badge variant="outline" className={statusColors[product.status] + ' capitalize text-xs'}>{product.status}</Badge>
            <Badge variant="secondary" className="text-xs capitalize">{product.type}</Badge>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">Duplicate</Button>
          <Button size="sm">Save</Button>
        </div>
      </div>

      <Tabs defaultValue="info">
        <TabsList>
          <TabsTrigger value="info">Info</TabsTrigger>
          <TabsTrigger value="variants">Variants</TabsTrigger>
          <TabsTrigger value="attributes">Attributes</TabsTrigger>
          <TabsTrigger value="media">Media</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="info" className="mt-4">
          <Card>
            <CardContent className="p-4 grid grid-cols-2 gap-4 text-sm">
              <div><p className="text-muted-foreground">Name</p><p className="font-medium">{product.name}</p></div>
              <div><p className="text-muted-foreground">SKU</p><p className="font-mono">{product.sku}</p></div>
              <div><p className="text-muted-foreground">Category</p><p>{product.category}</p></div>
              <div><p className="text-muted-foreground">Price</p><p>${product.price?.toFixed(2)}</p></div>
              <div className="col-span-2"><p className="text-muted-foreground">Description</p><p>{product.description || 'No description provided.'}</p></div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="variants" className="mt-4">
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>SKU</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Compare At</TableHead>
                  <TableHead>Cost</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Barcode</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockVariants.map((v, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-mono text-xs">{v.sku}</TableCell>
                    <TableCell>${v.price.toFixed(2)}</TableCell>
                    <TableCell className="text-muted-foreground">${v.compareAt.toFixed(2)}</TableCell>
                    <TableCell className="text-muted-foreground">${v.cost.toFixed(2)}</TableCell>
                    <TableCell>{v.stock}</TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">{v.barcode}</TableCell>
                    <TableCell><Badge variant="outline" className={statusColors[v.status] + ' capitalize text-xs'}>{v.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="attributes" className="mt-4">
          <Card><CardContent className="p-4 text-sm text-muted-foreground">No attributes assigned yet.</CardContent></Card>
        </TabsContent>

        <TabsContent value="media" className="mt-4">
          <Card><CardContent className="p-4 text-sm text-muted-foreground">No media attached. Drag and drop files or browse from the media library.</CardContent></Card>
        </TabsContent>

        <TabsContent value="history" className="mt-4">
          <Card>
            <CardContent className="p-4 space-y-2 text-sm">
              <div className="flex justify-between py-1 border-b"><span>Product created</span><span className="text-muted-foreground">2026-01-15</span></div>
              <div className="flex justify-between py-1 border-b"><span>Status changed to active</span><span className="text-muted-foreground">2026-02-01</span></div>
              <div className="flex justify-between py-1"><span>Price updated</span><span className="text-muted-foreground">2026-03-07</span></div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
