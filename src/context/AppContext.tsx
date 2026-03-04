import React, { createContext, useContext, useState, useCallback } from 'react';
import { User, UnitSystem, Alert } from '../types';
import { alerts as initialAlerts } from '../data/mockData';

interface AppContextType {
  user: User;
  unitSystem: UnitSystem;
  setUnitSystem: (system: UnitSystem) => void;
  alerts: Alert[];
  markAlertRead: (id: string) => void;
  unreadAlertCount: number;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  selectedProject: string;
  setSelectedProject: (id: string) => void;
  selectedState: string;
  setSelectedState: (state: string) => void;
  selectedMaterial: string;
  setSelectedMaterial: (material: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user] = useState<User>({
    id: 'U001',
    name: 'Alex Morgan',
    email: 'alex.morgan@construccast.ai',
    role: 'admin',
  });

  const [unitSystem, setUnitSystem] = useState<UnitSystem>('imperial');
  const [alertsList, setAlertsList] = useState<Alert[]>(initialAlerts);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedProject, setSelectedProject] = useState('all');
  const [selectedState, setSelectedState] = useState('all');
  const [selectedMaterial, setSelectedMaterial] = useState('all');

  const markAlertRead = useCallback((id: string) => {
    setAlertsList(prev => prev.map(a => a.id === id ? { ...a, read: true } : a));
  }, []);

  const unreadAlertCount = alertsList.filter(a => !a.read).length;

  return (
    <AppContext.Provider value={{
      user,
      unitSystem,
      setUnitSystem,
      alerts: alertsList,
      markAlertRead,
      unreadAlertCount,
      sidebarCollapsed,
      setSidebarCollapsed,
      selectedProject,
      setSelectedProject,
      selectedState,
      setSelectedState,
      selectedMaterial,
      setSelectedMaterial,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}