import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Download, Upload, RefreshCw, FileText, Clock, CheckCircle, XCircle, Loader2 } from 'lucide-react';

interface Job {
  id: string;
  type: 'import' | 'export';
  name: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  totalItems: number;
  processedItems: number;
  errorCount: number;
  createdAt: string;
  completedAt?: string;
  createdBy: string;
  fileUrl?: string;
}

const mockJobs: Job[] = [
  {
    id: '1',
    type: 'import',
    name: 'products_summer_2024.csv',
    status: 'completed',
    progress: 100,
    totalItems: 150,
    processedItems: 150,
    errorCount: 2,
    createdAt: '2024-01-15 10:30',
    completedAt: '2024-01-15 10:32',
    createdBy: 'Alex Johnson',
  },
  {
    id: '2',
    type: 'import',
    name: 'inventory_update.csv',
    status: 'processing',
    progress: 65,
    totalItems: 500,
    processedItems: 325,
    errorCount: 0,
    createdAt: '2024-01-15 11:00',
    createdBy: 'Sarah Miller',
  },
  {
    id: '3',
    type: 'export',
    name: 'all_products_export.csv',
    status: 'completed',
    progress: 100,
    totalItems: 1243,
    processedItems: 1243,
    errorCount: 0,
    createdAt: '2024-01-14 16:45',
    completedAt: '2024-01-14 16:48',
    createdBy: 'Marcus Chen',
    fileUrl: '#',
  },
  {
    id: '4',
    type: 'import',
    name: 'failed_products.csv',
    status: 'failed',
    progress: 23,
    totalItems: 200,
    processedItems: 46,
    errorCount: 15,
    createdAt: '2024-01-14 09:00',
    createdBy: 'Emily Davis',
  },
  {
    id: '5',
    type: 'export',
    name: 'categories_backup.csv',
    status: 'pending',
    progress: 0,
    totalItems: 24,
    processedItems: 0,
    errorCount: 0,
    createdAt: '2024-01-15 11:15',
    createdBy: 'Alex Johnson',
  },
];

const statusConfig = {
  pending: { label: 'Pending', icon: Clock, className: 'bg-muted text-muted-foreground' },
  processing: { label: 'Processing', icon: Loader2, className: 'bg-primary/10 text-primary border-primary/20' },
  completed: { label: 'Completed', icon: CheckCircle, className: 'bg-success/10 text-success border-success/20' },
  failed: { label: 'Failed', icon: XCircle, className: 'bg-destructive/10 text-destructive border-destructive/20' },
};

export default function JobsPage() {
  const { currentWorkspace } = useAuth();
  const [jobs] = useState<Job[]>(mockJobs);
  const [activeTab, setActiveTab] = useState('all');

  const filteredJobs = jobs.filter(job => {
    if (activeTab === 'all') return true;
    if (activeTab === 'imports') return job.type === 'import';
    if (activeTab === 'exports') return job.type === 'export';
    if (activeTab === 'active') return job.status === 'processing' || job.status === 'pending';
    return true;
  });

  const activeJobsCount = jobs.filter(j => j.status === 'processing' || j.status === 'pending').length;

  return (
    <div className="p-6 max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold">Jobs</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Import and export operations • {activeJobsCount} active
          </p>
        </div>
        <Button size="sm" variant="outline">
          <RefreshCw className="h-4 w-4 mr-1.5" />
          Refresh
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Upload className="h-3.5 w-3.5" />
              <span className="text-xs">Total Imports</span>
            </div>
            <p className="text-2xl font-semibold">{jobs.filter(j => j.type === 'import').length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Download className="h-3.5 w-3.5" />
              <span className="text-xs">Total Exports</span>
            </div>
            <p className="text-2xl font-semibold">{jobs.filter(j => j.type === 'export').length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Loader2 className="h-3.5 w-3.5" />
              <span className="text-xs">Processing</span>
            </div>
            <p className="text-2xl font-semibold">{jobs.filter(j => j.status === 'processing').length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <XCircle className="h-3.5 w-3.5" />
              <span className="text-xs">Failed</span>
            </div>
            <p className="text-2xl font-semibold text-destructive">{jobs.filter(j => j.status === 'failed').length}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="all">All Jobs</TabsTrigger>
              <TabsTrigger value="imports">Imports</TabsTrigger>
              <TabsTrigger value="exports">Exports</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Job</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Errors</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>By</TableHead>
                <TableHead className="w-10"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredJobs.map(job => {
                const status = statusConfig[job.status];
                const StatusIcon = status.icon;
                return (
                  <TableRow key={job.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {job.type === 'import' ? (
                          <Upload className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <Download className="h-4 w-4 text-muted-foreground" />
                        )}
                        <div>
                          <p className="font-medium text-sm">{job.name}</p>
                          <p className="text-xs text-muted-foreground capitalize">{job.type}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={status.className + ' gap-1'}>
                        <StatusIcon className={`h-3 w-3 ${job.status === 'processing' ? 'animate-spin' : ''}`} />
                        {status.label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="w-24">
                        <Progress value={job.progress} className="h-1.5" />
                        <span className="text-xs text-muted-foreground">{job.progress}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {job.processedItems.toLocaleString()} / {job.totalItems.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      {job.errorCount > 0 ? (
                        <span className="text-sm text-destructive">{job.errorCount}</span>
                      ) : (
                        <span className="text-sm text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{job.createdAt}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{job.createdBy}</TableCell>
                    <TableCell>
                      {job.status === 'completed' && job.type === 'export' && job.fileUrl && (
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Download className="h-4 w-4" />
                        </Button>
                      )}
                      {job.status === 'failed' && (
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <FileText className="h-4 w-4" />
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
              {filteredJobs.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                    No jobs found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
