import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Package, FolderTree, Image, FileText, Upload, Plus } from 'lucide-react';

const recentActivity = [
  { action: 'Updated product', detail: 'Classic Cotton T-Shirt', time: '2 hours ago', user: 'Alex' },
  { action: 'Created category', detail: 'Summer Collection', time: '3 hours ago', user: 'Sarah' },
  { action: 'Uploaded media', detail: 'product-hero.jpg', time: '5 hours ago', user: 'Marcus' },
  { action: 'Published product', detail: 'Running Shoes Pro', time: '1 day ago', user: 'Emily' },
];

export default function WorkspaceDashboard() {
  const { currentWorkspace } = useAuth();
  const navigate = useNavigate();
  const slug = currentWorkspace?.slug || '';

  const stats = [
    { label: 'Total Products', value: '1,243', icon: Package },
    { label: 'Active', value: '1,087', icon: FileText },
    { label: 'Draft', value: '156', icon: FileText },
    { label: 'Categories', value: '24', icon: FolderTree },
    { label: 'Media Assets', value: '3,421', icon: Image },
  ];

  return (
    <div className="p-6 max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold">{currentWorkspace?.name || 'Dashboard'}</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Overview of your workspace</p>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" onClick={() => navigate(`/w/${slug}/media`)}><Upload className="h-4 w-4 mr-1.5" />Upload Media</Button>
          <Button size="sm" onClick={() => navigate(`/w/${slug}/products/new`)}><Plus className="h-4 w-4 mr-1.5" />Create Product</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        {stats.map(s => (
          <Card key={s.label}>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <s.icon className="h-3.5 w-3.5" />
                <span className="text-xs">{s.label}</span>
              </div>
              <p className="text-2xl font-semibold">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-sm py-1.5 border-b last:border-0">
                <div>
                  <span className="font-medium">{item.user}</span>
                  <span className="text-muted-foreground"> {item.action} — </span>
                  <span>{item.detail}</span>
                </div>
                <span className="text-xs text-muted-foreground">{item.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
