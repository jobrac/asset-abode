import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function OnboardingAccount() {
  const [orgName, setOrgName] = useState('');
  const [orgSlug, setOrgSlug] = useState('');
  const navigate = useNavigate();

  const handleNameChange = (val: string) => {
    setOrgName(val);
    setOrgSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <span className="bg-primary text-primary-foreground rounded-full h-5 w-5 flex items-center justify-center text-[11px] font-medium">1</span>
            <span>Step 1 of 2</span>
          </div>
          <CardTitle>Create your organization</CardTitle>
          <CardDescription>Set up your account to get started</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={e => { e.preventDefault(); navigate('/onboarding/workspace'); }} className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-sm">Organization name</Label>
              <Input value={orgName} onChange={e => handleNameChange(e.target.value)} placeholder="Acme Corp" className="h-9" required />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm">Slug</Label>
              <Input value={orgSlug} onChange={e => setOrgSlug(e.target.value)} placeholder="acme-corp" className="h-9 font-mono text-sm" required />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm">Logo (optional)</Label>
              <Input type="file" accept="image/*" className="h-9 text-sm" />
            </div>
            <Button type="submit" className="w-full h-9">Continue</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
