import { Search, Bell, Moon, Sun } from "lucide-react";
import { useDashboardStore } from "../../store/useDashboardStore";
import { Button } from "../ui/Button";

export function Topbar() {
  const { theme, toggleTheme, notifications } = useDashboardStore();

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="flex h-16 items-center justify-between border-b bg-card px-6 text-card-foreground shadow-sm z-10">
      {/* Search bar */}
      <div className="flex w-full max-w-sm items-center space-x-2 rounded-md border bg-background px-3 py-1.5 focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2">
        <Search size={18} className="text-muted-foreground" />

        <input
          type="text"
          placeholder="Search team, tasks, or meetings..."
          className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>

      {/* Right-side actions */}
      <div className="flex items-center space-x-4">
        {/* Theme toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </Button>

        {/* Notifications */}
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Notifications"
          >
            <Bell size={20} />
          </Button>

          {unreadCount > 0 && (
            <span className="absolute right-2 top-2 flex h-2 w-2 rounded-full bg-red-500">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
            </span>
          )}
        </div>

        {/* Divider */}
        <div className="h-6 w-px bg-border mx-2" />

        {/* Team Manager profile */}
        <div className="flex items-center space-x-3">
          <div className="hidden md:flex flex-col text-right">
            <span className="text-sm font-medium leading-none">
              Team Manager
            </span>
          </div>

          {/* Initials avatar */}
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-700 text-sm font-bold"
            title="Team Manager"
            aria-label="Team Manager"
          >
            TM
          </div>
        </div>
      </div>
    </header>
  );
}