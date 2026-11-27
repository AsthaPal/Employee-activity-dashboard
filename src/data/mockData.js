export const initialTeamMembers = [
  {
    id: "1",
    name: "Astha Kumari",
    role: "Frontend Engineer",
    team: "Engineering",
    avatar: "https://i.pravatar.cc/150?u=1",
    status: "online",
    lastActive: "Just now",
    currentTask: "Implement Dashboard UI",
    focusTimeToday: 4.5,
  },
  {
    id: "2",
    name: "Anurag Kumar",
    role: "Backend Engineer",
    team: "Engineering",
    avatar: "https://i.pravatar.cc/150?u=2",
    status: "busy",
    lastActive: "5 mins ago",
    currentTask: "API Integration",
    focusTimeToday: 4.0,
  },
  {
    id: "3",
    name: "Pragya kumari",
    role: "Product Manager",
    team: "Product",
    avatar: "https://i.pravatar.cc/150?u=3",
    status: "away",
    lastActive: "1 hour ago",
    focusTimeToday: 4.2,
  },
  {
    id: "4",
    name: "Arush Raj",
    role: "UX Designer",
    team: "Design",
    avatar: "https://i.pravatar.cc/150?u=4",
    status: "offline",
    lastActive: "Yesterday",
    focusTimeToday: 3.5,
  },
  {
    id: "5",
    name: "Neha Bharti",
    role: "DevOps Engineer",
    team: "Engineering",
    avatar: "https://i.pravatar.cc/150?u=5",
    status: "online",
    lastActive: "Just now",
    currentTask: "CI/CD Pipeline Fix",
    focusTimeToday: 3.2,
  },
];

const today = new Date();
const addDays = (days) => {
  const date = new Date(today);
  date.setDate(today.getDate() + days);
  return date.toISOString().split("T")[0];
};

export const initialTasks = [
  {
    id: "t1",
    title: "Setup Project Repository",
    status: "done",
    assigneeId: "1",
    dueDate: addDays(-2),
  },
  {
    id: "t2",
    title: "Implement Dashboard UI",
    status: "in-progress",
    assigneeId: "1",
    dueDate: addDays(1),
  },
  {
    id: "t3",
    title: "API Integration",
    status: "in-progress",
    assigneeId: "2",
    dueDate: addDays(2),
  },
  {
    id: "t4",
    title: "User Research Analysis",
    status: "todo",
    assigneeId: "4",
    dueDate: addDays(4),
  },
  {
    id: "t5",
    title: "CI/CD Pipeline Fix",
    status: "in-progress",
    assigneeId: "5",
    dueDate: addDays(0),
  },
  {
    id: "t6",
    title: "Write Documentation",
    status: "todo",
    assigneeId: "3",
    dueDate: addDays(5),
  },
];

export const initialMeetings = [
  {
    id: "m1",
    title: "Daily Standup",
    startTime: new Date().setHours(10, 0, 0, 0).toString(),
    endTime: new Date().setHours(10, 30, 0, 0).toString(),
    attendees: ["1", "2", "3", "4", "5"],
  },
  {
    id: "m2",
    title: "Design Sync",
    startTime: new Date().setHours(13, 0, 0, 0).toString(),
    endTime: new Date().setHours(14, 0, 0, 0).toString(),
    attendees: ["1", "4"],
  },
  {
    id: "m3",
    title: "Architecture Review",
    startTime: new Date().setHours(15, 0, 0, 0).toString(),
    endTime: new Date().setHours(16, 0, 0, 0).toString(),
    attendees: ["2", "5"],
  },
];

export const initialNotifications = [
  {
    id: "n1",
    message: "Astha completed 'Setup Project Repository'",
    time: "2 hours ago",
    read: false,
  },
  {
    id: "n2",
    message: "Anuragstarted a meeting: 'Architecture Review'",
    time: "10 mins ago",
    read: false,
  },
  {
    id: "n3",
    message: "New comment on 'Dashboard UI'",
    time: "Just now",
    read: false,
  },
];

export const generateMetrics = (team, tasks, meetings) => {
  const onlineCount = team.filter(
    (m) => m.status === "online" || m.status === "busy",
  ).length;
  const totalFocusTime = team.reduce((acc, m) => acc + m.focusTimeToday, 0);
  const doneTasks = tasks.filter((t) => t.status === "done").length;
  const taskCompletionRate =
    tasks.length > 0 ? Math.round((doneTasks / tasks.length) * 100) : 0;

  return {
    totalTeam: team.length,
    onlineCount,
    totalFocusTime,
    meetingsToday: meetings.length,
    taskCompletionRate,
  };
};

export const focusTimeHistory = [
  { day: "Mon", hours: 32 },
  { day: "Tue", hours: 40 },
  { day: "Wed", hours: 35 },
  { day: "Thu", hours: 45 },
  { day: "Fri", hours: 38 },
];
