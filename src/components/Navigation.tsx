import { View } from '../types';
import { Menu, ShoppingBag, Sparkles, LayoutGrid, Smile, Play, User } from 'lucide-react';

interface NavBarProps {
  currentView: View;
  onNavigate: (view: View) => void;
}

export function TopAppBar({ onCartClick, cartCount = 0 }: { onCartClick?: () => void, cartCount?: number }) {
  return (
    <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-surface/60 backdrop-blur-xl shadow-[0_8px_24px_rgba(74,69,67,0.05)]">
      <button className="text-primary hover:opacity-80 transition-opacity">
        <Menu size={24} />
      </button>
      <h1 className="font-display text-2xl text-primary tracking-widest text-center">AURA BEAUTY</h1>
      <button 
        onClick={onCartClick}
        className="text-primary hover:opacity-80 transition-opacity relative"
      >
        <ShoppingBag size={24} />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-tertiary-container text-on-tertiary-container text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-on-tertiary-container/20">
            {cartCount}
          </span>
        )}
      </button>
    </header>
  );
}

export function BottomNavBar({ currentView, onNavigate }: NavBarProps) {
  const tabs = [
    { id: View.HOME, label: '探索', icon: Sparkles },
    { id: View.CATEGORIES, label: '分類', icon: LayoutGrid },
    { id: View.AR_TRYON, label: 'AR試妝', icon: Smile },
    { id: View.COMMUNITY, label: '教學', icon: Play },
    { id: View.PROFILE, label: '個人', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center px-4 py-2 pb-safe bg-surface/60 backdrop-blur-xl border-t border-outline/10 shadow-[0_-8px_24px_rgba(74,69,67,0.05)] rounded-t-xl">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = currentView === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onNavigate(tab.id)}
            className={`flex flex-col items-center justify-center transition-all duration-200 active:scale-95 ${
              isActive ? 'text-primary' : 'text-secondary opacity-60'
            }`}
          >
            <div className="relative flex flex-col items-center">
              <Icon size={24} fill={isActive ? "currentColor" : "none"} />
              <span className="font-label text-[10px] mt-1">{tab.label}</span>
              {isActive && (
                <div className="absolute -bottom-1 w-1 h-1 bg-tertiary-container rounded-full" />
              )}
            </div>
          </button>
        );
      })}
    </nav>
  );
}
