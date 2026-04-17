import { LayoutDashboard, Users, CheckSquare, Calendar, Settings, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../utils/cn';
import { Button } from '../ui/Button';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (val: boolean) => void;
  activeView: string;
  setActiveView: (view: string) => void;
}

export function Sidebar({ collapsed, setCollapsed, activeView, setActiveView }: SidebarProps) {
  const navItems = [
    { icon: LayoutDashboard, label: 'Overview', id: 'overview' },
    { icon: Users, label: 'Team Activity', id: 'team' },
    { icon: CheckSquare, label: 'Tasks', id: 'tasks' },
    { icon: Calendar, label: 'Meetings', id: 'meetings' },
  ];

  return (
    <aside
      className={cn(
        "flex flex-col border-r bg-card text-card-foreground transition-all duration-300 relative",
        collapsed ? "w-20" : "w-64"
      )}
    >
      <div className="flex h-16 items-center justify-between px-4 border-b">
        {!collapsed && (
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
            Nexus
          </span>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className={cn("absolute right-[-20px] top-4 z-10 h-8 w-8 rounded-full border bg-background shadow-sm", 
            collapsed && "right-[-16px]"
          )}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </Button>
      </div>
      
      <nav className="flex-1 space-y-2 p-4">
        {navItems.map((item, idx) => (
          <button
            key={idx}
            onClick={() => setActiveView(item.id)}
            className={cn(
              "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary hover:text-secondary-foreground",
              activeView === item.id ? "bg-primary/10 text-primary hover:bg-primary/20" : "text-muted-foreground",
              collapsed && "justify-center px-0"
            )}
            title={collapsed ? item.label : undefined}
          >
            <item.icon size={20} />
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>
      
      <div className="p-4 border-t">
        <button
          onClick={() => setActiveView('settings')}
          className={cn(
            "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary",
            activeView === 'settings' ? "bg-primary/10 text-primary hover:bg-primary/20" : "text-muted-foreground",
            collapsed && "justify-center px-0"
          )}
          title={collapsed ? 'Settings' : undefined}
        >
          <Settings size={20} />
          {!collapsed && <span>Settings</span>}
        </button>
      </div>
    </aside>
  );
}
