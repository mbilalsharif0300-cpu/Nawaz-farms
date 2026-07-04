import React from 'react';
import { Truck, ShieldCheck, PhoneCall, Sparkles, ShoppingBag, Leaf } from 'lucide-react';
import { StoreSettings } from '../types';

interface BannerProps {
  settings: StoreSettings;
  onSelectCategory: (cat: string) => void;
}

export const Banner: React.FC<BannerProps> = ({ settings, onSelectCategory }) => {
  return (
    <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950 text-white rounded-2xl p-6 sm:p-8 shadow-sm border border-emerald-800 relative overflow-hidden my-4">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
      <div className="absolute left-1/3 -bottom-12 w-48 h-48 rounded-full bg-orange-500/10 blur-2xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl space-y-3.5">
        
        {/* Top Tag */}
        <div className="inline-flex items-center space-x-2 bg-emerald-800/60 text-emerald-200 px-3 py-1 rounded-md text-xs font-semibold border border-emerald-700">
          <Sparkles className="w-3.5 h-3.5 text-orange-400" />
          <span>Nawaz Farms Harvest • Direct WhatsApp Delivery</span>
        </div>

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
          Farm Fresh Fruits, Veggies & Organics <br className="hidden sm:inline" />
          <span className="text-emerald-300 font-serif italic font-normal">Delivered Fresh Daily in Lahore</span>
        </h2>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed max-w-xl">
          Selected directly from farm harvests. Build your cart, choose your weights, and send your order straight to our WhatsApp hotline.
        </p>

        {/* Key Selling Features */}
        <div className="pt-1 flex flex-wrap items-center gap-4 text-xs font-medium text-emerald-200">
          <div className="flex items-center space-x-1.5">
            <PhoneCall className="w-3.5 h-3.5 text-orange-400" />
            <span>Direct WhatsApp Order</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <Truck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Free delivery on {settings.currencySymbol} {settings.minOrderForFreeDelivery.toLocaleString()}+</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>100% Quality Guaranteed</span>
          </div>
        </div>

        {/* Quick Category Action Pills */}
        <div className="pt-2 flex flex-wrap gap-2 text-xs">
          <button
            onClick={() => onSelectCategory('Fruits')}
            className="bg-white/10 hover:bg-white/20 text-white px-3.5 py-1.5 rounded-lg border border-white/20 font-semibold transition-colors cursor-pointer flex items-center space-x-1.5"
          >
            <Leaf className="w-3.5 h-3.5 text-rose-300" />
            <span>Fresh Fruits</span>
          </button>
          <button
            onClick={() => onSelectCategory('Vegetables')}
            className="bg-white/10 hover:bg-white/20 text-white px-3.5 py-1.5 rounded-lg border border-white/20 font-semibold transition-colors cursor-pointer flex items-center space-x-1.5"
          >
            <Leaf className="w-3.5 h-3.5 text-emerald-300" />
            <span>Organic Vegetables</span>
          </button>
          <button
            onClick={() => onSelectCategory('Exotics')}
            className="bg-white/10 hover:bg-white/20 text-white px-3.5 py-1.5 rounded-lg border border-white/20 font-semibold transition-colors cursor-pointer flex items-center space-x-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-300" />
            <span>Exotic Produce</span>
          </button>
          <button
            onClick={() => onSelectCategory('Offers')}
            className="bg-orange-500/20 hover:bg-orange-500/30 text-orange-200 px-3.5 py-1.5 rounded-lg border border-orange-400/40 font-bold transition-colors cursor-pointer flex items-center space-x-1.5"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-orange-400" />
            <span>Discounted Bundles</span>
          </button>
        </div>

      </div>
    </div>
  );
};
