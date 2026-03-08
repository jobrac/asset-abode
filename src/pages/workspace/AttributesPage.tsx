import { useState } from 'react';
import { mockAttributeGroups } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Plus, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';

export default function AttributesPage() {
  const [createGroupOpen, setCreateGroupOpen] = useState(false);
  const [createAttrOpen, setCreateAttrOpen] = useState(false);
  const [editingAttr, setEditingAttr] = useState<any>(null);
  const [deletingItem, setDeletingItem] = useState<{ type: 'group' | 'attribute'; name: string } | null>(null);
  const [attrType, setAttrType] = useState('text');

  return (
    <div className="p-6 max-w-5xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold">Attributes</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Define custom attributes for your products</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={createGroupOpen} onOpenChange={setCreateGroupOpen}>
            <DialogTrigger asChild>
              <Button size="sm" variant="outline"><Plus className="h-4 w-4 mr-1.5" />Add Group</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Create attribute group</DialogTitle></DialogHeader>
              <div className="space-y-4 py-2">
                <div className="space-y-1.5">
                  <Label className="text-sm">Group name</Label>
                  <Input placeholder="e.g. Specifications, Shipping" className="h-9" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setCreateGroupOpen(false)}>Cancel</Button>
                <Button onClick={() => setCreateGroupOpen(false)}>Create</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={createAttrOpen} onOpenChange={setCreateAttrOpen}>
            <DialogTrigger asChild>
              <Button size="sm"><Plus className="h-4 w-4 mr-1.5" />Add Attribute</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Create attribute</DialogTitle></DialogHeader>
              <div className="space-y-4 py-2">
                <div className="space-y-1.5">
                  <Label className="text-sm">Name</Label>
                  <Input placeholder="e.g. Weight, Color" className="h-9" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm">Type</Label>
                  <Select value={attrType} onValueChange={setAttrType}>
                    <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="text">Text</SelectItem>
                      <SelectItem value="number">Number</SelectItem>
                      <SelectItem value="boolean">Boolean</SelectItem>
                      <SelectItem value="select">Select</SelectItem>
                      <SelectItem value="multi_select">Multi Select</SelectItem>
                      <SelectItem value="textarea">Textarea</SelectItem>
                      <SelectItem value="url">URL</SelectItem>
                      <SelectItem value="date">Date</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm">Group</Label>
                  <Select>
                    <SelectTrigger className="h-9"><SelectValue placeholder="Select group" /></SelectTrigger>
                    <SelectContent>
                      {mockAttributeGroups.map(g => (
                        <SelectItem key={g.id} value={g.id}>{g.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id="required" />
                  <Label htmlFor="required" className="text-sm">Required</Label>
                </div>
                {(attrType === 'select' || attrType === 'multi_select') && (
                  <div className="space-y-1.5">
                    <Label className="text-sm">Options</Label>
                    <Input placeholder="Option 1, Option 2, Option 3" className="h-9" />
                    <p className="text-xs text-muted-foreground">Comma separated</p>
                  </div>
                )}
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setCreateAttrOpen(false)}>Cancel</Button>
                <Button onClick={() => setCreateAttrOpen(false)}>Create</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Edit attribute dialog */}
      <Dialog open={!!editingAttr} onOpenChange={open => { if (!open) setEditingAttr(null); }}>
        <DialogContent>
          <DialogHeader><DialogTitle>Edit attribute</DialogTitle></DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label className="text-sm">Name</Label>
              <Input defaultValue={editingAttr?.name} className="h-9" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm">Type</Label>
              <Select defaultValue={editingAttr?.type}>
                <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="text">Text</SelectItem>
                  <SelectItem value="number">Number</SelectItem>
                  <SelectItem value="boolean">Boolean</SelectItem>
                  <SelectItem value="select">Select</SelectItem>
                  <SelectItem value="multi_select">Multi Select</SelectItem>
                  <SelectItem value="textarea">Textarea</SelectItem>
                  <SelectItem value="url">URL</SelectItem>
                  <SelectItem value="date">Date</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="edit-required" defaultChecked={editingAttr?.required} />
              <Label htmlFor="edit-required" className="text-sm">Required</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingAttr(null)}>Cancel</Button>
            <Button onClick={() => setEditingAttr(null)}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <AlertDialog open={!!deletingItem} onOpenChange={open => { if (!open) setDeletingItem(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete "{deletingItem?.name}"?</AlertDialogTitle>
            <AlertDialogDescription>
              {deletingItem?.type === 'group'
                ? 'This will remove the group and all its attributes. This cannot be undone.'
                : 'This will remove the attribute from all products. This cannot be undone.'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => setDeletingItem(null)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <div className="space-y-6">
        {mockAttributeGroups.map(group => (
          <Card key={group.id}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">{group.name}</CardTitle>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-7 w-7"><MoreHorizontal className="h-4 w-4" /></Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem><Pencil className="h-3.5 w-3.5 mr-2" />Rename group</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive" onClick={() => setDeletingItem({ type: 'group', name: group.name })}>
                      <Trash2 className="h-3.5 w-3.5 mr-2" />Delete group
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Required</TableHead>
                    <TableHead>Order</TableHead>
                    <TableHead className="w-10"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {group.attributes.map(attr => (
                    <TableRow key={attr.id}>
                      <TableCell className="font-medium">{attr.name}</TableCell>
                      <TableCell><Badge variant="secondary" className="text-xs capitalize">{attr.type}</Badge></TableCell>
                      <TableCell>{attr.required ? <Badge variant="outline" className="text-xs">Required</Badge> : <span className="text-muted-foreground text-sm">—</span>}</TableCell>
                      <TableCell className="text-muted-foreground">{attr.displayOrder}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-7 w-7"><MoreHorizontal className="h-3.5 w-3.5" /></Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setEditingAttr(attr)}><Pencil className="h-3.5 w-3.5 mr-2" />Edit</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive" onClick={() => setDeletingItem({ type: 'attribute', name: attr.name })}>
                              <Trash2 className="h-3.5 w-3.5 mr-2" />Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
