// src/components/student/LiveOrderTracker.tsx
import React, { useState } from 'react';
import { Order, OrderStatus, CanteenSettings } from '../../types';
import {
  Clock,
  CheckCircle,
  ChefHat,
  BellRing,
  ShoppingBag,
  XCircle,
  FileText,
  AlertTriangle,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { DigitalReceiptModal } from '../common/DigitalReceiptModal';

interface LiveOrderTrackerProps {
  orders: Order[];
  onCancelOrder: (orderId: string) => void;
  onRefreshOrders: () => void;
  settings: CanteenSettings;
  onNavigateToMenu: () => void;
}

export const LiveOrderTracker: React.FC<LiveOrderTrackerProps> = ({
  orders,
  onCancelOrder,
  onRefreshOrders,
  settings,
  onNavigateToMenu
}) => {
  const [selectedReceiptOrder, setSelectedReceiptOrder] = useState<Order | null>(null);

  // Active orders (not completed, not cancelled) sorted latest first
  const activeOrders = orders.filter(
    o => o.status !== 'Completed' && o.status !== 'Cancelled'
  );

  const getStepNumber = (status: OrderStatus): number => {
    switch (status) {
      case 'Pending':
        return 1;
      case 'Accepted':
        return 2;
      case 'Preparing':
        return 3;
      case 'Ready':
        return 4;
      case 'Completed':
        return 5;
      case 'Cancelled':
        return 0;
      default:
        return 1;
    }
  };

  const steps = [
    { num: 1, label: 'Order Placed', desc: 'Awaiting admin acceptance' },
    { num: 2, label: 'Accepted', desc: 'Sent to kitchen queue' },
    { num: 3, label: 'Cooking', desc: 'Chef preparing fresh' },
    { num: 4, label: 'Ready for Pickup', desc: 'Collect at counter window' },
    { num: 5, label: 'Completed', desc: 'Enjoy your meal!' }
  ];

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <BellRing className="w-5 h-5 text-amber-600 animate-pulse" />
            <h1 className="text-xl font-extrabold text-slate-900">Live Order Tracker</h1>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time status of your food preparation and counter collection tokens.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={onRefreshOrders}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>
          <button
            onClick={onNavigateToMenu}
            className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-colors shadow-xs"
          >
            Order More Food
          </button>
        </div>
      </div>

      {activeOrders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto space-y-3">
          <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h2 className="text-base font-bold text-slate-900">No Active Orders</h2>
          <p className="text-xs text-slate-500">
            You don't have any ongoing food orders right now. Check our menu to order fresh breakfast, lunch, snacks, or beverages!
          </p>
          <button
            onClick={onNavigateToMenu}
            className="mt-3 px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
          >
            Browse Canteen Menu
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {activeOrders.map(order => {
            const currentStep = getStepNumber(order.status);
            const isReady = order.status === 'Ready';
            const isPending = order.status === 'Pending';

            return (
              <div
                key={order.id}
                className={`bg-white rounded-2xl border transition-all overflow-hidden shadow-xs ${
                  isReady ? 'border-amber-400 ring-2 ring-amber-400/40' : 'border-slate-200'
                }`}
              >
                {/* Banner when ready */}
                {isReady && (
                  <div className="bg-gradient-to-r from-amber-500 to-emerald-600 text-white px-6 py-2.5 flex items-center justify-between text-xs font-bold animate-pulse">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      <span>YOUR ORDER IS READY AT THE COLLECTION COUNTER!</span>
                    </div>
                    <span>TOKEN #{order.tokenNumber}</span>
                  </div>
                )}

                <div className="p-6 space-y-6">
                  {/* Order Top Bar with Big Token Callout */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-4">
                      {/* Token Badge */}
                      <div className="px-4 py-2.5 bg-amber-50 rounded-xl border border-amber-300 text-center">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 block">
                          Token
                        </span>
                        <span className="text-3xl font-black text-amber-950 font-mono">
                          {order.tokenNumber}
                        </span>
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-mono font-bold text-slate-900 text-sm">
                            {order.orderNumber}
                          </h3>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                              order.status === 'Ready'
                                ? 'bg-emerald-100 text-emerald-800'
                                : order.status === 'Preparing'
                                ? 'bg-amber-100 text-amber-800'
                                : order.status === 'Accepted'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            ● {order.status}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">
                          Ordered at {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {order.items.length} items
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 self-end sm:self-auto">
                      <button
                        onClick={() => setSelectedReceiptOrder(order)}
                        className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl flex items-center gap-1.5 transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Digital Receipt</span>
                      </button>

                      {isPending && (
                        <button
                          onClick={() => {
                            if (window.confirm('Are you sure you want to cancel this order?')) {
                              onCancelOrder(order.id);
                            }
                          }}
                          className="px-3.5 py-2 text-xs font-bold text-red-600 hover:text-white hover:bg-red-600 bg-red-50 rounded-xl border border-red-200 flex items-center gap-1.5 transition-colors"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Cancel Order</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* 5-Step Visual Progress Tracker */}
                  <div className="py-2">
                    <div className="grid grid-cols-5 gap-2 relative">
                      {steps.map(step => {
                        const isDone = currentStep >= step.num;
                        const isCurrent = currentStep === step.num;

                        return (
                          <div key={step.num} className="text-center relative">
                            {/* Circle Indicator */}
                            <div
                              className={`w-9 h-9 mx-auto rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                                isCurrent
                                  ? 'bg-amber-600 text-white ring-4 ring-amber-100 shadow-md scale-110'
                                  : isDone
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-slate-100 text-slate-400'
                              }`}
                            >
                              {isDone && !isCurrent ? (
                                <CheckCircle className="w-4 h-4" />
                              ) : step.num === 3 ? (
                                <ChefHat className="w-4 h-4" />
                              ) : (
                                step.num
                              )}
                            </div>

                            <p
                              className={`text-[11px] font-bold mt-2 truncate ${
                                isCurrent
                                  ? 'text-amber-800'
                                  : isDone
                                  ? 'text-slate-900'
                                  : 'text-slate-400'
                              }`}
                            >
                              {step.label}
                            </p>
                            <p className="text-[9px] text-slate-500 hidden sm:block mt-0.5 line-clamp-1">
                              {step.desc}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Ordered Items Summary */}
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                      Ordered Food Items
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {order.items.map((it, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-2 bg-white rounded-lg border border-slate-200 shadow-2xs"
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-2 h-2 rounded-xs ${
                                it.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                              }`}
                            />
                            <span className="font-semibold text-slate-800">
                              {it.quantity}x {it.foodName}
                            </span>
                          </div>
                          <span className="font-mono text-slate-600">₹{it.subtotal}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs font-bold text-slate-900">
                      <span>Total Amount ({order.paymentMethod.toUpperCase()} Paid)</span>
                      <span className="font-mono text-amber-700 text-sm">
                        ₹{order.grandTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Digital Receipt Modal */}
      <DigitalReceiptModal
        order={selectedReceiptOrder}
        settings={settings}
        isOpen={!!selectedReceiptOrder}
        onClose={() => setSelectedReceiptOrder(null)}
      />
    </div>
  );
};
