import React, { useState } from 'react';
import { CustomerDetails, StoreSettings, CartItem } from '../types';
import { CheckCircle, ExternalLink, Copy, Check, ArrowLeft, MessageCircle, FileText } from 'lucide-react';

interface OrderConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  whatsappLink: string;
  rawMessage: string;
  cart: CartItem[];
  customer: CustomerDetails | null;
  settings: StoreSettings;
  discountAmount: number;
}

export const OrderConfirmationModal: React.FC<OrderConfirmationModalProps> = ({
  isOpen,
  onClose,
  whatsappLink,
  rawMessage,
  cart,
  customer,
  settings,
  discountAmount,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const itemsSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = itemsSubtotal >= settings.minOrderForFreeDelivery || itemsSubtotal === 0 ? 0 : settings.deliveryFee;
  const grandTotal = Math.max(0, itemsSubtotal - discountAmount + deliveryFee);

  const handleCopy = () => {
    navigator.clipboard.writeText(rawMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden border border-gray-200 my-8 text-center">
        
        {/* Top Header Banner */}
        <div className="p-6 bg-emerald-900 text-white space-y-2">
          <div className="w-16 h-16 bg-emerald-800 text-emerald-300 rounded-full flex items-center justify-center mx-auto ring-4 ring-emerald-700">
            <CheckCircle className="w-9 h-9 text-emerald-400" />
          </div>
          <h3 className="text-xl font-bold">Ready to Launch WhatsApp!</h3>
          <p className="text-xs text-emerald-200">
            Click below to open WhatsApp with your itemized produce summary for {settings.storeName}.
          </p>
        </div>

        <div className="p-5 space-y-4 text-left">
          
          {/* Primary Action Button */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center space-x-2 shadow-md text-sm transition-all cursor-pointer block text-center"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Send Order on WhatsApp</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          {/* Secondary Copy Button */}
          <button
            onClick={handleCopy}
            className="w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-semibold py-2.5 px-4 rounded-xl border border-emerald-200 text-xs flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-700" />
                <span>Message Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-emerald-700" />
                <span>Copy Raw Message Text</span>
              </>
            )}
          </button>

          {/* Receipt Preview */}
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 text-xs space-y-2">
            <div className="flex justify-between font-bold text-gray-800 border-b border-gray-200 pb-1.5">
              <span className="flex items-center space-x-1">
                <FileText className="w-3.5 h-3.5 text-emerald-700" />
                <span>Order Summary</span>
              </span>
              <span className="text-emerald-800 font-extrabold">{settings.currencySymbol} {grandTotal}</span>
            </div>

            {customer && (
              <div className="text-[11px] text-gray-600 space-y-0.5">
                <p><strong>Customer:</strong> {customer.name} ({customer.phone})</p>
                <p className="line-clamp-1"><strong>Address:</strong> {customer.address}</p>
                <p><strong>Slot:</strong> {customer.deliverySlot}</p>
              </div>
            )}

            <div className="pt-2 border-t border-gray-200 space-y-1">
              {cart.map((item) => (
                <div key={item.product.id} className="flex justify-between text-gray-700 text-xs">
                  <span>{item.product.name} × {item.quantity}</span>
                  <span>{settings.currencySymbol} {item.product.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-gray-200 space-y-1 font-bold text-gray-900 text-right">
              <p>Total: {settings.currencySymbol} {grandTotal}</p>
            </div>
          </div>

          <div className="pt-1">
            <button
              onClick={onClose}
              className="w-full py-2 text-xs text-gray-500 hover:text-gray-800 font-semibold flex items-center justify-center space-x-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Nawaz Farms Store</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
