import { mockCategories, type Category } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { ChevronRight, Plus, FolderTree } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

function CategoryItem({ category, level = 0 }: { category: Category; level?: number }) {
  const [open, setOpen] = useState(level === 0);
  const hasChildren = category.children && category.children.length > 0;

  return (
    <div>
      <button
        className={cn(
          "w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted/50 rounded-md transition-colors",
          "text-left"
        )}
        style={{ paddingLeft: `${12 + level * 20}px` }}
        onClick={() => hasChildren && setOpen(!open)}
      >
        {hasChildren ? (
          <ChevronRight className={cn("h-3.5 w-3.5 text-muted-foreground transition-transform shrink-0", open && "rotate-90")} />
        ) : (
          <span className="w-3.5 shrink-0" />
        )}
        <FolderTree className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
        <span className="flex-1">{category.name}</span>
        <span className="text-xs text-muted-foreground">{category.productCount}</span>
      </button>
      {open && hasChildren && (
        <div>
          {category.children!.map(child => (
            <CategoryItem key={child.id} category={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function CategoriesPage() {
  return (
    <div className="p-6 max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold">Categories</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Organize products into categories</p>
        </div>
        <Button size="sm"><Plus className="h-4 w-4 mr-1.5" />Add Category</Button>
      </div>

      <div className="border rounded-lg p-2 space-y-0.5">
        {mockCategories.map(cat => (
          <CategoryItem key={cat.id} category={cat} />
        ))}
      </div>
    </div>
  );
}
