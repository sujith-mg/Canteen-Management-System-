// src/components/admin/OrderManagement.tsx
import React, { useState } from 'react';
import { Order, OrderStatus, CanteenSettings } from '../../types';
import {
  Search,
  Filter,
  CheckCircle,
  Clock,
  XCircle,
  ChefHat,
  FileText,
  AlertTriangle,
  RotateCcw,
  Check,
  X,
  Play
} from 'lucide-react';
import { DigitalReceiptModal } from '../common/DigitalReceiptModal';

interface OrderManagementProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, newStatus: OrderStatus, reason?: string) => void;
  onRefreshOrders: () => void;
  settings: CanteenSettings;
}

export const OrderManagement: React.FC<OrderManagementProps> = ({
  orders,
  onUpdateOrderStatus,
  onRefreshOrders,
  settings
}) => {
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrderDetails, setSelectedOrderDetails] = useState<Order | null>(null);
  const [receiptOrder, setReceiptOrder] = useState<Order | null>(null);

  const statuses: (OrderStatus | 'All')[] = [
    'All',
    'Pending',
    'Accepted',
    'Preparing',
    'Ready',
    'Completed',
    'Cancelled'
  ];

  const filteredOrders = orders.filter(o => {
    if (selectedStatus !== 'All' && o.status !== selectedStatus) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        o.orderNumber.toLowerCase().includes(q) ||
        o.tokenNumber.toLowerCase().includes(q) ||
        o.studentName.toLowerCase().includes(q) ||
        o.studentRollNo.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">Order Management Center</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Accept incoming student tokens, dispatch to kitchen, monitor cooking queue, and finalize handovers.
          </p>
        </div>

        <button
          onClick={onRefreshOrders}
          className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Refresh Orders</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by Order ID, Token #, Student Name, or Roll No..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-xs"
          />
        </div>

        {/* Status Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {statuses.map(st => {
            const count = st === 'All' ? orders.length : orders.filter(o => o.status === st).length;
            return (
              <button
                key={st}
                onClick={() => setSelectedStatus(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  selectedStatus === st
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <span>{st}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    selectedStatus === st ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px] tracking-wider">
                <th className="py-3 px-4">Token & Order ID</th>
                <th className="py-3 px-4">Student Info</th>
                <th className="py-3 px-4">Items Ordered</th>
                <th className="py-3 px-4">Amount & Payment</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right">Workflow Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    No orders matching selected criteria
                  </td>
                </tr>
              ) : (
                filteredOrders.map(order => (
                  <tr key={order.id} className="hover:bg-slate-50/70 transition-colors">
                    {/* Token & Order ID */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <span className="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-300 font-mono font-black text-amber-950 text-xs">
                          {order.tokenNumber}
                        </span>
                        <div>
                          <p className="font-mono font-bold text-slate-900">{order.orderNumber}</p>
                          <p className="text-[10px] text-slate-400">
                            {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Student Info */}
                    <td className="py-3 px-4">
                      <p className="font-bold text-slate-800">{order.studentName}</p>
                      <p className="font-mono text-[10px] text-slate-500">Roll: {order.studentRollNo}</p>
                    </td>

                    {/* Items Ordered */}
                    <td className="py-3 px-4">
                      <div className="space-y-0.5 max-w-[200px]">
                        {order.items.slice(0, 2).map((it, idx) => (
                          <div key={idx} className="flex items-center gap-1.5 text-slate-700 truncate">
                            <span className={`w-1.5 h-1.5 rounded-xs ${it.isVeg ? 'bg-emerald-600' : 'bg-red-600'}`} />
                            <span className="truncate">{it.quantity}x {it.foodName}</span>
                          </div>
                        ))}
                        {order.items.length > 2 && (
                          <span className="text-[10px] text-slate-400 font-medium">
                            +{order.items.length - 2} more items...
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Amount & Payment */}
                    <td className="py-3 px-4">
                      <p className="font-mono font-bold text-slate-900 text-sm">₹{order.grandTotal.toFixed(2)}</p>
                      <span className="text-[10px] uppercase font-bold text-slate-500">
                        {order.paymentMethod} • {order.paymentStatus}
                      </span>
                    </td>

                    {/* Status Badge */}
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          order.status === 'Completed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : order.status === 'Ready'
                            ? 'bg-amber-100 text-amber-900 ring-1 ring-amber-300'
                            : order.status === 'Preparing'
                            ? 'bg-blue-100 text-blue-800'
                            : order.status === 'Accepted'
                            ? 'bg-purple-100 text-purple-800'
                            : order.status === 'Cancelled'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        ● {order.status}
                      </span>
                    </td>

                    {/* Workflow Actions */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {/* Pending: Accept or Reject */}
                        {order.status === 'Pending' && (
                          <>
                            <button
                              onClick={() => onUpdateOrderStatus(order.id, 'Accepted')}
                              className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow-xs transition-colors"
                              title="Accept Order"
                            >
                              <Check className="w-3 h-3 stroke-[3]" />
                              <span>Accept</span>
                            </button>
                            <button
                              onClick={() => {
                                const reason = window.prompt('Reason for order rejection:', 'Out of stock or kitchen closed');
                                if (reason !== null) {
                                  onUpdateOrderStatus(order.id, 'Cancelled', reason);
                                }
                              }}
                              className="px-2 py-1 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-xs font-bold border border-red-200 transition-colors"
                              title="Reject Order"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </>
                        )}

                        {/* Accepted: Move to Preparing */}
                        {order.status === 'Accepted' && (
                          <button
                            onClick={() => onUpdateOrderStatus(order.id, 'Preparing')}
                            className="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow-xs transition-colors"
                          >
                            <Play className="w-3 h-3 fill-white" />
                            <span>Prepare</span>
                          </button>
                        )}

                        {/* Preparing: Move to Ready */}
                        {order.status === 'Preparing' && (
                          <button
                            onClick={() => onUpdateOrderStatus(order.id, 'Ready')}
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow-xs transition-colors"
                          >
                            <CheckCircle className="w-3 h-3" />
                            <span>Ready</span>
                          </button>
                        )}

                        {/* Ready: Move to Completed */}
                        {order.status === 'Ready' && (
                          <button
                            onClick={() => onUpdateOrderStatus(order.id, 'Completed')}
                            className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow-xs transition-colors"
                          >
                            <Check className="w-3 h-3 stroke-[3]" />
                            <span>Handover</span>
                          </button>
                        )}

                        {/* View Receipt */}
                        <button
                          onClick={() => setReceiptOrder(order)}
                          className="p-1 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                          title="Print Receipt"
                        >
                          <FileText className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Digital Receipt Modal */}
      <DigitalReceiptModal
        order={receiptOrder}
        settings={settings}
        isOpen={!!receiptOrder}
        onClose={() => setReceiptOrder(null)}
      />
    </div>
  );
};
