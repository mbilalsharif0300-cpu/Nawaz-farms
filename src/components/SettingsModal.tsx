import React, { useState } from 'react';
import { StoreSettings } from '../types';
import { X, Phone, Save, Settings, Store, RefreshCw } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: StoreSettings;
  onSaveSettings: (newSettings: StoreSettings) => void;
  onResetDefaults: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onSaveSettings,
  onResetDefaults,
}) => {
  const [formData, setFormData] = useState<StoreSettings>(settings);
  const [savedMessage, setSavedMessage] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(formData);
    setSavedMessage(true);
    setTimeout(() => {
      setSavedMessage(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-emerald-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden border border-emerald-100 my-8">
        
        {/* Header */}
        <div className="p-5 bg-emerald-800 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Settings className="w-5 h-5 text-emerald-300" />
            <div>
              <h3 className="font-bold text-base">Store WhatsApp & Setup</h3>
              <p className="text-xs text-emerald-200">Configure your store's phone number & currency</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-emerald-700 text-emerald-200 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          
          {/* Store Name */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
              <Store className="w-3.5 h-3.5 text-emerald-600" />
              <span>Store Name</span>
            </label>
            <input
              type="text"
              required
              value={formData.storeName}
              onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* WhatsApp Phone Number Setup */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
              <Phone className="w-3.5 h-3.5 text-emerald-600" />
              <span>Store WhatsApp Phone Number *</span>
            </label>
            <div className="flex space-x-2">
              <div className="w-24 shrink-0">
                <span className="text-[10px] text-gray-500 font-semibold block mb-0.5">Country Code</span>
                <input
                  type="text"
                  required
                  value={formData.phoneCountryCode}
                  onChange={(e) => setFormData({ ...formData, phoneCountryCode: e.target.value })}
                  placeholder="92"
                  className="w-full px-2.5 py-2 rounded-xl border border-gray-200 text-sm font-mono text-center focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div className="flex-1">
                <span className="text-[10px] text-gray-500 font-semibold block mb-0.5">Mobile / WhatsApp No (No zero/spaces)</span>
                <input
                  type="text"
                  required
                  value={formData.whatsappNumber}
                  onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                  placeholder="3001234567"
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
            <p className="text-[11px] text-gray-500 mt-1">
              Orders will open WhatsApp chat with <strong>+{formData.phoneCountryCode} {formData.whatsappNumber}</strong>
            </p>
          </div>

          {/* Currency Symbol */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Currency Symbol
              </label>
              <input
                type="text"
                required
                value={formData.currencySymbol}
                onChange={(e) => setFormData({ ...formData, currencySymbol: e.target.value })}
                placeholder="Rs"
                className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Delivery Fee ({formData.currencySymbol})
              </label>
              <input
                type="number"
                required
                value={formData.deliveryFee}
                onChange={(e) => setFormData({ ...formData, deliveryFee: Number(e.target.value) })}
                className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Min Order for Free Delivery */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Minimum Amount for Free Delivery ({formData.currencySymbol})
            </label>
            <input
              type="number"
              required
              value={formData.minOrderForFreeDelivery}
              onChange={(e) => setFormData({ ...formData, minOrderForFreeDelivery: Number(e.target.value) })}
              className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {savedMessage && (
            <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-xl text-xs font-bold text-center">
              ✓ Settings Updated Successfully!
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={onResetDefaults}
              className="text-xs text-gray-500 hover:text-rose-600 flex items-center space-x-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset Defaults</span>
            </button>

            <button
              type="submit"
              className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-2.5 px-5 rounded-xl text-xs flex items-center space-x-1.5 shadow-md transition-all cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save Settings</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
