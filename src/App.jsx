import { useState, useEffect } from "react";
import { Sidebar } from "./components/layout/Sidebar";
import { Topbar } from "./components/layout/Topbar";
import { OverviewMetrics } from "./components/dashboard/OverviewMetrics";
import { TeamActivity } from "./components/dashboard/TeamActivity";
import { TasksList } from "./components/dashboard/TasksList";
import { CalendarMeetings } from "./components/dashboard/CalendarMeetings";
import { NotificationsPanel } from "./components/dashboard/NotificationsPanel";
import { SettingsPanel } from "./components/dashboard/SettingsPanel";
import { useDashboardStore } from "./store/useDashboardStore";

function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeView, setActiveView] = useState("overview");
  const { simulateRealTimeUpdates, theme } = useDashboardStore();

  useEffect(() => {
    // Start the mock real-time simulator when the app mounts
    const cleanup = simulateRealTimeUpdates();
    return () => cleanup();
  }, [simulateRealTimeUpdates]);

  useEffect(() => {
    // Apply initial theme class if needed
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    }
  }, [theme]);

  return (
    <div className="flex h-screen bg-background overflow-hidden text-foreground">
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        activeView={activeView}
        setActiveView={setActiveView}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar />

        <main className="flex-1 overflow-auto p-6">
          <div className="mx-auto max-w-7xl space-y-6">
            <header className="mb-8">
              <h1 className="text-3xl font-bold tracking-tight">
                {activeView === "overview" && "Dashboard Overview"}
                {activeView === "team" && "Team Activity"}
                {activeView === "tasks" && "Tasks Tracker"}
                {activeView === "meetings" && "Calendar & Meetings"}
                {activeView === "settings" && "Settings"}
              </h1>
              <p className="text-muted-foreground mt-1">
                {activeView === "overview" &&
                  "Here's what's happening with your team today."}
                {activeView === "team" &&
                  "Monitor real-time status and focus of your team."}
                {activeView === "tasks" &&
                  "Keep track of all assignments and progress."}
                {activeView === "meetings" &&
                  "View today's schedule and join meetings."}
                {activeView === "settings" &&
                  "Manage your preferences and configurations."}
              </p>
            </header>

            {activeView === "overview" && (
              <div className="space-y-6">
                <OverviewMetrics />
                <div className="grid gap-6 lg:grid-cols-2">
                  <CalendarMeetings />
                  <NotificationsPanel />
                </div>
              </div>
            )}

            {activeView === "team" && (
              <div className="grid gap-6">
                <TeamActivity />
              </div>
            )}

            {activeView === "tasks" && (
              <div className="grid gap-6 lg:grid-cols-2">
                <TasksList />
              </div>
            )}

            {activeView === "meetings" && (
              <div className="grid gap-6 lg:grid-cols-2">
                <CalendarMeetings />
              </div>
            )}

            {activeView === "settings" && <SettingsPanel />}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
