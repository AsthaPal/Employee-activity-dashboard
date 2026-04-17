import { create } from 'zustand';
import type { TeamMember, Task, Notification, DashboardMetrics, UserStatus } from '../types';
import { initialTeamMembers, initialTasks, initialNotifications, generateMetrics, initialMeetings } from '../data/mockData';

interface DashboardState {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  
  teamMembers: TeamMember[];
  tasks: Task[];
  notifications: Notification[];
  metrics: DashboardMetrics;
  
  updateMemberStatus: (id: string, status: UserStatus) => void;
  updateTaskStatus: (id: string, status: Task['status']) => void;
  addTask: (task: Omit<Task, 'id'>) => void;
  removeTask: (id: string) => void;
  addNotification: (notification: Omit<Notification, 'id'>) => void;
  markNotificationRead: (id: string) => void;
  
  simulateRealTimeUpdates: () => () => void;
}

export const useDashboardStore = create<DashboardState>((set, get) => ({
  theme: 'light',
  toggleTheme: () => set((state) => {
    const newTheme = state.theme === 'light' ? 'dark' : 'light';
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    return { theme: newTheme };
  }),
  
  teamMembers: initialTeamMembers,
  tasks: initialTasks,
  notifications: initialNotifications,
  metrics: generateMetrics(initialTeamMembers, initialTasks, initialMeetings),
  
  updateMemberStatus: (id, status) => set((state) => {
    const updatedTeam = state.teamMembers.map(m => m.id === id ? { ...m, status } : m);
    return {
      teamMembers: updatedTeam,
      metrics: generateMetrics(updatedTeam, state.tasks, initialMeetings)
    };
  }),
  
  updateTaskStatus: (id, status) => set((state) => {
    const updatedTasks = state.tasks.map(t => t.id === id ? { ...t, status } : t);
    return {
      tasks: updatedTasks,
      metrics: generateMetrics(state.teamMembers, updatedTasks, initialMeetings)
    };
  }),

  addTask: (task) => set((state) => {
    const newTask = { ...task, id: `t${Date.now()}` };
    const updatedTasks = [...state.tasks, newTask];
    return {
      tasks: updatedTasks,
      metrics: generateMetrics(state.teamMembers, updatedTasks, initialMeetings)
    };
  }),

  removeTask: (id) => set((state) => {
    const updatedTasks = state.tasks.filter(t => t.id !== id);
    return {
      tasks: updatedTasks,
      metrics: generateMetrics(state.teamMembers, updatedTasks, initialMeetings)
    };
  }),
  
  addNotification: (notif) => set((state) => ({
    notifications: [{ id: Date.now().toString(), ...notif }, ...state.notifications].slice(0, 10)
  })),
  
  markNotificationRead: (id) => set((state) => ({
    notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n)
  })),
  
  simulateRealTimeUpdates: () => {
    const statuses: UserStatus[] = ["online", "offline", "busy", "away"];
    const interval = setInterval(() => {
      const state = get();
      // Randomly change a user's status occasionally
      if (Math.random() > 0.7) {
        const randomMemberIndex = Math.floor(Math.random() * state.teamMembers.length);
        const randomMember = state.teamMembers[randomMemberIndex];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        
        if (randomMember.status !== randomStatus) {
          state.updateMemberStatus(randomMember.id, randomStatus);
          state.addNotification({
            message: `${randomMember.name} is now ${randomStatus}`,
            time: 'Just now',
            read: false
          });
        }
      }
    }, 10000); // Check every 10 seconds
    
    return () => clearInterval(interval);
  }
}));
