// src/components/layout/Sidebar.tsx
import React from 'react';
import { User, UserRole, CanteenSettings } from '../../types';
import {
  LayoutDashboard,
  Utensils,
  Clock,
  History,
  Package,
  Layers,
  ChefHat,
  BarChart3,
  Settings,
  ShoppingBag,
  X,
  GraduationCap,
  ShieldCheck,
  UserCheck
} from 'lucide-react';

export type NavItem =
  // Student tabs
  | 'student_menu'
  | 'live_tracker'
  | 'order_history'
  // Admin tabs
  | 'admin_dashboard'
  | 'menu_management'
  | 'order_management'
  | 'inventory_management'
  | 'recipe_management'
  | 'reports_analytics'
  | 'canteen_settings'
  // Kitchen tabs
  | 'kitchen_kds';

interface SidebarProps {
  currentTab: NavItem;
  onSelectTab: (tab: NavItem) => void;
  currentUser: User;
  settings: CanteenSettings;
  pendingOrdersCount: number;
  activeOrdersCount: number;
  lowStockCount: number;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  onOpenAuthModal: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  currentUser,
  settings,
  pendingOrdersCount,
  activeOrdersCount,
  lowStockCount,
  isOpenMobile,
  onCloseMobile,
  onOpenAuthModal
}) => {
  // Navigation structure tailored by Role
  const studentNav = [
    { id: 'student_menu' as NavItem, label: 'Food Menu', icon: Utensils },
    {
      id: 'live_tracker' as NavItem,
      label: 'Live Order Tracker',
      icon: Clock,
      badge: activeOrdersCount > 0 ? `${activeOrdersCount} live` : undefined,
      badgeColor: 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
    },
    { id: 'order_history' as NavItem, label: 'Order History', icon: History }
  ];

  const adminNav = [
    { id: 'admin_dashboard' as NavItem, label: 'Dashboard', icon: LayoutDashboard },
    {
      id: 'order_management' as NavItem,
      label: 'Live Orders',
      icon: Clock,
      badge: pendingOrdersCount > 0 ? `${pendingOrdersCount} pending` : undefined,
      badgeColor: 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
    },
    { id: 'menu_management' as NavItem, label: 'Food Menu', icon: Utensils },
    {
      id: 'inventory_management' as NavItem,
      label: 'Ingredients Inventory',
      icon: Package,
      badge: lowStockCount > 0 ? `${lowStockCount} low` : undefined,
      badgeColor: 'bg-red-500/20 text-red-300 border border-red-500/30'
    },
    { id: 'recipe_management' as NavItem, label: 'Recipe Engine', icon: Layers },
    { id: 'reports_analytics' as NavItem, label: 'Sales Reports', icon: BarChart3 },
    { id: 'canteen_settings' as NavItem, label: 'Settings', icon: Settings }
  ];

  const kitchenNav = [
    {
      id: 'kitchen_kds' as NavItem,
      label: 'Kitchen Orders (KDS)',
      icon: ChefHat,
      badge: pendingOrdersCount > 0 ? `${pendingOrdersCount} orders` : undefined,
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
    },
    {
      id: 'inventory_management' as NavItem,
      label: 'Ingredients Stock',
      icon: Package,
      badge: lowStockCount > 0 ? `${lowStockCount} low` : undefined,
      badgeColor: 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
    }
  ];

  const activeNavItems =
    currentUser.role === 'admin'
      ? adminNav
      : currentUser.role === 'kitchen'
      ? kitchenNav
      : studentNav;

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/60 z-40 lg:hidden backdrop-blur-xs"
        />
      )}

      {/* Main Sidebar Panel */}
      <aside
        className={`fixed lg:static top-0 bottom-0 left-0 z-50 w-64 bg-slate-900 text-slate-300 flex flex-col justify-between transition-transform duration-200 ease-in-out border-r border-slate-800 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Top Branding Section */}
        <div>
          <div className="h-16 px-5 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-black">
                <Utensils className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-extrabold text-sm text-white tracking-tight leading-tight">
                  {settings.canteenName}
                </h2>
                <p className="text-[10px] text-amber-400 font-medium">Campus Dining OS</p>
              </div>
            </div>

            <button
              onClick={onCloseMobile}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Active Role Card */}
          <div className="p-4 mx-3 my-3 bg-slate-800/60 rounded-xl border border-slate-700/60 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Active Role
              </span>
              <p className="text-xs font-bold text-white capitalize flex items-center gap-1.5 mt-0.5">
                {currentUser.role === 'student' && <GraduationCap className="w-3.5 h-3.5 text-amber-400" />}
                {currentUser.role === 'admin' && <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />}
                {currentUser.role === 'kitchen' && <ChefHat className="w-3.5 h-3.5 text-emerald-400" />}
                <span>{currentUser.role}</span>
              </p>
            </div>
            <button
              onClick={onOpenAuthModal}
              className="px-2 py-1 text-[10px] font-bold bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-md transition-colors"
            >
              Switch
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="px-3 space-y-1">
            {activeNavItems.map(item => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectTab(item.id);
                    onCloseMobile();
                  }}
                  className={`w-full px-3 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${
                    isActive
                      ? 'bg-amber-600 text-white shadow-xs'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${item.badgeColor || 'bg-slate-800 text-slate-300'}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer: User profile info & quick access */}
        <div className="p-4 border-t border-slate-800/80 bg-slate-950/40 text-xs">
          <div className="flex items-center justify-between">
            <div className="truncate">
              <p className="font-bold text-white truncate">{currentUser.name}</p>
              <p className="text-[10px] text-slate-500 font-mono truncate">
                {currentUser.rollNo ? `Roll: ${currentUser.rollNo}` : currentUser.email}
              </p>
            </div>
            <button
              onClick={onOpenAuthModal}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              title="Change user or role"
            >
              <UserCheck className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
