import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';

export default function WorkspaceSettings() {
  const { currentWorkspace } = useAuth();

  return (
    <div className="p-6 max-w-3xl">
      <div className="mb-6">
        <h1 className="text-xl font-semibold">Settings</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Workspace configuration</p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">General</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label className="text-sm">Workspace name</Label>
            <Input defaultValue={currentWorkspace?.name} className="h-9" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm">Slug</Label>
            <Input defaultValue={currentWorkspace?.slug} className="h-9 font-mono text-sm" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm">Type</Label>
            <Select defaultValue={currentWorkspace?.type}>
              <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="store">Store</SelectItem>
                <SelectItem value="brand">Brand</SelectItem>
                <SelectItem value="project">Project</SelectItem>
                <SelectItem value="region">Region</SelectItem>
                <SelectItem value="environment">Environment</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button size="sm">Save changes</Button>
        </CardContent>
      </Card>

      <Card className="border-destructive/30">
        <CardHeader>
          <CardTitle className="text-base text-destructive">Danger Zone</CardTitle>
          <CardDescription>Irreversible and destructive actions</CardDescription>
        </CardHeader>
        <CardContent>
          <Separator className="mb-4" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Delete this workspace</p>
              <p className="text-xs text-muted-foreground">Once deleted, all data will be permanently removed.</p>
            </div>
            <Button variant="destructive" size="sm">Delete workspace</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
