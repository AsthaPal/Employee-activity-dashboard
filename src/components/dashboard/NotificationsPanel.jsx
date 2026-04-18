import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { useDashboardStore } from "../../store/useDashboardStore";
import { Bell, Check } from "lucide-react";
import { cn } from "../../utils/cn";
import { motion, AnimatePresence } from "framer-motion";

export function NotificationsPanel() {
  const { notifications, markNotificationRead } = useDashboardStore();

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Live Updates
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
          <AnimatePresence>
            {notifications.map((notif) => (
              <motion.div
                key={notif.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={cn(
                  "flex items-start justify-between space-x-2 rounded-lg border p-3 transition-all",
                  !notif.read ? "bg-primary/5 border-primary/20" : "bg-card",
                )}
              >
                <div className="space-y-1">
                  <p className={cn("text-sm", !notif.read && "font-medium")}>
                    {notif.message}
                  </p>
                  <p className="text-xs text-muted-foreground">{notif.time}</p>
                </div>
                {!notif.read && (
                  <button
                    onClick={() => markNotificationRead(notif.id)}
                    className="shrink-0 text-primary hover:bg-primary/10 p-1 rounded-full transition-colors"
                  >
                    <Check size={16} />
                  </button>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}
