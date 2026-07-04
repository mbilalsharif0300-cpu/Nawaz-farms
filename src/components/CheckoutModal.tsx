import React, { useState } from 'react';
import { CustomerDetails, StoreSettings, CartItem } from '../types';
import { buildWhatsAppLink } from '../utils/whatsapp';
import { X, Send, MapPin, Phone, User, Clock, CreditCard, MessageSquare, ShieldCheck, MessageCircle } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  settings: StoreSettings;
  discountAmount: number;
  onOrderSubmitted: (customerDetails: CustomerDetails, whatsappLink: string, rawMessage: string) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  settings,
  discountAmount,
  onOrderSubmitted,
}) => {
  const [formData, setFormData] = useState<CustomerDetails>({
    name: '',
    phone: '',
    address: '',
    landmark: '',
    deliverySlot: 'Immediate Express Delivery (30-60 mins)',
    paymentMethod: 'Cash on Delivery',
    notes: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  if (!isOpen) return null;

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name';
    if (!formData.phone.trim()) newErrors.phone = 'Please enter your contact phone number';
    if (!formData.address.trim()) newErrors.address = 'Please enter your complete delivery address';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const { link, rawMessage } = buildWhatsAppLink(cart, formData, settings, discountAmount);
    onOrderSubmitted(formData, link, rawMessage);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden border border-gray-200 my-8">
        
        {/* Header */}
        <div className="p-5 bg-emerald-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-800 flex items-center justify-center text-emerald-300">
              <MessageCircle className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h3 className="font-bold text-base">Order Delivery Details</h3>
              <p className="text-xs text-emerald-200">Where should Nawaz Farms deliver your fresh produce?</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-emerald-800 text-emerald-200 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          
          {/* Customer Name */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
              <User className="w-3.5 h-3.5 text-emerald-700" />
              <span>Full Name *</span>
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. M. Bilal Sharif"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            {errors.name && <p className="text-rose-500 text-[11px] mt-0.5">{errors.name}</p>}
          </div>

          {/* Contact Phone */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
              <Phone className="w-3.5 h-3.5 text-emerald-700" />
              <span>Contact Phone Number *</span>
            </label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="e.g. 0300 1234567"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            {errors.phone && <p className="text-rose-500 text-[11px] mt-0.5">{errors.phone}</p>}
          </div>

          {/* Delivery Address */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-700" />
              <span>Delivery Address / Sector / Street *</span>
            </label>
            <textarea
              required
              rows={2}
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="House #, Street name, Block / Area..."
              className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            {errors.address && <p className="text-rose-500 text-[11px] mt-0.5">{errors.address}</p>}
          </div>

          {/* Landmark */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Nearby Landmark (Optional)
            </label>
            <input
              type="text"
              value={formData.landmark || ''}
              onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
              placeholder="e.g. Near Main Market, Block H, Johar Town"
              className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Delivery Slot */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5 text-emerald-700" />
              <span>Preferred Delivery Slot</span>
            </label>
            <select
              value={formData.deliverySlot}
              onChange={(e) => setFormData({ ...formData, deliverySlot: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
            >
              <option value="Immediate Express Delivery (30-60 mins)">Immediate Express (30 - 60 mins)</option>
              <option value="Morning Slot (8:00 AM - 11:00 AM)">Morning (8:00 AM - 11:00 AM)</option>
              <option value="Afternoon Slot (1:00 PM - 4:00 PM)">Afternoon (1:00 PM - 4:00 PM)</option>
              <option value="Evening Slot (5:00 PM - 8:00 PM)">Evening (5:00 PM - 8:00 PM)</option>
            </select>
          </div>

          {/* Payment Method */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
              <CreditCard className="w-3.5 h-3.5 text-emerald-700" />
              <span>Payment Method</span>
            </label>
            <select
              value={formData.paymentMethod}
              onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value as any })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
            >
              <option value="Cash on Delivery">Cash on Delivery (COD)</option>
              <option value="EasyPaisa / JazzCash / UPI">EasyPaisa / JazzCash / Mobile Wallet</option>
              <option value="Online / Bank Transfer">Online Bank Transfer</option>
            </select>
          </div>

          {/* Special Instructions / Notes */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
              <MessageSquare className="w-3.5 h-3.5 text-emerald-700" />
              <span>Produce Preferences or Notes</span>
            </label>
            <input
              type="text"
              value={formData.notes || ''}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="e.g. Please select fresh ripe bananas, green chillies"
              className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-950 flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
            <span>Clicking below launches WhatsApp with your itemized produce summary formatted for direct store confirmation!</span>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center space-x-2 shadow-md transition-all cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Send Order on WhatsApp Now</span>
          </button>

        </form>

      </div>
    </div>
  );
};
