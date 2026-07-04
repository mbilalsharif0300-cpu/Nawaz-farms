import React, { useState } from 'react';
import { CartItem, StoreSettings } from '../types';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag, Truck, AlertCircle, ShoppingCart } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  settings: StoreSettings;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onProceedToCheckout: (discountAmount: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  settings,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout,
}) => {
  const [couponInput, setCouponInput] = useState<string>('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discountPercent: number } | null>(null);
  const [couponError, setCouponError] = useState<string>('');

  if (!isOpen) return null;

  const itemsSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  
  const discountAmount = appliedCoupon 
    ? Math.round((itemsSubtotal * appliedCoupon.discountPercent) / 100)
    : 0;

  const isFreeDelivery = itemsSubtotal >= settings.minOrderForFreeDelivery || itemsSubtotal === 0;
  const deliveryFee = isFreeDelivery ? 0 : settings.deliveryFee;
  const remainingForFreeDelivery = Math.max(0, settings.minOrderForFreeDelivery - itemsSubtotal);
  const freeDeliveryProgress = Math.min(100, (itemsSubtotal / settings.minOrderForFreeDelivery) * 100);

  const grandTotal = Math.max(0, itemsSubtotal - discountAmount + deliveryFee);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const code = couponInput.trim().toUpperCase();

    if (code === 'FRESH10' || code === 'WELCOME10') {
      setAppliedCoupon({ code, discountPercent: 10 });
      setCouponInput('');
    } else if (code === 'ORGANIC15') {
      setAppliedCoupon({ code, discountPercent: 15 });
      setCouponInput('');
    } else {
      setCouponError('Invalid promo code. Try "FRESH10" for 10% OFF');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity" 
        onClick={onClose} 
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-gray-200">
          
          {/* Header */}
          <div className="p-4 sm:p-5 bg-emerald-900 text-white flex items-center justify-between border-b border-emerald-800">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-emerald-300" />
              <h3 className="font-bold text-lg">Your Cart</h3>
              <span className="bg-emerald-700 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {cart.reduce((sum, i) => sum + i.quantity, 0)} items
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-lg hover:bg-emerald-800 text-emerald-200 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            
            {/* Free Delivery Tracker Bar */}
            {cart.length > 0 && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs space-y-2">
                <div className="flex items-center justify-between text-emerald-900 font-semibold">
                  <span className="flex items-center space-x-1">
                    <Truck className="w-4 h-4 text-emerald-700" />
                    <span>
                      {isFreeDelivery 
                        ? 'Qualifies for FREE Delivery in Lahore!' 
                        : `Add ${settings.currencySymbol} ${remainingForFreeDelivery} more for FREE Delivery`}
                    </span>
                  </span>
                </div>
                <div className="w-full bg-emerald-200/80 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-emerald-700 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${freeDeliveryProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Cart Items List */}
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto text-2xl">
                  <ShoppingCart className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-gray-800">Your Cart is Empty</h4>
                <p className="text-xs text-gray-500 max-w-xs mx-auto">
                  Add fresh fruits and vegetables to send your order via WhatsApp!
                </p>
                <button
                  onClick={onClose}
                  className="mt-2 inline-flex items-center space-x-2 bg-emerald-800 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-emerald-900 transition-colors cursor-pointer"
                >
                  <span>Explore Nawaz Farms Produce</span>
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-gray-500 pb-1 border-b border-gray-100">
                  <span>Selected Produce</span>
                  <button
                    onClick={onClearCart}
                    className="text-rose-600 hover:text-rose-700 font-semibold flex items-center space-x-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Clear Cart</span>
                  </button>
                </div>

                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center justify-between bg-gray-50 p-3 rounded-xl border border-gray-200 hover:border-emerald-300 transition-all space-x-3"
                  >
                    {/* Item Thumbnail */}
                    <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden shrink-0 flex items-center justify-center">
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>

                    {/* Name & Unit Price */}
                    <div className="flex-1 min-w-0">
                      <h5 className="font-bold text-gray-900 text-xs sm:text-sm line-clamp-1">
                        {item.product.name}
                      </h5>
                      <p className="text-[11px] text-gray-500">
                        {settings.currencySymbol} {item.product.price} / {item.product.unit}
                      </p>
                    </div>

                    {/* Stepper Controls */}
                    <div className="flex items-center space-x-1.5 bg-white border border-gray-200 rounded-lg p-1 shrink-0">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, -1)}
                        className="w-6 h-6 rounded bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center text-xs font-bold cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-black text-gray-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, 1)}
                        className="w-6 h-6 rounded bg-emerald-700 hover:bg-emerald-800 text-white flex items-center justify-center text-xs font-bold cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Total Price & Delete */}
                    <div className="text-right shrink-0">
                      <span className="font-bold text-xs text-emerald-900 block">
                        {settings.currencySymbol} {item.product.price * item.quantity}
                      </span>
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-[10px] text-rose-500 hover:text-rose-700 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Promo Coupon Code Form */}
            {cart.length > 0 && (
              <div className="pt-2">
                {appliedCoupon ? (
                  <div className="bg-emerald-50 border border-emerald-300 rounded-xl p-2.5 flex items-center justify-between text-xs text-emerald-900">
                    <span className="flex items-center space-x-1.5 font-bold">
                      <Tag className="w-4 h-4 text-emerald-700" />
                      <span>Code <strong>{appliedCoupon.code}</strong> Applied ({appliedCoupon.discountPercent}% OFF)</span>
                    </span>
                    <button
                      onClick={() => setAppliedCoupon(null)}
                      className="text-rose-600 font-bold hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <div className="relative flex-1">
                        <Tag className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value)}
                          placeholder="Promo code (e.g. FRESH10)"
                          className="w-full pl-8 pr-3 py-2 text-xs border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 uppercase"
                        />
                      </div>
                      <button
                        type="submit"
                        className="bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold px-3 py-2 rounded-xl transition-colors cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {couponError && (
                      <p className="text-[11px] text-rose-600 flex items-center space-x-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{couponError}</span>
                      </p>
                    )}
                  </form>
                )}
              </div>
            )}

          </div>

          {/* Footer & Grand Total */}
          {cart.length > 0 && (
            <div className="p-4 sm:p-5 bg-gray-50 border-t border-gray-200 space-y-3">
              <div className="space-y-1.5 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>Items Subtotal</span>
                  <span className="font-semibold text-gray-900">{settings.currencySymbol} {itemsSubtotal}</span>
                </div>

                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Discount ({appliedCoupon.code})</span>
                    <span>-{settings.currencySymbol} {discountAmount}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span className="font-semibold text-gray-900">
                    {deliveryFee === 0 ? (
                      <strong className="text-emerald-700">FREE</strong>
                    ) : (
                      `${settings.currencySymbol} ${deliveryFee}`
                    )}
                  </span>
                </div>

                <div className="flex justify-between text-base font-extrabold text-emerald-950 pt-2 border-t border-gray-200">
                  <span>Grand Total</span>
                  <span className="text-lg text-emerald-800">{settings.currencySymbol} {grandTotal}</span>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onProceedToCheckout(discountAmount)}
                className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center space-x-2 shadow-md transition-all cursor-pointer"
              >
                <span>Proceed to Order Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
