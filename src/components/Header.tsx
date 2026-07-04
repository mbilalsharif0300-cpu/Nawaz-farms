import React, { useState } from 'react';
import { ShoppingBag, Search, History, ShieldCheck, PhoneCall, MapPin, ChevronDown, Menu, X, Leaf } from 'lucide-react';
import { StoreSettings } from '../types';

interface HeaderProps {
  settings: StoreSettings;
  cartCount: number;
  cartTotal: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenCart: () => void;
  onOpenHistory: () => void;
  isStoreAdminMode: boolean;
  onToggleAdminMode: () => void;
  onOpenAddProduct?: () => void;
  onSelectCity?: (city: string) => void;
  selectedCity?: string;
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  cartCount,
  cartTotal,
  searchQuery,
  onSearchChange,
  onOpenCart,
  onOpenHistory,
  isStoreAdminMode,
  onToggleAdminMode,
  onOpenAddProduct,
}) => {
  const [location, setLocation] = useState<string>('Lahore');
  const [showLocationMenu, setShowLocationMenu] = useState<boolean>(false);
  const cities = ['Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Faisalabad'];

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-xs transition-all">
      {/* Top Subtle Info Strip */}
      <div className="bg-emerald-950 text-white text-[11px] px-4 py-1 font-medium flex items-center justify-between border-b border-emerald-900">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center space-x-3 text-emerald-100">
            <span className="inline-flex items-center space-x-1 bg-emerald-800/80 px-2 py-0.5 rounded text-[10px] text-emerald-200 font-semibold">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              <span>Verified WhatsApp Store</span>
            </span>
            <span className="hidden sm:inline text-emerald-200/90 text-xs">
              Same day fresh harvest delivery in Lahore
            </span>
          </div>

          <div className="flex items-center space-x-4 text-xs text-emerald-100">
            <div className="flex items-center space-x-1.5 font-mono text-[11px] text-emerald-300">
              <PhoneCall className="w-3 h-3 text-emerald-400" />
              <span>WhatsApp Hotline: +{settings.phoneCountryCode} {settings.whatsappNumber}</span>
            </div>

            <button
              onClick={onToggleAdminMode}
              className={`text-[10px] px-2 py-0.5 rounded transition-colors font-medium ${
                isStoreAdminMode ? 'bg-amber-500 text-slate-950 font-bold' : 'text-emerald-400 hover:text-emerald-200'
              }`}
              title="Store Admin Mode"
            >
              {isStoreAdminMode ? 'Admin Active' : 'Store Admin'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Row (Matching Grocer / Image Layout) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3 sm:gap-6">
        
        {/* Left Section: Menu Toggle + Brand Logo + Location Selector */}
        <div className="flex items-center space-x-3 sm:space-x-5 shrink-0">
          
          {/* Hamburger Icon */}
          <button 
            onClick={onOpenHistory} 
            className="p-1.5 text-gray-700 hover:text-emerald-700 hover:bg-gray-100 rounded-lg transition-colors"
            title="Menu / Past Orders"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Logo Brand */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onSearchChange('')}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-700 via-emerald-600 to-green-500 text-white flex items-center justify-center shadow-xs">
              <Leaf className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className="text-xl font-black tracking-tight text-emerald-800 font-sans">
                  Nawaz
                </span>
                <span className="text-xl font-black tracking-tight text-orange-600 font-sans">
                  Farms
                </span>
              </div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-gray-500 -mt-1">
                Fresh & Organic
              </p>
            </div>
          </div>

          {/* Location Selector (Delivering to Lahore) */}
          <div className="hidden lg:flex items-center relative pl-3 border-l border-gray-200">
            <MapPin className="w-4 h-4 text-orange-500 mr-1.5" />
            <div className="text-xs">
              <span className="text-gray-400 block text-[10px] font-medium leading-none">Delivering to</span>
              <button 
                onClick={() => setShowLocationMenu(!showLocationMenu)}
                className="font-bold text-gray-800 hover:text-emerald-700 flex items-center space-x-1 text-xs cursor-pointer"
              >
                <span>{location}</span>
                <ChevronDown className="w-3 h-3 text-gray-500" />
              </button>
            </div>

            {/* Location Dropdown */}
            {showLocationMenu && (
              <div className="absolute top-full left-3 mt-1 w-36 bg-white border border-gray-200 rounded-xl shadow-lg z-50 py-1">
                {cities.map((city) => (
                  <button
                    key={city}
                    onClick={() => {
                      setLocation(city);
                      setShowLocationMenu(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs hover:bg-emerald-50 ${
                      location === city ? 'font-bold text-emerald-700' : 'text-gray-700'
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Center Section: Prominent Search Input with Search Button (Matching Image) */}
        <div className="flex-1 max-w-2xl mx-2 relative">
          <div className="flex items-center border-2 border-orange-500/80 rounded-lg overflow-hidden bg-white shadow-2xs focus-within:ring-2 focus-within:ring-orange-500/30">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search fresh produce, fruits, vegetables..."
              className="w-full px-3.5 py-2 text-xs sm:text-sm text-gray-800 placeholder-gray-400 bg-transparent focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="px-2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => {}}
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 flex items-center justify-center transition-colors cursor-pointer shrink-0"
              title="Search"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Section: Past Orders + Cart */}
        <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
          
          <button
            onClick={onOpenHistory}
            className="hidden sm:flex items-center space-x-1.5 px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-semibold transition-colors cursor-pointer"
            title="View Order History"
          >
            <History className="w-3.5 h-3.5 text-gray-500" />
            <span>Orders</span>
          </button>

          {isStoreAdminMode && onOpenAddProduct && (
            <button
              onClick={onOpenAddProduct}
              className="px-3 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-2xs transition-all"
            >
              + Add Item
            </button>
          )}

          {/* Cart Icon Button */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 sm:px-4 sm:py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm flex items-center space-x-2 shadow-2xs transition-all cursor-pointer"
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                  {cartCount}
                </span>
              )}
            </div>
            <div className="hidden md:flex items-center space-x-1">
              <span className="font-semibold">{settings.currencySymbol} {cartTotal.toLocaleString()}</span>
            </div>
          </button>

        </div>

      </div>
    </header>
  );
};
