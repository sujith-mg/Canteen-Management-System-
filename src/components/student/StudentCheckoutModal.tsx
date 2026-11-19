// src/components/student/StudentCheckoutModal.tsx
import React, { useState } from 'react';
import { CartItem, User, CanteenSettings, PaymentMethod, Order } from '../../types';
import {
  X,
  CreditCard,
  Banknote,
  QrCode,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Smartphone,
  Copy,
  Check
} from 'lucide-react';

interface StudentCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  currentUser: User;
  discountAmount: number;
  specialInstructions: string;
  settings: CanteenSettings;
  onOrderPlaced: (order: Order) => void;
}

export const StudentCheckoutModal: React.FC<StudentCheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  currentUser,
  discountAmount,
  specialInstructions,
  settings,
  onOrderPlaced
}) => {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [transactionRef, setTransactionRef] = useState(`UPI-${Date.now().toString().slice(-6)}`);
  const [isCopied, setIsCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedUpiApp, setSelectedUpiApp] = useState<'gpay' | 'phonepe' | 'paytm' | 'qr'>('qr');
  const [studentPhone, setStudentPhone] = useState(currentUser.phone || '+91 98765 43210');

  if (!isOpen || cart.length === 0) return null;

  const itemSubtotal = cart.reduce((sum, item) => sum + item.itemSubtotal, 0);
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const taxAmount = Number(((itemSubtotal * settings.taxRatePercent) / 100).toFixed(2));
  const grandTotal = Number(Math.max(0, itemSubtotal + taxAmount - discountAmount).toFixed(2));

  // UPI deep link & QR text
  const upiUrl = `upi://pay?pa=${encodeURIComponent(settings.upiId)}&pn=${encodeURIComponent(settings.upiMerchantName)}&am=${grandTotal}&cu=INR&tn=${encodeURIComponent('Campus Canteen Order')}`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(upiUrl)}`;

  const handleCopyUpi = () => {
    navigator.clipboard?.writeText(settings.upiId);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSimulateAppPay = (app: 'gpay' | 'phonepe' | 'paytm') => {
    setSelectedUpiApp(app);
    setTransactionRef(`${app.toUpperCase()}-TXN-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const orderItems = cart.map(item => ({
        foodItemId: item.foodItem.id,
        foodName: item.foodItem.name,
        category: item.foodItem.category,
        imageUrl: item.foodItem.imageUrl,
        price: item.foodItem.price,
        quantity: item.quantity,
        subtotal: item.itemSubtotal,
        isVeg: item.foodItem.isVeg
      }));

      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const newOrder: Order = {
        id: `ord-${Date.now()}`,
        orderNumber: `ORD-2026-${randomSuffix}`,
        tokenNumber: `T-${Math.floor(10 + Math.random() * 89)}`,
        studentId: currentUser.id,
        studentName: currentUser.name,
        studentRollNo: currentUser.rollNo || '22CS084',
        studentPhone,
        items: orderItems,
        totalQuantity,
        itemSubtotal,
        taxAmount,
        discountAmount,
        grandTotal,
        status: 'Pending',
        paymentMethod,
        paymentStatus: paymentMethod === 'upi' ? 'paid' : 'pending',
        transactionRef: paymentMethod === 'upi' ? transactionRef : undefined,
        specialInstructions: specialInstructions || undefined,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      setIsSubmitting(false);
      onOrderPlaced(newOrder);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white">
          <div className="flex items-center gap-2.5">
            <CreditCard className="w-5 h-5 text-amber-400" />
            <div>
              <h2 className="font-bold text-sm">Review & Complete Order</h2>
              <p className="text-[11px] text-slate-400">Campus Canteen Smart Checkout</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmitOrder} className="p-6 space-y-5">
          {/* Student Profile Confirmation */}
          <div className="p-3 bg-amber-50/70 rounded-xl border border-amber-200/80 flex items-center justify-between text-xs">
            <div>
              <span className="text-[10px] uppercase font-bold text-amber-800 block">Ordering Student</span>
              <p className="font-bold text-slate-900">{currentUser.name}</p>
              <p className="text-slate-600 font-mono">Roll: {currentUser.rollNo || '22CS084'} • {currentUser.department || 'B.Tech'}</p>
            </div>
            <div className="w-36">
              <label className="text-[10px] text-slate-500 font-medium block">Phone for SMS Alert</label>
              <input
                type="text"
                value={studentPhone}
                onChange={e => setStudentPhone(e.target.value)}
                className="w-full px-2 py-1 text-xs bg-white border border-slate-200 rounded-md font-mono"
                required
              />
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-800 block">Select Payment Mode</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`p-3.5 rounded-xl border-2 text-left transition-all flex items-start gap-3 ${
                  paymentMethod === 'upi'
                    ? 'border-amber-600 bg-amber-50/40 text-amber-950 shadow-xs'
                    : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                }`}
              >
                <div className={`p-2 rounded-lg ${paymentMethod === 'upi' ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                  <QrCode className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-xs">UPI Payment</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">Instant GPay / PhonePe / QR</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('cash')}
                className={`p-3.5 rounded-xl border-2 text-left transition-all flex items-start gap-3 ${
                  paymentMethod === 'cash'
                    ? 'border-amber-600 bg-amber-50/40 text-amber-950 shadow-xs'
                    : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                }`}
              >
                <div className={`p-2 rounded-lg ${paymentMethod === 'cash' ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                  <Banknote className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-xs">Cash on Counter</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">Pay at pickup window</p>
                </div>
              </button>
            </div>
          </div>

          {/* Realistic UPI Payment Details (When UPI selected) */}
          {paymentMethod === 'upi' && (
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="text-xs font-bold text-slate-800">Scan & Pay via UPI</span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  Verified Campus Gateway (Demo)
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                {/* QR Code */}
                <div className="bg-white p-2.5 rounded-xl border border-slate-200 shadow-xs text-center shrink-0">
                  <img
                    src={qrCodeUrl}
                    alt="Canteen UPI QR Code"
                    className="w-32 h-32 object-contain mx-auto"
                  />
                  <span className="text-[9px] font-mono text-slate-400 block mt-1">UPI: {settings.upiId}</span>
                </div>

                {/* Quick Simulation Options */}
                <div className="space-y-2.5 flex-1 w-full text-xs">
                  <div>
                    <span className="text-[11px] text-slate-500">Official Canteen VPA:</span>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="font-mono font-bold text-slate-900 bg-white px-2.5 py-1 rounded-md border border-slate-200 text-xs">
                        {settings.upiId}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyUpi}
                        className="px-2 py-1 text-[11px] bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-md flex items-center gap-1 font-medium transition-colors"
                      >
                        {isCopied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                        <span>{isCopied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] text-slate-500 block mb-1">Quick Pay with App Simulator:</span>
                    <div className="grid grid-cols-3 gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleSimulateAppPay('gpay')}
                        className={`py-1.5 px-2 rounded-lg font-bold text-[10px] border transition-colors flex items-center justify-center gap-1 ${
                          selectedUpiApp === 'gpay' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <Smartphone className="w-3 h-3" />
                        <span>Google Pay</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSimulateAppPay('phonepe')}
                        className={`py-1.5 px-2 rounded-lg font-bold text-[10px] border transition-colors flex items-center justify-center gap-1 ${
                          selectedUpiApp === 'phonepe' ? 'bg-purple-600 text-white border-purple-600' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <Smartphone className="w-3 h-3" />
                        <span>PhonePe</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSimulateAppPay('paytm')}
                        className={`py-1.5 px-2 rounded-lg font-bold text-[10px] border transition-colors flex items-center justify-center gap-1 ${
                          selectedUpiApp === 'paytm' ? 'bg-sky-600 text-white border-sky-600' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <Smartphone className="w-3 h-3" />
                        <span>Paytm</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] text-slate-600 font-medium block">
                      Transaction UTR / Reference No.
                    </label>
                    <input
                      type="text"
                      value={transactionRef}
                      onChange={e => setTransactionRef(e.target.value)}
                      placeholder="e.g. UPI-98472910"
                      className="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Cash Notice (When Cash Selected) */}
          {paymentMethod === 'cash' && (
            <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
              <Banknote className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Pay at Cashier Window</p>
                <p className="text-[11px] text-amber-800 mt-0.5">
                  Your token will be generated immediately. Please tender exact cash of <strong className="font-mono">₹{grandTotal}</strong> when you collect your order.
                </p>
              </div>
            </div>
          )}

          {/* Price Breakdown Card */}
          <div className="p-3.5 bg-slate-100 rounded-xl space-y-1.5 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Items Total ({totalQuantity} items):</span>
              <span className="font-mono font-medium">₹{itemSubtotal.toFixed(2)}</span>
            </div>
            {taxAmount > 0 && (
              <div className="flex justify-between text-slate-600">
                <span>Canteen GST ({settings.taxRatePercent}%):</span>
                <span className="font-mono font-medium">₹{taxAmount.toFixed(2)}</span>
              </div>
            )}
            {discountAmount > 0 && (
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>Student Discount:</span>
                <span className="font-mono">-₹{discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-bold text-slate-900 pt-1.5 border-t border-slate-200">
              <span>Grand Total:</span>
              <span className="font-mono text-base text-emerald-700">₹{grandTotal.toFixed(2)}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 bg-amber-600 hover:bg-amber-700 active:scale-98 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-md shadow-amber-600/20 transition-all disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Generating Token...</span>
              ) : (
                <>
                  <span>Confirm & Generate Token</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
