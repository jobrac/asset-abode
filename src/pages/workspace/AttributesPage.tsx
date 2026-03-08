import { mockAttributeGroups } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus } from 'lucide-react';

export default function AttributesPage() {
  return (
    <div className="p-6 max-w-5xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold">Attributes</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Define custom attributes for your products</p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline"><Plus className="h-4 w-4 mr-1.5" />Add Group</Button>
          <Button size="sm"><Plus className="h-4 w-4 mr-1.5" />Add Attribute</Button>
        </div>
      </div>

      <div className="space-y-6">
        {mockAttributeGroups.map(group => (
          <Card key={group.id}>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{group.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Required</TableHead>
                    <TableHead>Order</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {group.attributes.map(attr => (
                    <TableRow key={attr.id}>
                      <TableCell className="font-medium">{attr.name}</TableCell>
                      <TableCell><Badge variant="secondary" className="text-xs capitalize">{attr.type}</Badge></TableCell>
                      <TableCell>{attr.required ? <Badge variant="outline" className="text-xs">Required</Badge> : <span className="text-muted-foreground text-sm">—</span>}</TableCell>
                      <TableCell className="text-muted-foreground">{attr.displayOrder}</TableCell>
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
