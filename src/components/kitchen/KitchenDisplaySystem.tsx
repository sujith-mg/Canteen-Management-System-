// src/components/kitchen/KitchenDisplaySystem.tsx
import React, { useState, useEffect } from 'react';
import { Order, OrderStatus, FoodItem } from '../../types';
import {
  ChefHat,
  Clock,
  CheckCircle,
  AlertTriangle,
  Play,
  Check,
  RotateCcw,
  Sparkles,
  Flame,
  MessageSquare
} from 'lucide-react';

interface KitchenDisplaySystemProps {
  orders: Order[];
  onUpdateStatus: (orderId: string, newStatus: OrderStatus) => void;
  onRefreshOrders: () => void;
}

export const KitchenDisplaySystem: React.FC<KitchenDisplaySystemProps> = ({
  orders,
  onUpdateStatus,
  onRefreshOrders
}) => {
  const [filter, setFilter] = useState<'all' | 'accepted' | 'preparing' | 'ready'>('all');
  const [currentTime, setCurrentTime] = useState(Date.now());

  // Update timer every 15s to keep elapsed cooking times accurate
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(Date.now()), 15000);
    return () => clearInterval(timer);
  }, []);

  // Filter kitchen-relevant orders
  const kitchenOrders = orders.filter(
    o => o.status === 'Accepted' || o.status === 'Preparing' || o.status === 'Ready'
  );

  const acceptedOrders = kitchenOrders.filter(o => o.status === 'Accepted');
  const preparingOrders = kitchenOrders.filter(o => o.status === 'Preparing');
  const readyOrders = kitchenOrders.filter(o => o.status === 'Ready');

  const getElapsedMinutes = (dateStr: string): number => {
    const diff = currentTime - new Date(dateStr).getTime();
    return Math.max(0, Math.floor(diff / (60 * 1000)));
  };

  const renderOrderCard = (order: Order) => {
    const elapsed = getElapsedMinutes(order.createdAt);
    const isLate = elapsed > 15;

    return (
      <div
        key={order.id}
        className={`bg-white rounded-2xl border p-4 shadow-sm space-y-3 transition-all ${
          order.status === 'Ready'
            ? 'border-emerald-300 bg-emerald-50/20'
            : order.status === 'Preparing'
            ? 'border-amber-300 bg-amber-50/20 ring-1 ring-amber-300/40'
            : 'border-slate-200'
        }`}
      >
        {/* Card Header: Token & Timer */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-xl bg-slate-900 text-white font-mono font-black text-sm tracking-wide">
              {order.tokenNumber}
            </span>
            <div>
              <p className="text-[11px] font-mono font-bold text-slate-700">{order.orderNumber}</p>
              <p className="text-[10px] text-slate-500">{order.studentName}</p>
            </div>
          </div>

          <div
            className={`flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-mono font-bold ${
              isLate ? 'bg-red-100 text-red-700 animate-pulse' : 'bg-slate-100 text-slate-600'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{elapsed}m</span>
          </div>
        </div>

        {/* Ordered Food Checklist */}
        <div className="space-y-1.5">
          {order.items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between text-xs py-1 px-2 rounded-lg bg-slate-50 border border-slate-100"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-xs shrink-0 ${
                    item.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                  }`}
                />
                <span className="font-bold text-slate-900">{item.quantity}x</span>
                <span className="font-medium text-slate-800">{item.foodName}</span>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">
                {item.category}
              </span>
            </div>
          ))}
        </div>

        {/* Special Instructions */}
        {order.specialInstructions && (
          <div className="p-2 bg-amber-50/80 rounded-lg border border-amber-200 text-amber-900 text-xs flex items-start gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
            <p className="text-[11px] font-medium italic">
              "{order.specialInstructions}"
            </p>
          </div>
        )}

        {/* Action Button depending on current status */}
        <div className="pt-1">
          {order.status === 'Accepted' && (
            <button
              onClick={() => onUpdateStatus(order.id, 'Preparing')}
              className="w-full py-2 bg-amber-600 hover:bg-amber-700 active:scale-98 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-all"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Start Cooking</span>
            </button>
          )}

          {order.status === 'Preparing' && (
            <button
              onClick={() => onUpdateStatus(order.id, 'Ready')}
              className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-all"
            >
              <Check className="w-4 h-4 stroke-[3]" />
              <span>Mark as Ready for Pickup</span>
            </button>
          )}

          {order.status === 'Ready' && (
            <button
              onClick={() => onUpdateStatus(order.id, 'Completed')}
              className="w-full py-2 bg-slate-900 hover:bg-slate-800 active:scale-98 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-all"
            >
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>Handover & Complete Order</span>
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* KDS Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900 text-white p-5 rounded-2xl shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
            <ChefHat className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black tracking-tight">KITCHEN DISPLAY SYSTEM (KDS)</h1>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold">
                LIVE
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Live prep queue for Canteen Chefs. Completed orders automatically deduct ingredient stock!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={onRefreshOrders}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Refresh Queue</span>
          </button>
        </div>
      </div>

      {/* 3-Column Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Column 1: Accepted (To Prepare) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-3 py-2 bg-blue-50 border border-blue-200 rounded-xl">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse"></span>
              <h2 className="text-xs font-bold text-blue-900 uppercase tracking-wider">
                1. To Prepare (Accepted)
              </h2>
            </div>
            <span className="px-2 py-0.5 bg-blue-200/80 text-blue-900 font-mono font-bold text-xs rounded-full">
              {acceptedOrders.length}
            </span>
          </div>

          <div className="space-y-3 min-h-[300px]">
            {acceptedOrders.length === 0 ? (
              <div className="p-8 border-2 border-dashed border-slate-200 rounded-xl text-center text-xs text-slate-400">
                No orders waiting to start
              </div>
            ) : (
              acceptedOrders.map(renderOrderCard)
            )}
          </div>
        </div>

        {/* Column 2: Preparing (In Cooking) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-3 py-2 bg-amber-50 border border-amber-200 rounded-xl">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-600" />
              <h2 className="text-xs font-bold text-amber-900 uppercase tracking-wider">
                2. Cooking Now (Preparing)
              </h2>
            </div>
            <span className="px-2 py-0.5 bg-amber-200/80 text-amber-900 font-mono font-bold text-xs rounded-full">
              {preparingOrders.length}
            </span>
          </div>

          <div className="space-y-3 min-h-[300px]">
            {preparingOrders.length === 0 ? (
              <div className="p-8 border-2 border-dashed border-slate-200 rounded-xl text-center text-xs text-slate-400">
                No food currently in the pan
              </div>
            ) : (
              preparingOrders.map(renderOrderCard)
            )}
          </div>
        </div>

        {/* Column 3: Ready (Waiting for Student Pickup) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-3 py-2 bg-emerald-50 border border-emerald-200 rounded-xl">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <h2 className="text-xs font-bold text-emerald-900 uppercase tracking-wider">
                3. Ready at Counter
              </h2>
            </div>
            <span className="px-2 py-0.5 bg-emerald-200/80 text-emerald-900 font-mono font-bold text-xs rounded-full">
              {readyOrders.length}
            </span>
          </div>

          <div className="space-y-3 min-h-[300px]">
            {readyOrders.length === 0 ? (
              <div className="p-8 border-2 border-dashed border-slate-200 rounded-xl text-center text-xs text-slate-400">
                No orders waiting at pickup window
              </div>
            ) : (
              readyOrders.map(renderOrderCard)
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
