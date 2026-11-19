// src/components/layout/Header.tsx
import React from 'react';
import { User, UserRole, CanteenSettings, Order } from '../../types';
import {
  Menu,
  ShoppingBag,
  BellRing,
  Utensils,
  GraduationCap,
  ShieldCheck,
  ChefHat,
  AlertTriangle,
  RotateCcw,
  Sparkles
} from 'lucide-react';

interface HeaderProps {
  currentUser: User;
  settings: CanteenSettings;
  activeOrdersCount: number;
  lowStockCount: number;
  cartCount: number;
  onOpenMobileNav: () => void;
  onOpenCart: () => void;
  onOpenLiveTracker: () => void;
  onOpenAuthModal: () => void;
  onSwitchRole: (role: UserRole) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  settings,
  activeOrdersCount,
  lowStockCount,
  cartCount,
  onOpenMobileNav,
  onOpenCart,
  onOpenLiveTracker,
  onOpenAuthModal,
  onSwitchRole
}) => {
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between shrink-0 z-30 shadow-xs">
      {/* Left: Mobile Nav Toggle & Brand Info */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileNav}
          className="p-2 -ml-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 lg:hidden"
          aria-label="Open mobile navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center shadow-xs">
            <Utensils className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-sm tracking-tight text-slate-900">
                {settings.canteenName}
              </span>
              <span className="hidden sm:inline-block px-2 py-0.2 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                Smart Campus
              </span>
            </div>
            <p className="text-[10px] text-slate-500 font-medium truncate max-w-[200px] sm:max-w-none">
              {settings.campusName}
            </p>
          </div>
        </div>
      </div>

      {/* Right: Role Indicator, Live Orders, Cart, & Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Quick Role Switcher Pill */}
        <div className="hidden sm:flex items-center bg-slate-100 p-1 rounded-xl text-xs font-bold">
          <button
            onClick={() => onSwitchRole('student')}
            className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 ${
              currentUser.role === 'student'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Student</span>
          </button>
          <button
            onClick={() => onSwitchRole('admin')}
            className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 ${
              currentUser.role === 'admin'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Admin</span>
          </button>
          <button
            onClick={() => onSwitchRole('kitchen')}
            className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 ${
              currentUser.role === 'kitchen'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ChefHat className="w-3.5 h-3.5" />
            <span>Kitchen</span>
          </button>
        </div>

        {/* Admin Low Stock Alert Pill */}
        {currentUser.role === 'admin' && lowStockCount > 0 && (
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 bg-red-50 border border-red-200 text-red-700 text-xs font-bold rounded-xl animate-pulse">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>{lowStockCount} Low Stock</span>
          </div>
        )}

        {/* Student Live Active Orders Badge */}
        {currentUser.role === 'student' && activeOrdersCount > 0 && (
          <button
            onClick={onOpenLiveTracker}
            className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <BellRing className="w-3.5 h-3.5 text-amber-600 animate-bounce" />
            <span>{activeOrdersCount} Active Order{activeOrdersCount === 1 ? '' : 's'}</span>
          </button>
        )}

        {/* Student Cart Icon */}
        {currentUser.role === 'student' && (
          <button
            onClick={onOpenCart}
            className="relative p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
            title="Open Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-600 text-white text-[10px] font-mono font-bold flex items-center justify-center shadow-xs">
                {cartCount}
              </span>
            )}
          </button>
        )}

        {/* User Profile / Auth Switcher Modal Button */}
        <button
          onClick={onOpenAuthModal}
          className="flex items-center gap-2 p-1.5 pl-2.5 rounded-xl hover:bg-slate-100 transition-colors border border-slate-200"
        >
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-slate-900 leading-tight truncate max-w-[120px]">
              {currentUser.name}
            </p>
            <p className="text-[10px] text-slate-500 uppercase font-mono">
              {currentUser.role} {currentUser.rollNo ? `(${currentUser.rollNo})` : ''}
            </p>
          </div>
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-700 font-bold flex items-center justify-center text-xs overflow-hidden">
            {currentUser.avatarUrl ? (
              <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-full h-full object-cover" />
            ) : (
              currentUser.name.slice(0, 2).toUpperCase()
            )}
          </div>
        </button>
      </div>
    </header>
  );
};
