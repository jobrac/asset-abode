import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { mockWorkspaces } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, ArrowRight } from 'lucide-react';

export default function AccountWorkspaces() {
  const { setCurrentWorkspace } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="p-6 max-w-5xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold">Workspaces</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Manage your organization's workspaces</p>
        </div>
        <Button size="sm"><Plus className="h-4 w-4 mr-1.5" />Create Workspace</Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mockWorkspaces.map(ws => (
          <Card key={ws.id} className="group hover:border-primary/30 transition-colors">
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <CardTitle className="text-base">{ws.name}</CardTitle>
                <Badge variant="secondary" className="text-[11px] capitalize">{ws.type}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-muted-foreground space-y-1 mb-4">
                <p>{ws.productsCount} products · {ws.membersCount} members</p>
                <p>Active {ws.lastActivity}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => { setCurrentWorkspace(ws); navigate(`/w/${ws.slug}`); }}
              >
                Open workspace <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
