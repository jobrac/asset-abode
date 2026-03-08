import { useState } from 'react';
import { mockProductOptions, type ProductOption } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Plus, GripVertical, Pencil, Trash2, X } from 'lucide-react';

export default function OptionsPage() {
  const [options, setOptions] = useState<ProductOption[]>(mockProductOptions);
  const [createOpen, setCreateOpen] = useState(false);
  const [editingOption, setEditingOption] = useState<ProductOption | null>(null);
  const [formName, setFormName] = useState('');
  const [formValues, setFormValues] = useState('');

  const handleCreate = () => {
    const newOpt: ProductOption = {
      id: `opt${Date.now()}`,
      name: formName,
      values: formValues.split(',').map(v => v.trim()).filter(Boolean),
      position: options.length + 1,
    };
    setOptions([...options, newOpt]);
    setFormName('');
    setFormValues('');
    setCreateOpen(false);
  };

  const handleUpdate = () => {
    if (!editingOption) return;
    setOptions(options.map(o => o.id === editingOption.id ? {
      ...o,
      name: formName,
      values: formValues.split(',').map(v => v.trim()).filter(Boolean),
    } : o));
    setEditingOption(null);
    setFormName('');
    setFormValues('');
  };

  const handleDelete = (id: string) => {
    setOptions(options.filter(o => o.id !== id));
  };

  const openEdit = (opt: ProductOption) => {
    setEditingOption(opt);
    setFormName(opt.name);
    setFormValues(opt.values.join(', '));
  };

  return (
    <div className="p-6 max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold">Options</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Workspace-level options used to create product variants</p>
        </div>
        <Dialog open={createOpen} onOpenChange={setCreateOpen}>
          <DialogTrigger asChild>
            <Button size="sm"><Plus className="h-4 w-4 mr-1.5" />Add Option</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Create option</DialogTitle></DialogHeader>
            <div className="space-y-4 py-2">
              <div className="space-y-1.5">
                <Label className="text-sm">Option name</Label>
                <Input value={formName} onChange={e => setFormName(e.target.value)} placeholder="e.g. Size, Color, Material" className="h-9" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm">Values</Label>
                <Input value={formValues} onChange={e => setFormValues(e.target.value)} placeholder="S, M, L, XL" className="h-9" />
                <p className="text-xs text-muted-foreground">Comma separated values</p>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
              <Button onClick={handleCreate} disabled={!formName.trim()}>Create</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Edit dialog */}
      <Dialog open={!!editingOption} onOpenChange={open => { if (!open) setEditingOption(null); }}>
        <DialogContent>
          <DialogHeader><DialogTitle>Edit option</DialogTitle></DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label className="text-sm">Option name</Label>
              <Input value={formName} onChange={e => setFormName(e.target.value)} className="h-9" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm">Values</Label>
              <Input value={formValues} onChange={e => setFormValues(e.target.value)} className="h-9" />
              <p className="text-xs text-muted-foreground">Comma separated values</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingOption(null)}>Cancel</Button>
            <Button onClick={handleUpdate}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="space-y-3">
        {options.map(opt => (
          <Card key={opt.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <GripVertical className="h-4 w-4 text-muted-foreground mt-0.5 cursor-grab" />
                  <div>
                    <p className="text-sm font-medium">{opt.name}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {opt.values.map(v => (
                        <Badge key={v} variant="secondary" className="text-xs">{v}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => openEdit(opt)}>
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive">
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete option "{opt.name}"?</AlertDialogTitle>
                        <AlertDialogDescription>This will remove the option from all products that use it. This action cannot be undone.</AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDelete(opt.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {options.length === 0 && (
          <div className="border-2 border-dashed rounded-lg p-8 text-center text-sm text-muted-foreground">
            No options created yet. Options are used to generate product variants.
          </div>
        )}
      </div>
    </div>
  );
}
