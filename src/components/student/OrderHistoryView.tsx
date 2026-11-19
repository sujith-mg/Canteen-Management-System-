// src/components/student/OrderHistoryView.tsx
import React, { useState } from 'react';
import { Order, CanteenSettings, FoodItem } from '../../types';
import {
  History,
  FileText,
  RotateCcw,
  CheckCircle,
  XCircle,
  Clock,
  ArrowRight,
  ShoppingBag
} from 'lucide-react';
import { DigitalReceiptModal } from '../common/DigitalReceiptModal';

interface OrderHistoryViewProps {
  orders: Order[];
  onReorder: (order: Order) => void;
  onTrackOrder: (orderId: string) => void;
  settings: CanteenSettings;
}

export const OrderHistoryView: React.FC<OrderHistoryViewProps> = ({
  orders,
  onReorder,
  onTrackOrder,
  settings
}) => {
  const [selectedReceipt, setSelectedReceipt] = useState<Order | null>(null);
  const [filter, setFilter] = useState<'all' | 'completed' | 'cancelled'>('all');

  const filteredOrders = orders.filter(o => {
    if (filter === 'completed') return o.status === 'Completed';
    if (filter === 'cancelled') return o.status === 'Cancelled';
    return true;
  });

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-amber-600" />
            <h1 className="text-xl font-extrabold text-slate-900">Your Order History</h1>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            View previous canteen food orders, download receipts, or reorder favorite items.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl text-xs font-semibold self-start sm:self-auto">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              filter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All Orders ({orders.length})
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              filter === 'completed' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Completed
          </button>
          <button
            onClick={() => setFilter('cancelled')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              filter === 'cancelled' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Cancelled
          </button>
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto space-y-3">
          <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mx-auto">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-800 text-sm">No Orders Found</h3>
          <p className="text-xs text-slate-500">
            You don't have any orders matching the selected filter.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map(order => {
            const isCompleted = order.status === 'Completed';
            const isCancelled = order.status === 'Cancelled';
            const isActive = !isCompleted && !isCancelled;

            return (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:border-slate-300 transition-all space-y-4"
              >
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-slate-900 text-sm">
                      {order.orderNumber}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-900 font-mono font-bold text-xs">
                      {order.tokenNumber}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        isCompleted
                          ? 'bg-emerald-100 text-emerald-800'
                          : isCancelled
                          ? 'bg-red-100 text-red-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      ● {order.status}
                    </span>
                  </div>

                  <span className="text-xs text-slate-500">
                    {new Date(order.createdAt).toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>

                {/* Items preview */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 text-xs">
                  {order.items.map((it, idx) => (
                    <div
                      key={idx}
                      className="p-2 bg-slate-50 rounded-lg flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2 truncate">
                        <span
                          className={`w-2 h-2 rounded-xs shrink-0 ${
                            it.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                          }`}
                        />
                        <span className="font-semibold text-slate-800 truncate">
                          {it.quantity}x {it.foodName}
                        </span>
                      </div>
                      <span className="font-mono text-slate-600 shrink-0 ml-2">₹{it.subtotal}</span>
                    </div>
                  ))}
                </div>

                {/* Footer Meta & Actions */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
                  <div className="flex items-center gap-4">
                    <div>
                      <span className="text-slate-500">Payment: </span>
                      <span className="font-bold text-slate-800 uppercase">
                        {order.paymentMethod} ({order.paymentStatus})
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500">Total: </span>
                      <span className="font-mono font-bold text-emerald-700 text-sm">
                        ₹{order.grandTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedReceipt(order)}
                      className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg flex items-center gap-1.5 transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Receipt</span>
                    </button>

                    {isActive ? (
                      <button
                        onClick={() => onTrackOrder(order.id)}
                        className="px-3.5 py-1.5 text-xs font-bold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg flex items-center gap-1.5 transition-colors"
                      >
                        <Clock className="w-3.5 h-3.5" />
                        <span>Track Live</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => onReorder(order)}
                        className="px-3.5 py-1.5 text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-lg flex items-center gap-1.5 transition-colors shadow-xs"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reorder</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Digital Receipt Modal */}
      <DigitalReceiptModal
        order={selectedReceipt}
        settings={settings}
        isOpen={!!selectedReceipt}
        onClose={() => setSelectedReceipt(null)}
      />
    </div>
  );
};
