import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { mockProducts, mockProductOptions, mockMediaAssets } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { ArrowLeft, Plus, Trash2, GripVertical, Image as ImageIcon, Upload, X } from 'lucide-react';

const statusColors: Record<string, string> = {
  active: 'bg-success/10 text-success border-success/20',
  draft: 'bg-warning/10 text-warning border-warning/20',
  archived: 'bg-muted text-muted-foreground',
};

const mockVariants = [
  { sku: 'TSH-001-S-BLK', size: 'S', color: 'Black', price: 29.99, compareAt: 39.99, cost: 12.00, stock: 45, barcode: '123456789', status: 'active' },
  { sku: 'TSH-001-M-BLK', size: 'M', color: 'Black', price: 29.99, compareAt: 39.99, cost: 12.00, stock: 32, barcode: '123456790', status: 'active' },
  { sku: 'TSH-001-L-BLK', size: 'L', color: 'Black', price: 29.99, compareAt: 39.99, cost: 12.00, stock: 18, barcode: '123456791', status: 'active' },
  { sku: 'TSH-001-S-WHT', size: 'S', color: 'White', price: 29.99, compareAt: 39.99, cost: 12.00, stock: 0, barcode: '123456792', status: 'draft' },
];

export default function ProductDetail() {
  const { id } = useParams();
  const { currentWorkspace } = useAuth();
  const navigate = useNavigate();
  const slug = currentWorkspace?.slug || '';
  const product = mockProducts.find(p => p.id === id) || mockProducts[0];
  const [selectedMedia, setSelectedMedia] = useState<string[]>(product.media || []);
  const [mediaPickerOpen, setMediaPickerOpen] = useState(false);

  const toggleMedia = (mediaId: string) => {
    setSelectedMedia(prev => prev.includes(mediaId) ? prev.filter(m => m !== mediaId) : [...prev, mediaId]);
  };

  return (
    <div className="p-6 max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => navigate(`/w/${slug}/products`)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-xl font-semibold">{product.name}</h1>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="font-mono text-xs text-muted-foreground">{product.sku}</span>
              <Badge variant="outline" className={statusColors[product.status] + ' capitalize text-xs'}>{product.status}</Badge>
              <Badge variant="secondary" className="text-xs capitalize">{product.type}</Badge>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">Duplicate</Button>
          <Button variant="outline" size="sm" className="text-destructive border-destructive/30 hover:bg-destructive/10">Delete</Button>
          <Button size="sm">Save</Button>
        </div>
      </div>

      <Tabs defaultValue="info">
        <TabsList>
          <TabsTrigger value="info">Info</TabsTrigger>
          {product.type === 'variable' && <TabsTrigger value="variants">Variants</TabsTrigger>}
          <TabsTrigger value="media">Media</TabsTrigger>
          <TabsTrigger value="attributes">Attributes</TabsTrigger>
          {product.type === 'digital' && <TabsTrigger value="digital">Digital</TabsTrigger>}
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="info" className="mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div className="space-y-1.5">
                    <Label className="text-sm">Title</Label>
                    <Input defaultValue={product.name} className="h-9" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm">Description</Label>
                    <Textarea defaultValue={product.description} rows={6} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-base">Pricing</CardTitle></CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-sm">Price</Label>
                      <Input type="number" defaultValue={product.price?.toString()} className="h-9" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-sm">Compare-at price</Label>
                      <Input type="number" defaultValue={product.compareAtPrice?.toString()} className="h-9" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-sm">Cost per item</Label>
                      <Input type="number" defaultValue={product.costPrice?.toString()} className="h-9" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-base">Inventory</CardTitle></CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-sm">SKU</Label>
                      <Input defaultValue={product.sku} className="h-9 font-mono text-sm" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-sm">Barcode</Label>
                      <Input placeholder="123456789" className="h-9 font-mono text-sm" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-base">Status</CardTitle></CardHeader>
                <CardContent>
                  <Select defaultValue={product.status}>
                    <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="archived">Archived</SelectItem>
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-base">Organization</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-1.5">
                    <Label className="text-sm">Category</Label>
                    <Input defaultValue={product.category} className="h-9" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm">Tags</Label>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {product.tags?.map(tag => (
                        <Badge key={tag} variant="secondary" className="text-xs gap-1">{tag}<X className="h-2.5 w-2.5" /></Badge>
                      ))}
                    </div>
                    <Input placeholder="Add tag..." className="h-9" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {product.type === 'variable' && (
          <TabsContent value="variants" className="mt-4 space-y-6">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base">Options</CardTitle>
                    <CardDescription>Options used to generate variants</CardDescription>
                  </div>
                  <Button size="sm" variant="outline" className="gap-1.5"><Plus className="h-3.5 w-3.5" />Add option</Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockProductOptions.slice(0, 2).map(opt => (
                  <div key={opt.id} className="border rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <GripVertical className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">{opt.name}</span>
                      </div>
                      <Button variant="ghost" size="icon" className="h-7 w-7"><Trash2 className="h-3.5 w-3.5" /></Button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {opt.values.slice(0, 4).map(v => (
                        <Badge key={v} variant="secondary" className="text-xs">{v}</Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Variants ({mockVariants.length})</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-6">Variant</TableHead>
                      <TableHead>SKU</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Compare At</TableHead>
                      <TableHead>Cost</TableHead>
                      <TableHead>Stock</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockVariants.map((v, i) => (
                      <TableRow key={i}>
                        <TableCell className="pl-6">
                          <div className="flex gap-1.5">
                            <Badge variant="secondary" className="text-xs">{v.size}</Badge>
                            <Badge variant="secondary" className="text-xs">{v.color}</Badge>
                          </div>
                        </TableCell>
                        <TableCell className="font-mono text-xs">{v.sku}</TableCell>
                        <TableCell>${v.price.toFixed(2)}</TableCell>
                        <TableCell className="text-muted-foreground">${v.compareAt.toFixed(2)}</TableCell>
                        <TableCell className="text-muted-foreground">${v.cost.toFixed(2)}</TableCell>
                        <TableCell>{v.stock}</TableCell>
                        <TableCell><Badge variant="outline" className={statusColors[v.status] + ' capitalize text-xs'}>{v.status}</Badge></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        )}

        <TabsContent value="media" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Media</CardTitle>
                <div className="flex gap-2">
                  <Dialog open={mediaPickerOpen} onOpenChange={setMediaPickerOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" className="gap-1.5"><ImageIcon className="h-3.5 w-3.5" />Add from library</Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader><DialogTitle>Select media</DialogTitle></DialogHeader>
                      <div className="grid grid-cols-4 gap-3 max-h-[400px] overflow-y-auto py-2">
                        {mockMediaAssets.map(asset => (
                          <button
                            key={asset.id}
                            onClick={() => toggleMedia(asset.id)}
                            className={`aspect-square rounded-lg border-2 bg-muted flex flex-col items-center justify-center p-2 transition-colors ${selectedMedia.includes(asset.id) ? 'border-primary bg-primary/5' : 'border-transparent hover:border-muted-foreground/20'}`}
                          >
                            <ImageIcon className="h-8 w-8 text-muted-foreground/30 mb-1" />
                            <span className="text-[10px] text-muted-foreground truncate w-full text-center">{asset.name}</span>
                          </button>
                        ))}
                      </div>
                      <DialogFooter><Button size="sm" onClick={() => setMediaPickerOpen(false)}>Done</Button></DialogFooter>
                    </DialogContent>
                  </Dialog>
                  <Button variant="outline" size="sm" className="gap-1.5"><Upload className="h-3.5 w-3.5" />Upload</Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {selectedMedia.length > 0 ? (
                <div className="grid grid-cols-4 gap-4">
                  {selectedMedia.map(id => {
                    const asset = mockMediaAssets.find(a => a.id === id);
                    if (!asset) return null;
                    return (
                      <div key={id} className="relative group aspect-square rounded-lg border bg-muted flex items-center justify-center">
                        <ImageIcon className="h-10 w-10 text-muted-foreground/30" />
                        <button onClick={() => toggleMedia(id)} className="absolute top-1 right-1 h-5 w-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <X className="h-3 w-3" />
                        </button>
                        <span className="absolute bottom-1 left-1 right-1 text-[10px] text-muted-foreground truncate">{asset.name}</span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="border-2 border-dashed rounded-lg p-8 text-center">
                  <ImageIcon className="h-8 w-8 mx-auto text-muted-foreground/30 mb-2" />
                  <p className="text-sm text-muted-foreground">No media attached</p>
                  <p className="text-xs text-muted-foreground mt-1">Add from library or upload new files</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="attributes" className="mt-4">
          <Card><CardContent className="p-6 text-sm text-muted-foreground">No attributes assigned yet. Assign attributes from the Attributes page.</CardContent></Card>
        </TabsContent>

        {product.type === 'digital' && (
          <TabsContent value="digital" className="mt-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Digital product settings</CardTitle>
                <CardDescription>Configure the downloadable file and access limits</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1.5">
                  <Label className="text-sm">File URL</Label>
                  <Input defaultValue={product.digitalFileUrl || ''} className="h-9" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm">Download limit</Label>
                  <Input type="number" defaultValue={product.downloadLimit?.toString() || ''} className="h-9 w-40" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}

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
