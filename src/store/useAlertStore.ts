import { create } from 'zustand';

export interface Alert {
  id: string;
  type: 'feed' | 'drug' | 'vaccine' | 'inventory';
  severity: 'low' | 'medium' | 'high';
  message: string;
  item: string;
  quantity?: number;
  threshold?: number;
  date?: string;
  createdAt: Date;
}

interface AlertState {
  alerts: Alert[];
  unreadCount: number;
  addAlert: (alert: Omit<Alert, 'id' | 'createdAt'>) => void;
  removeAlert: (id: string) => void;
  clearAlerts: () => void;
  markAsRead: (id: string) => void;
}

export const useAlertStore = create<AlertState>((set) => ({
  alerts: [],
  unreadCount: 0,
  
  addAlert: (alert) =>
    set((state) => ({
      alerts: [
        ...state.alerts,
        {
          ...alert,
          id: Math.random().toString(36).substr(2, 9),
          createdAt: new Date(),
        },
      ],
      unreadCount: state.unreadCount + 1,
    })),
  
  removeAlert: (id) =>
    set((state) => ({
      alerts: state.alerts.filter((alert) => alert.id !== id),
    })),
  
  clearAlerts: () =>
    set({
      alerts: [],
      unreadCount: 0,
    }),
  
  markAsRead: (id) =>
    set((state) => ({
      unreadCount: Math.max(0, state.unreadCount - 1),
    })),
}));
