import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard, Package, FolderTree, ListChecks, Sliders,
  Image, Radio, Settings, Users, Key, ChevronLeft, Shield, ScrollText, ClipboardList,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface NavItem {
  label: string;
  icon: React.ElementType;
  path: string;
}

export function WorkspaceSidebar() {
  const { currentWorkspace } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const slug = currentWorkspace?.slug || '';
  const base = `/w/${slug}`;

  const mainNav: NavItem[] = [
    { label: 'Dashboard', icon: LayoutDashboard, path: base },
    { label: 'Products', icon: Package, path: `${base}/products` },
    { label: 'Categories', icon: FolderTree, path: `${base}/categories` },
    { label: 'Options', icon: Sliders, path: `${base}/options` },
    { label: 'Attributes', icon: ListChecks, path: `${base}/attributes` },
    { label: 'Media', icon: Image, path: `${base}/media` },
    { label: 'Jobs', icon: ClipboardList, path: `${base}/jobs` },
    { label: 'Channels', icon: Radio, path: `${base}/channels` },
  ];

  const settingsNav: NavItem[] = [
    { label: 'Members', icon: Users, path: `${base}/settings/members` },
    { label: 'Roles', icon: Shield, path: `${base}/settings/roles` },
    { label: 'API Keys', icon: Key, path: `${base}/settings/api-keys` },
    { label: 'Audit Log', icon: ScrollText, path: `${base}/settings/audit` },
    { label: 'Settings', icon: Settings, path: `${base}/settings` },
  ];

  const isActive = (path: string) => {
    if (path === base) return location.pathname === base;
    return location.pathname.startsWith(path);
  };

  return (
    <aside className={cn(
      "bg-sidebar border-r border-sidebar-border flex flex-col shrink-0 transition-all duration-200",
      collapsed ? "w-14" : "w-56"
    )}>
      <div className="h-12 flex items-center px-3 border-b border-sidebar-border">
        {!collapsed && (
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <div className="h-6 w-6 rounded bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0">
              P
            </div>
            <span className="text-sidebar-primary text-sm font-semibold truncate">PIM</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-sidebar-muted hover:text-sidebar-primary hover:bg-sidebar-accent shrink-0"
          onClick={() => setCollapsed(!collapsed)}
        >
          <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
        </Button>
      </div>

      <nav className="flex-1 py-2 px-2 space-y-1 overflow-y-auto">
        {mainNav.map(item => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={cn(
              "w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-sm transition-colors",
              isActive(item.path)
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            )}
          >
            <item.icon className="h-4 w-4 shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}

        <div className="pt-4 pb-1">
          {!collapsed && (
            <span className="px-2.5 text-[11px] uppercase tracking-wider text-sidebar-muted font-medium">
              Settings
            </span>
          )}
        </div>
        {settingsNav.map(item => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={cn(
              "w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-sm transition-colors",
              isActive(item.path)
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            )}
          >
            <item.icon className="h-4 w-4 shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export function AccountSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const nav: NavItem[] = [
    { label: 'Workspaces', icon: LayoutDashboard, path: '/account' },
    { label: 'Members', icon: Users, path: '/account/members' },
    { label: 'Roles', icon: Shield, path: '/account/roles' },
    { label: 'Billing', icon: Settings, path: '/account/billing' },
  ];

  const isActive = (path: string) => {
    if (path === '/account') return location.pathname === '/account' || location.pathname === '/account/workspaces';
    return location.pathname.startsWith(path);
  };

  return (
    <aside className={cn(
      "bg-sidebar border-r border-sidebar-border flex flex-col shrink-0 transition-all duration-200",
      collapsed ? "w-14" : "w-56"
    )}>
      <div className="h-12 flex items-center px-3 border-b border-sidebar-border">
        {!collapsed && (
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <div className="h-6 w-6 rounded bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0">
              P
            </div>
            <span className="text-sidebar-primary text-sm font-semibold truncate">PIM</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-sidebar-muted hover:text-sidebar-primary hover:bg-sidebar-accent shrink-0"
          onClick={() => setCollapsed(!collapsed)}
        >
          <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
        </Button>
      </div>

      <nav className="flex-1 py-2 px-2 space-y-1">
        {nav.map(item => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={cn(
              "w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-sm transition-colors",
              isActive(item.path)
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            )}
          >
            <item.icon className="h-4 w-4 shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>
    </aside>
  );
}
