// src/components/common/NotificationsModal.tsx
import React from 'react';
import { Ingredient, Order, ActivityLog } from '../../types';
import { Bell, AlertTriangle, Clock, Activity, X, ChefHat, CheckCircle } from 'lucide-react';
import { NavItem } from '../layout/Sidebar';

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  lowStockIngredients: Ingredient[];
  pendingOrders: Order[];
  activityLogs: ActivityLog[];
  onNavigate: (tab: NavItem) => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  isOpen,
  onClose,
  lowStockIngredients,
  pendingOrders,
  activityLogs,
  onNavigate
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-amber-600" />
            <h3 className="font-bold text-slate-900 text-sm">Canteen Notifications & Activity</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Tabs */}
        <div className="p-4 overflow-y-auto space-y-4 flex-1 text-xs">
          {/* Pending Orders Section */}
          {pendingOrders.length > 0 && (
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-600" />
                <span>Orders Awaiting Acceptance ({pendingOrders.length})</span>
              </span>
              <div className="space-y-1.5">
                {pendingOrders.slice(0, 3).map(order => (
                  <div
                    key={order.id}
                    className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200 flex items-center justify-between"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{order.tokenNumber} • {order.studentName}</p>
                      <p className="text-[10px] text-slate-500">{order.items.length} items • ₹{order.grandTotal}</p>
                    </div>
                    <button
                      onClick={() => {
                        onNavigate('order_management');
                        onClose();
                      }}
                      className="px-2 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-[10px] font-bold"
                    >
                      Review
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Low Stock Ingredients Section */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold text-rose-800 uppercase tracking-wider flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
              <span>Low-Stock Ingredients ({lowStockIngredients.length})</span>
            </span>

            {lowStockIngredients.length === 0 ? (
              <p className="text-slate-400 text-xs italic">All raw ingredients are above minimum thresholds.</p>
            ) : (
              <div className="space-y-1.5">
                {lowStockIngredients.map(ing => (
                  <div
                    key={ing.id}
                    className="p-2.5 rounded-xl bg-rose-50/60 border border-rose-200 flex items-center justify-between"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{ing.name}</p>
                      <p className="text-[10px] text-rose-700">
                        Remaining: {ing.availableQuantity} {ing.unit} (Min: {ing.minStockLevel} {ing.unit})
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        onNavigate('inventory_management');
                        onClose();
                      }}
                      className="px-2 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-[10px] font-bold"
                    >
                      Restock
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Activity Log Section */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" />
              <span>Recent Activity History</span>
            </span>
            <div className="space-y-1.5">
              {activityLogs.slice(0, 5).map(log => (
                <div key={log.id} className="p-2 rounded-lg bg-slate-50 text-[11px] flex justify-between">
                  <span className="text-slate-700 font-medium">{log.details}</span>
                  <span className="text-slate-400 font-mono text-[10px]">
                    {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-100 text-right">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
