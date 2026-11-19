// src/components/student/StudentCartModal.tsx
import React, { useState } from 'react';
import { CartItem, CanteenSettings } from '../../types';
import {
  X,
  Plus,
  Minus,
  Trash2,
  Tag,
  ArrowRight,
  ShoppingBag,
  Sparkles,
  MessageSquare
} from 'lucide-react';

interface StudentCartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (foodId: string, delta: number) => void;
  onRemoveItem: (foodId: string) => void;
  onClearCart: () => void;
  onProceedToCheckout: (discount: number, note: string) => void;
  settings: CanteenSettings;
}

export const StudentCartModal: React.FC<StudentCartModalProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout,
  settings
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscountPercent, setAppliedDiscountPercent] = useState<number>(0);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [specialNote, setSpecialNote] = useState('');

  if (!isOpen) return null;

  const itemSubtotal = cart.reduce((sum, item) => sum + item.itemSubtotal, 0);
  const taxAmount = Number(((itemSubtotal * settings.taxRatePercent) / 100).toFixed(2));
  const discountAmount = Number(((itemSubtotal * appliedDiscountPercent) / 100).toFixed(2));
  const grandTotal = Number((itemSubtotal + taxAmount - discountAmount).toFixed(2));

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (code === 'STUDENT10') {
      setAppliedDiscountPercent(10);
      setCouponError(null);
    } else if (code === 'CAMPUS20' && itemSubtotal >= 200) {
      setAppliedDiscountPercent(20);
      setCouponError(null);
    } else if (code === 'CAMPUS20') {
      setCouponError('CAMPUS20 requires a minimum order of ₹200');
    } else {
      setCouponError('Invalid coupon code. Try STUDENT10');
    }
  };

  const handleProceed = () => {
    onProceedToCheckout(discountAmount, specialNote);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-900/60 backdrop-blur-xs">
      <div className="w-full max-w-md h-full bg-white shadow-2xl flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Your Canteen Cart</h2>
              <p className="text-[11px] text-slate-500">
                {cart.length} {cart.length === 1 ? 'item' : 'items'} selected
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-slate-800 text-sm">Your cart is empty</h3>
              <p className="text-xs text-slate-500 max-w-xs">
                Browse our delicious Indian canteen menu and add some snacks or meals!
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-xs font-semibold text-slate-600">Selected Items</span>
                <button
                  onClick={onClearCart}
                  className="text-xs text-red-600 hover:text-red-700 font-semibold"
                >
                  Clear All
                </button>
              </div>

              <div className="space-y-3">
                {cart.map(item => (
                  <div
                    key={item.foodItem.id}
                    className="p-3 rounded-xl border border-slate-200 bg-white flex items-center gap-3 shadow-xs"
                  >
                    <img
                      src={item.foodItem.imageUrl}
                      alt={item.foodItem.name}
                      className="w-14 h-14 rounded-lg object-cover bg-slate-100 shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`w-2 h-2 rounded-xs shrink-0 ${
                            item.foodItem.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                          }`}
                        />
                        <h4 className="font-bold text-slate-900 text-xs truncate">
                          {item.foodItem.name}
                        </h4>
                      </div>
                      <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                        ₹{item.unitPrice} each
                      </p>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-1.5 bg-slate-100 rounded-lg p-1 shrink-0">
                      <button
                        onClick={() => onUpdateQuantity(item.foodItem.id, -1)}
                        className="w-6 h-6 rounded-md bg-white hover:bg-slate-200 text-slate-700 flex items-center justify-center text-xs shadow-xs"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-5 text-center font-mono font-bold text-xs text-slate-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.foodItem.id, 1)}
                        disabled={item.quantity >= item.foodItem.availableQuantity}
                        className="w-6 h-6 rounded-md bg-amber-600 hover:bg-amber-700 text-white flex items-center justify-center text-xs shadow-xs disabled:opacity-50"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Item Total */}
                    <div className="text-right shrink-0 w-14">
                      <span className="font-mono font-bold text-xs text-slate-900">
                        ₹{item.itemSubtotal}
                      </span>
                      <button
                        onClick={() => onRemoveItem(item.foodItem.id)}
                        className="block text-[10px] text-red-500 hover:text-red-700 mt-1 ml-auto"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Special Instructions Note */}
              <div className="space-y-1 pt-2">
                <label className="text-[11px] font-semibold text-slate-700 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-amber-600" />
                  <span>Cooking Instructions / Dietary Notes (Optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Extra spicy, less oil, no onions..."
                  value={specialNote}
                  onChange={e => setSpecialNote(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              {/* Coupon Code Section */}
              <div className="pt-2">
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Coupon: STUDENT10"
                      value={couponCode}
                      onChange={e => setCouponCode(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs uppercase font-mono bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
                  >
                    Apply
                  </button>
                </form>

                {appliedDiscountPercent > 0 && (
                  <div className="flex items-center gap-1.5 text-emerald-700 text-xs font-semibold mt-1.5 bg-emerald-50 p-2 rounded-lg border border-emerald-200">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{appliedDiscountPercent}% Student Discount Applied!</span>
                  </div>
                )}
                {couponError && (
                  <p className="text-red-500 text-[11px] mt-1 font-medium">{couponError}</p>
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer Summary & Checkout CTA */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-slate-200 bg-slate-50 space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span className="font-mono">₹{itemSubtotal.toFixed(2)}</span>
              </div>
              {settings.taxRatePercent > 0 && (
                <div className="flex justify-between text-slate-600">
                  <span>Canteen GST ({settings.taxRatePercent}%)</span>
                  <span className="font-mono">₹{taxAmount.toFixed(2)}</span>
                </div>
              )}
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Discount</span>
                  <span className="font-mono">-₹{discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold text-slate-900 pt-2 border-t border-slate-200">
                <span>Total Payable</span>
                <span className="font-mono text-base text-emerald-700">₹{grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleProceed}
              className="w-full py-3 bg-amber-600 hover:bg-amber-700 active:scale-98 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-amber-600/20 transition-all"
            >
              <span>Proceed to Payment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
