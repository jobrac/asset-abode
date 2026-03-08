import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';

export default function ProductCreate() {
  const { currentWorkspace } = useAuth();
  const navigate = useNavigate();
  const slug = currentWorkspace?.slug || '';
  const [name, setName] = useState('');
  const [productSlug, setProductSlug] = useState('');
  const [type, setType] = useState('simple');
  const [status, setStatus] = useState('draft');

  const handleNameChange = (val: string) => {
    setName(val);
    setProductSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
  };

  return (
    <div className="p-6 max-w-3xl">
      <Button variant="ghost" size="sm" className="mb-4 -ml-2" onClick={() => navigate(`/w/${slug}/products`)}>
        <ArrowLeft className="h-4 w-4 mr-1.5" />Back to Products
      </Button>

      <h1 className="text-xl font-semibold mb-6">Create Product</h1>

      <div className="space-y-6">
        <Card>
          <CardHeader><CardTitle className="text-base">Basic Information</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-sm">Product type</Label>
                <Select value={type} onValueChange={setType}>
                  <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="simple">Simple</SelectItem>
                    <SelectItem value="variable">Variable</SelectItem>
                    <SelectItem value="digital">Digital</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm">Status</Label>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm">Product name</Label>
              <Input value={name} onChange={e => handleNameChange(e.target.value)} placeholder="e.g. Classic Cotton T-Shirt" className="h-9" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm">Slug</Label>
              <Input value={productSlug} onChange={e => setProductSlug(e.target.value)} className="h-9 font-mono text-sm" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm">Description</Label>
              <Textarea placeholder="Product description..." rows={4} />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm">Short description</Label>
              <Input placeholder="Brief summary" className="h-9" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Organization</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-sm">Category</Label>
              <Select>
                <SelectTrigger className="h-9"><SelectValue placeholder="Select category" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="apparel">Apparel</SelectItem>
                  <SelectItem value="electronics">Electronics</SelectItem>
                  <SelectItem value="beauty">Beauty</SelectItem>
                  <SelectItem value="footwear">Footwear</SelectItem>
                  <SelectItem value="accessories">Accessories</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm">Tags</Label>
              <Input placeholder="Comma-separated tags" className="h-9" />
            </div>
          </CardContent>
        </Card>

        {type === 'variable' && (
          <Card>
            <CardHeader><CardTitle className="text-base">Variants</CardTitle></CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Configure variant options after creating the product.</p>
            </CardContent>
          </Card>
        )}

        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => navigate(`/w/${slug}/products`)}>Cancel</Button>
          <Button onClick={() => navigate(`/w/${slug}/products`)}>Create Product</Button>
        </div>
      </div>
    </div>
  );
}
