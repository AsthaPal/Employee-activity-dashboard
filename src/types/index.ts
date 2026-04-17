export type UserStatus = "online" | "offline" | "busy" | "away";
export type TaskStatus = "todo" | "in-progress" | "done";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  team: string;
  avatar: string;
  status: UserStatus;
  lastActive: string;
  currentTask?: string;
  focusTimeToday: number; // in hours
}

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  assigneeId: string;
  dueDate: string;
}

export interface Meeting {
  id: string;
  title: string;
  startTime: string; // ISO string
  endTime: string;
  attendees: string[]; // array of member IDs
}

export interface Notification {
  id: string;
  message: string;
  time: string;
  read: boolean;
}

export interface DashboardMetrics {
  totalTeam: number;
  onlineCount: number;
  totalFocusTime: number; // total hours across team
  meetingsToday: number;
  taskCompletionRate: number; // percentage
}
