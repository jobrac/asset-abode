import { useState } from 'react';
import { mockCategories, type Category } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ChevronRight, Plus, FolderTree, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

function CategoryItem({ category, level = 0, onEdit, onDelete }: { category: Category; level?: number; onEdit: (c: Category) => void; onDelete: (c: Category) => void }) {
  const [open, setOpen] = useState(level === 0);
  const hasChildren = category.children && category.children.length > 0;

  return (
    <div>
      <div
        className={cn("w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted/50 rounded-md transition-colors group")}
        style={{ paddingLeft: `${12 + level * 20}px` }}
      >
        <button onClick={() => hasChildren && setOpen(!open)} className="shrink-0">
          {hasChildren ? (
            <ChevronRight className={cn("h-3.5 w-3.5 text-muted-foreground transition-transform", open && "rotate-90")} />
          ) : (
            <span className="w-3.5" />
          )}
        </button>
        <FolderTree className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
        <span className="flex-1 text-left">{category.name}</span>
        <span className="text-xs text-muted-foreground mr-2">{category.productCount}</span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreHorizontal className="h-3.5 w-3.5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(category)}><Pencil className="h-3.5 w-3.5 mr-2" />Rename</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive" onClick={() => onDelete(category)}><Trash2 className="h-3.5 w-3.5 mr-2" />Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      {open && hasChildren && (
        <div>
          {category.children!.map(child => (
            <CategoryItem key={child.id} category={child} level={level + 1} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function CategoriesPage() {
  const [createOpen, setCreateOpen] = useState(false);
  const [editingCat, setEditingCat] = useState<Category | null>(null);
  const [deletingCat, setDeletingCat] = useState<Category | null>(null);
  const [catName, setCatName] = useState('');
  const [catSlug, setCatSlug] = useState('');

  const handleNameChange = (val: string) => {
    setCatName(val);
    setCatSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
  };

  return (
    <div className="p-6 max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold">Categories</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Organize products into categories</p>
        </div>
        <Dialog open={createOpen} onOpenChange={open => { setCreateOpen(open); if (!open) { setCatName(''); setCatSlug(''); }}}>
          <DialogTrigger asChild>
            <Button size="sm"><Plus className="h-4 w-4 mr-1.5" />Add Category</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Create category</DialogTitle></DialogHeader>
            <div className="space-y-4 py-2">
              <div className="space-y-1.5">
                <Label className="text-sm">Name</Label>
                <Input value={catName} onChange={e => handleNameChange(e.target.value)} placeholder="e.g. Summer Collection" className="h-9" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm">Slug</Label>
                <Input value={catSlug} onChange={e => setCatSlug(e.target.value)} className="h-9 font-mono text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm">Parent category</Label>
                <select className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm">
                  <option value="">None (top level)</option>
                  {mockCategories.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
              <Button onClick={() => setCreateOpen(false)} disabled={!catName.trim()}>Create</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Edit dialog */}
      <Dialog open={!!editingCat} onOpenChange={open => { if (!open) setEditingCat(null); }}>
        <DialogContent>
          <DialogHeader><DialogTitle>Rename category</DialogTitle></DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label className="text-sm">Name</Label>
              <Input defaultValue={editingCat?.name} className="h-9" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm">Slug</Label>
              <Input defaultValue={editingCat?.slug} className="h-9 font-mono text-sm" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingCat(null)}>Cancel</Button>
            <Button onClick={() => setEditingCat(null)}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <AlertDialog open={!!deletingCat} onOpenChange={open => { if (!open) setDeletingCat(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete "{deletingCat?.name}"?</AlertDialogTitle>
            <AlertDialogDescription>This will remove the category and all its subcategories. Products will be unassigned. This cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => setDeletingCat(null)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <div className="border rounded-lg p-2 space-y-0.5">
        {mockCategories.map(cat => (
          <CategoryItem key={cat.id} category={cat} onEdit={setEditingCat} onDelete={setDeletingCat} />
        ))}
      </div>
    </div>
  );
}
