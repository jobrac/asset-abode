import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { mockProductOptions, mockCategories, mockMediaAssets, type ProductOption } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { ArrowLeft, Plus, X, GripVertical, Image as ImageIcon, Upload, Trash2, Link, Download } from 'lucide-react';

interface SelectedOption {
  optionId: string;
  name: string;
  selectedValues: string[];
}

interface GeneratedVariant {
  id: string;
  combination: Record<string, string>;
  sku: string;
  price: string;
  compareAtPrice: string;
  costPrice: string;
  stock: string;
  barcode: string;
  enabled: boolean;
}

export default function ProductCreate() {
  const { currentWorkspace } = useAuth();
  const navigate = useNavigate();
  const slug = currentWorkspace?.slug || '';

  // Basic info
  const [name, setName] = useState('');
  const [productSlug, setProductSlug] = useState('');
  const [type, setType] = useState<'simple' | 'variable' | 'digital'>('simple');
  const [status, setStatus] = useState('draft');
  const [description, setDescription] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [sku, setSku] = useState('');
  const [price, setPrice] = useState('');
  const [compareAtPrice, setCompareAtPrice] = useState('');
  const [costPrice, setCostPrice] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState('');
  const [weight, setWeight] = useState('');

  // Digital fields
  const [digitalFileUrl, setDigitalFileUrl] = useState('');
  const [downloadLimit, setDownloadLimit] = useState('');

  // Media
  const [selectedMedia, setSelectedMedia] = useState<string[]>([]);
  const [mediaPickerOpen, setMediaPickerOpen] = useState(false);

  // Options & Variants
  const [selectedOptions, setSelectedOptions] = useState<SelectedOption[]>([]);
  const [optionPickerOpen, setOptionPickerOpen] = useState(false);

  const handleNameChange = (val: string) => {
    setName(val);
    setProductSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
  };

  // Generate variants from selected options
  const generatedVariants = useMemo(() => {
    if (selectedOptions.length === 0) return [];
    const valueSets = selectedOptions.map(o => o.selectedValues);
    const combinations: Record<string, string>[] = [];

    function combine(current: Record<string, string>, depth: number) {
      if (depth === valueSets.length) {
        combinations.push({ ...current });
        return;
      }
      const optName = selectedOptions[depth].name;
      for (const val of valueSets[depth]) {
        current[optName] = val;
        combine(current, depth + 1);
      }
    }
    combine({}, 0);

    return combinations.map((combo, i) => ({
      id: `v${i}`,
      combination: combo,
      sku: `${sku || 'SKU'}-${Object.values(combo).map(v => v.substring(0, 3).toUpperCase()).join('-')}`,
      price: price || '0.00',
      compareAtPrice: compareAtPrice || '',
      costPrice: costPrice || '',
      stock: '0',
      barcode: '',
      enabled: true,
    }));
  }, [selectedOptions, sku, price, compareAtPrice, costPrice]);

  const addOption = (option: ProductOption) => {
    if (selectedOptions.find(o => o.optionId === option.id)) return;
    setSelectedOptions([...selectedOptions, { optionId: option.id, name: option.name, selectedValues: option.values.slice(0, 3) }]);
  };

  const removeOption = (optionId: string) => {
    setSelectedOptions(selectedOptions.filter(o => o.optionId !== optionId));
  };

  const toggleOptionValue = (optionId: string, value: string) => {
    setSelectedOptions(selectedOptions.map(o => {
      if (o.optionId !== optionId) return o;
      const has = o.selectedValues.includes(value);
      return {
        ...o,
        selectedValues: has ? o.selectedValues.filter(v => v !== value) : [...o.selectedValues, value],
      };
    }));
  };

  const toggleMedia = (id: string) => {
    setSelectedMedia(prev => prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]);
  };

  const flatCategories = useMemo(() => {
    const result: { id: string; name: string; depth: number }[] = [];
    function flatten(cats: typeof mockCategories, depth: number) {
      for (const c of cats) {
        result.push({ id: c.id, name: c.name, depth });
        if (c.children) flatten(c.children, depth + 1);
      }
    }
    flatten(mockCategories, 0);
    return result;
  }, []);

  const availableOptions = mockProductOptions.filter(o => !selectedOptions.find(s => s.optionId === o.id));

  return (
    <div className="p-6 max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => navigate(`/w/${slug}/products`)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-xl font-semibold">Add product</h1>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => navigate(`/w/${slug}/products`)}>Discard</Button>
          <Button size="sm">Save product</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column - main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title & Description */}
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="space-y-1.5">
                <Label className="text-sm">Title</Label>
                <Input value={name} onChange={e => handleNameChange(e.target.value)} placeholder="Short sleeve t-shirt" className="h-9" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm">Description</Label>
                <Textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Add a description for your product..." rows={6} />
              </div>
            </CardContent>
          </Card>

          {/* Media */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Media</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedMedia.length > 0 && (
                <div className="grid grid-cols-4 gap-3 mb-4">
                  {selectedMedia.map(id => {
                    const asset = mockMediaAssets.find(a => a.id === id);
                    if (!asset) return null;
                    return (
                      <div key={id} className="relative group aspect-square rounded-lg border bg-muted flex items-center justify-center overflow-hidden">
                        <ImageIcon className="h-8 w-8 text-muted-foreground/30" />
                        <button
                          onClick={() => toggleMedia(id)}
                          className="absolute top-1 right-1 h-5 w-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="h-3 w-3" />
                        </button>
                        <span className="absolute bottom-1 left-1 right-1 text-[10px] text-muted-foreground truncate">{asset.name}</span>
                      </div>
                    );
                  })}
                </div>
              )}
              <div className="flex gap-2">
                <Dialog open={mediaPickerOpen} onOpenChange={setMediaPickerOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm" className="gap-1.5">
                      <ImageIcon className="h-3.5 w-3.5" />Add from library
                    </Button>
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
                    <DialogFooter>
                      <Button size="sm" onClick={() => setMediaPickerOpen(false)}>Done</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
                <Button variant="outline" size="sm" className="gap-1.5">
                  <Upload className="h-3.5 w-3.5" />Upload new
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Pricing */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Pricing</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-sm">Price</Label>
                  <Input type="number" value={price} onChange={e => setPrice(e.target.value)} placeholder="0.00" className="h-9" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm">Compare-at price</Label>
                  <Input type="number" value={compareAtPrice} onChange={e => setCompareAtPrice(e.target.value)} placeholder="0.00" className="h-9" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm">Cost per item</Label>
                  <Input type="number" value={costPrice} onChange={e => setCostPrice(e.target.value)} placeholder="0.00" className="h-9" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Inventory - only for physical */}
          {type !== 'digital' && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Inventory</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-sm">SKU (Stock Keeping Unit)</Label>
                    <Input value={sku} onChange={e => setSku(e.target.value)} placeholder="TSH-001" className="h-9 font-mono text-sm" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm">Barcode</Label>
                    <Input placeholder="123456789" className="h-9 font-mono text-sm" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Shipping - only for physical */}
          {type !== 'digital' && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Shipping</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 mb-4">
                  <Checkbox id="physical" defaultChecked />
                  <Label htmlFor="physical" className="text-sm">This is a physical product</Label>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm">Weight (kg)</Label>
                  <Input type="number" value={weight} onChange={e => setWeight(e.target.value)} placeholder="0.0" className="h-9 w-40" />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Digital product fields */}
          {type === 'digital' && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Digital product</CardTitle>
                <CardDescription>Digital products don't require shipping and have no inventory tracking.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1.5">
                  <Label className="text-sm">File URL</Label>
                  <div className="flex gap-2">
                    <Input value={digitalFileUrl} onChange={e => setDigitalFileUrl(e.target.value)} placeholder="https://example.com/file.zip" className="h-9 flex-1" />
                    <Button variant="outline" size="sm" className="gap-1.5 shrink-0"><Upload className="h-3.5 w-3.5" />Upload</Button>
                  </div>
                  <p className="text-xs text-muted-foreground">Link to the downloadable file customers will receive</p>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm">Download limit</Label>
                  <Input type="number" value={downloadLimit} onChange={e => setDownloadLimit(e.target.value)} placeholder="Unlimited" className="h-9 w-40" />
                  <p className="text-xs text-muted-foreground">Leave empty for unlimited downloads</p>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm">SKU</Label>
                  <Input value={sku} onChange={e => setSku(e.target.value)} placeholder="DIG-001" className="h-9 font-mono text-sm w-48" />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Options & Variants - only for variable */}
          {type === 'variable' && (
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base">Options</CardTitle>
                    <CardDescription>Select workspace-level options to generate variants</CardDescription>
                  </div>
                  <Dialog open={optionPickerOpen} onOpenChange={setOptionPickerOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline" className="gap-1.5" disabled={availableOptions.length === 0}>
                        <Plus className="h-3.5 w-3.5" />Add option
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader><DialogTitle>Add option</DialogTitle></DialogHeader>
                      <p className="text-sm text-muted-foreground mb-3">Select from workspace-level options. Manage options in Settings → Options.</p>
                      <div className="space-y-2">
                        {availableOptions.map(opt => (
                          <button
                            key={opt.id}
                            onClick={() => { addOption(opt); setOptionPickerOpen(false); }}
                            className="w-full flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors text-left"
                          >
                            <div>
                              <p className="text-sm font-medium">{opt.name}</p>
                              <p className="text-xs text-muted-foreground">{opt.values.length} values: {opt.values.slice(0, 4).join(', ')}{opt.values.length > 4 ? '...' : ''}</p>
                            </div>
                            <Plus className="h-4 w-4 text-muted-foreground" />
                          </button>
                        ))}
                        {availableOptions.length === 0 && (
                          <p className="text-sm text-muted-foreground text-center py-4">All options have been added</p>
                        )}
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedOptions.length === 0 && (
                  <div className="text-center py-6 text-sm text-muted-foreground border-2 border-dashed rounded-lg">
                    <p className="mb-1">No options selected</p>
                    <p className="text-xs">Add options like Size, Color, or Material to generate variants</p>
                  </div>
                )}
                {selectedOptions.map(opt => {
                  const fullOption = mockProductOptions.find(o => o.id === opt.optionId);
                  return (
                    <div key={opt.optionId} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                          <span className="text-sm font-medium">{opt.name}</span>
                        </div>
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => removeOption(opt.optionId)}>
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {fullOption?.values.map(val => (
                          <button
                            key={val}
                            onClick={() => toggleOptionValue(opt.optionId, val)}
                            className={`px-3 py-1 rounded-full text-xs border transition-colors ${
                              opt.selectedValues.includes(val)
                                ? 'bg-primary text-primary-foreground border-primary'
                                : 'bg-muted/50 text-muted-foreground border-border hover:border-foreground/30'
                            }`}
                          >
                            {val}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          )}

          {/* Generated Variants */}
          {type === 'variable' && generatedVariants.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base">Variants</CardTitle>
                    <CardDescription>{generatedVariants.length} variants generated</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="border-t">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="pl-6">Variant</TableHead>
                        <TableHead>SKU</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Stock</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {generatedVariants.slice(0, 20).map(v => (
                        <TableRow key={v.id}>
                          <TableCell className="pl-6">
                            <div className="flex items-center gap-2">
                              {Object.entries(v.combination).map(([key, val]) => (
                                <Badge key={key} variant="secondary" className="text-xs">{val}</Badge>
                              ))}
                            </div>
                          </TableCell>
                          <TableCell className="font-mono text-xs text-muted-foreground">{v.sku}</TableCell>
                          <TableCell>
                            <Input defaultValue={v.price} className="h-7 w-20 text-xs" />
                          </TableCell>
                          <TableCell>
                            <Input defaultValue={v.stock} className="h-7 w-16 text-xs" />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  {generatedVariants.length > 20 && (
                    <div className="p-3 text-center text-xs text-muted-foreground border-t">
                      Showing 20 of {generatedVariants.length} variants
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* SEO */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Search engine listing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-sm">Page title</Label>
                <Input defaultValue={name} className="h-9" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm">Meta description</Label>
                <Textarea value={shortDescription} onChange={e => setShortDescription(e.target.value)} rows={2} placeholder="Brief description for search engines" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm">URL handle</Label>
                <div className="flex items-center gap-0">
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-2 rounded-l-md border border-r-0 h-9 flex items-center">/products/</span>
                  <Input value={productSlug} onChange={e => setProductSlug(e.target.value)} className="h-9 font-mono text-sm rounded-l-none" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right column - sidebar */}
        <div className="space-y-6">
          {/* Status */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Status</CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Product type */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Product type</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {(['simple', 'variable', 'digital'] as const).map(t => (
                <button
                  key={t}
                  onClick={() => { setType(t); if (t !== 'variable') setSelectedOptions([]); }}
                  className={`w-full text-left p-3 rounded-lg border transition-colors ${type === t ? 'border-primary bg-primary/5' : 'hover:bg-muted/50'}`}
                >
                  <p className="text-sm font-medium capitalize">{t}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {t === 'simple' && 'A single product without variants'}
                    {t === 'variable' && 'Product with options like size and color'}
                    {t === 'digital' && 'Downloadable file, no shipping needed'}
                  </p>
                </button>
              ))}
            </CardContent>
          </Card>

          {/* Organization */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Organization</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-sm">Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className="h-9"><SelectValue placeholder="Select category" /></SelectTrigger>
                  <SelectContent>
                    {flatCategories.map(c => (
                      <SelectItem key={c.id} value={c.id}>
                        <span style={{ paddingLeft: c.depth * 12 }}>{c.name}</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm">Tags</Label>
                <Input value={tags} onChange={e => setTags(e.target.value)} placeholder="vintage, summer, sale" className="h-9" />
                <p className="text-xs text-muted-foreground">Comma separated</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
