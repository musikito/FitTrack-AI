
import React from 'react';
import { AppView } from '../types';
import { HomeIcon, PlusCircleIcon, ClockIcon, ListBulletIcon } from './icons';

interface BottomNavProps {
  activeView: AppView;
  setActiveView: (view: AppView) => void;
}

const NavItem: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => {
  const activeClasses = 'text-primary';
  const inactiveClasses = 'text-text-secondary hover:text-text-primary';
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center space-y-1 transition-colors duration-200 ${isActive ? activeClasses : inactiveClasses}`}
    >
      {icon}
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
};

export const BottomNav: React.FC<BottomNavProps> = ({ activeView, setActiveView }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border shadow-lg z-50">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        <NavItem
          label="Dashboard"
          icon={<HomeIcon />}
          isActive={activeView === 'dashboard'}
          onClick={() => setActiveView('dashboard')}
        />
        <NavItem
          label="Log"
          icon={<PlusCircleIcon />}
          isActive={activeView === 'log'}
          onClick={() => setActiveView('log')}
        />
        <NavItem
          label="Timer"
          icon={<ClockIcon />}
          isActive={activeView === 'timer'}
          onClick={() => setActiveView('timer')}
        />
        <NavItem
          label="Plans"
          icon={<ListBulletIcon />}
          isActive={activeView === 'plans'}
          onClick={() => setActiveView('plans')}
        />
      </div>
    </nav>
  );
};
