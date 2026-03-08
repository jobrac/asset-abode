import { mockMediaAssets } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Upload, Trash2, Image as ImageIcon } from 'lucide-react';

export default function MediaPage() {
  return (
    <div className="p-6 max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold">Media Library</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{mockMediaAssets.length} assets</p>
        </div>
        <Button size="sm"><Upload className="h-4 w-4 mr-1.5" />Upload</Button>
      </div>

      <div className="border-2 border-dashed rounded-lg p-8 text-center mb-6 hover:border-primary/30 transition-colors">
        <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
        <p className="text-sm text-muted-foreground">Drag and drop files here, or click to browse</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {mockMediaAssets.map(asset => (
          <Card key={asset.id} className="group overflow-hidden">
            <div className="aspect-square bg-muted flex items-center justify-center relative">
              <ImageIcon className="h-10 w-10 text-muted-foreground/30" />
              <div className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Button variant="ghost" size="icon" className="text-background hover:text-background h-8 w-8">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <CardContent className="p-3">
              <p className="text-sm font-medium truncate">{asset.name}</p>
              <p className="text-xs text-muted-foreground">{asset.size} · {asset.uploadedAt}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
