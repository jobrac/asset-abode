import { workspaceRoles } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, Lock } from 'lucide-react';

export default function RolesPage() {
  return (
    <div className="p-6 max-w-4xl">
      <div className="mb-6">
        <h1 className="text-xl font-semibold">Roles & Permissions</h1>
        <p className="text-sm text-muted-foreground mt-0.5">View workspace roles and their permissions</p>
      </div>

      <div className="space-y-4">
        {workspaceRoles.map(role => (
          <Card key={role.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Shield className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold">{role.name}</p>
                      {role.isSystem && (
                        <Badge variant="outline" className="text-[10px] gap-1"><Lock className="h-2.5 w-2.5" />System</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-0.5">{role.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {role.permissions.map(p => (
                        <Badge key={p} variant="secondary" className="text-[10px] font-mono">{p}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
