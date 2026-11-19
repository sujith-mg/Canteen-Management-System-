// src/components/common/DigitalReceiptModal.tsx
import React from 'react';
import { Order, CanteenSettings } from '../../types';
import { X, Printer, CheckCircle, Clock, Utensils, QrCode } from 'lucide-react';

interface DigitalReceiptModalProps {
  order: Order | null;
  settings: CanteenSettings;
  isOpen: boolean;
  onClose: () => void;
}

export const DigitalReceiptModal: React.FC<DigitalReceiptModalProps> = ({
  order,
  settings,
  isOpen,
  onClose
}) => {
  if (!isOpen || !order) return null;

  const handlePrint = () => {
    window.print();
  };

  const formattedDate = new Date(order.createdAt).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white">
          <div className="flex items-center gap-2">
            <Utensils className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-sm tracking-wide">DIGITAL CANTEEN TOKEN & RECEIPT</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Receipt Body */}
        <div id="printable-receipt-container" className="p-6 text-slate-800 font-sans">
          {/* Canteen Header */}
          <div className="text-center pb-4 border-b border-dashed border-slate-300">
            <h2 className="text-lg font-black tracking-tight text-slate-900">{settings.canteenName}</h2>
            <p className="text-xs text-slate-600 font-medium">{settings.campusName}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">{settings.location}</p>
            <p className="text-[11px] text-slate-500">Contact: {settings.contactNumber}</p>
          </div>

          {/* Big Token Number Callout */}
          <div className="my-4 p-4 bg-amber-50 border-2 border-dashed border-amber-300 rounded-xl text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">Counter Pickup Token</p>
            <p className="text-4xl font-black text-amber-900 tracking-tight my-1">{order.tokenNumber}</p>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-200/60 text-amber-900">
              <Clock className="w-3 h-3" />
              <span>Status: {order.status}</span>
            </div>
          </div>

          {/* Order & Student Meta */}
          <div className="grid grid-cols-2 gap-2 text-xs py-2 border-b border-slate-200">
            <div>
              <span className="text-slate-500">Order ID:</span>
              <p className="font-mono font-bold text-slate-800">{order.orderNumber}</p>
            </div>
            <div>
              <span className="text-slate-500">Date & Time:</span>
              <p className="font-medium text-slate-800">{formattedDate}</p>
            </div>
            <div>
              <span className="text-slate-500">Student:</span>
              <p className="font-semibold text-slate-800">{order.studentName}</p>
            </div>
            <div>
              <span className="text-slate-500">Roll No:</span>
              <p className="font-mono font-bold text-slate-800">{order.studentRollNo}</p>
            </div>
          </div>

          {/* Items Table */}
          <div className="py-3 border-b border-dashed border-slate-300">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-slate-500 uppercase tracking-wider text-[10px] border-b border-slate-200">
                  <th className="text-left py-1">Item</th>
                  <th className="text-center py-1">Qty</th>
                  <th className="text-right py-1">Rate</th>
                  <th className="text-right py-1">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {order.items.map((item, idx) => (
                  <tr key={idx} className="py-1.5">
                    <td className="py-1 text-slate-800 font-medium">
                      <div className="flex items-center gap-1">
                        <span className={`w-2 h-2 rounded-xs inline-block ${item.isVeg ? 'bg-emerald-600' : 'bg-red-600'}`}></span>
                        <span>{item.foodName}</span>
                      </div>
                    </td>
                    <td className="text-center font-mono py-1">{item.quantity}</td>
                    <td className="text-right font-mono text-slate-600 py-1">₹{item.price}</td>
                    <td className="text-right font-mono font-semibold text-slate-900 py-1">₹{item.subtotal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals Breakdown */}
          <div className="py-3 space-y-1 text-xs border-b border-slate-200">
            <div className="flex justify-between text-slate-600">
              <span>Items Subtotal:</span>
              <span className="font-mono">₹{order.itemSubtotal.toFixed(2)}</span>
            </div>
            {order.taxAmount > 0 && (
              <div className="flex justify-between text-slate-600">
                <span>Canteen GST ({settings.taxRatePercent}%):</span>
                <span className="font-mono">₹{order.taxAmount.toFixed(2)}</span>
              </div>
            )}
            {order.discountAmount > 0 && (
              <div className="flex justify-between text-emerald-600 font-medium">
                <span>Discount Promo:</span>
                <span className="font-mono">-₹{order.discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-bold text-slate-900 pt-1.5 border-t border-slate-200">
              <span>Grand Total:</span>
              <span className="font-mono text-base text-emerald-700">₹{order.grandTotal.toFixed(2)}</span>
            </div>
          </div>

          {/* Payment Info & Verification QR */}
          <div className="flex items-center justify-between pt-3 text-xs">
            <div>
              <div className="flex items-center gap-1.5 text-slate-700 font-semibold">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>Payment: {order.paymentMethod.toUpperCase()} ({order.paymentStatus.toUpperCase()})</span>
              </div>
              {order.transactionRef && (
                <p className="text-[11px] font-mono text-slate-500 mt-0.5">Ref: {order.transactionRef}</p>
              )}
              {order.specialInstructions && (
                <p className="text-[11px] text-amber-700 italic mt-1 max-w-[200px]">
                  Note: "{order.specialInstructions}"
                </p>
              )}
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-center p-1">
                <QrCode className="w-12 h-12 text-slate-800" />
              </div>
              <span className="text-[9px] text-slate-400 block mt-0.5">Scan to Verify</span>
            </div>
          </div>

          <div className="text-center mt-4 pt-3 border-t border-dashed border-slate-300 text-[11px] text-slate-500">
            <p>Please present this token at the collection counter when your number is called.</p>
            <p className="font-medium text-slate-700 mt-0.5">Thank you for dining with us! Have a great day.</p>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-end gap-3 px-6 py-3.5 bg-slate-50 border-t border-slate-200 no-print">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-200 rounded-lg transition-colors"
          >
            Close
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-2 text-xs font-bold bg-amber-600 hover:bg-amber-700 text-white rounded-lg flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>Print Receipt / Token</span>
          </button>
        </div>
      </div>
    </div>
  );
};
