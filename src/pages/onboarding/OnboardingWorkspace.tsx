import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function OnboardingWorkspace() {
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [type, setType] = useState('store');
  const { completeOnboarding } = useAuth();
  const navigate = useNavigate();

  const handleNameChange = (val: string) => {
    setName(val);
    setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    completeOnboarding();
    navigate('/w/us-store');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <span className="bg-primary text-primary-foreground rounded-full h-5 w-5 flex items-center justify-center text-[11px] font-medium">2</span>
            <span>Step 2 of 2</span>
          </div>
          <CardTitle>Create your first workspace</CardTitle>
          <CardDescription>A workspace is where your product data lives</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-sm">Workspace name</Label>
              <Input value={name} onChange={e => handleNameChange(e.target.value)} placeholder="US Store" className="h-9" required />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm">Slug</Label>
              <Input value={slug} onChange={e => setSlug(e.target.value)} placeholder="us-store" className="h-9 font-mono text-sm" required />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm">Type</Label>
              <Select value={type} onValueChange={setType}>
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
            <Button type="submit" className="w-full h-9">Create workspace</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
