import React from 'react';
import { OrderRecord, StoreSettings } from '../types';
import { X, History, RotateCcw, Calendar } from 'lucide-react';

interface OrderHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: OrderRecord[];
  settings: StoreSettings;
  onReorder: (order: OrderRecord) => void;
}

export const OrderHistoryModal: React.FC<OrderHistoryModalProps> = ({
  isOpen,
  onClose,
  orders,
  settings,
  onReorder,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden border border-gray-200 my-8">
        
        {/* Header */}
        <div className="p-5 bg-emerald-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <History className="w-5 h-5 text-emerald-300" />
            <div>
              <h3 className="font-bold text-base">Past WhatsApp Orders</h3>
              <p className="text-xs text-emerald-200">Re-order your favorite fresh items in 1 click</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-emerald-800 text-emerald-200 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
          {orders.length === 0 ? (
            <div className="text-center py-12 space-y-2">
              <History className="w-12 h-12 text-gray-300 mx-auto" />
              <p className="font-bold text-gray-700 text-sm">No Past Orders Found</p>
              <p className="text-xs text-gray-500">When you place orders via WhatsApp, they will be saved here for easy 1-click re-ordering!</p>
            </div>
          ) : (
            orders.map((ord) => (
              <div
                key={ord.id}
                className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3 hover:border-emerald-300 transition-all"
              >
                <div className="flex items-center justify-between text-xs border-b border-gray-200 pb-2">
                  <span className="flex items-center space-x-1 font-semibold text-gray-600">
                    <Calendar className="w-3.5 h-3.5 text-emerald-700" />
                    <span>{ord.date}</span>
                  </span>
                  <span className="font-extrabold text-emerald-900">
                    {settings.currencySymbol} {ord.finalTotal}
                  </span>
                </div>

                {/* Items preview */}
                <div className="text-xs text-gray-700 space-y-1">
                  {ord.items.map((i, idx) => (
                    <div key={idx} className="flex justify-between">
                      <span>{i.product.name} × {i.quantity}</span>
                      <span>{settings.currencySymbol} {i.product.price * i.quantity}</span>
                    </div>
                  ))}
                </div>

                {/* Customer name & address */}
                <div className="text-[11px] text-gray-500 pt-1 border-t border-gray-200">
                  <span>Deliver to: <strong>{ord.customerDetails.name}</strong> ({ord.customerDetails.address})</span>
                </div>

                {/* Re-order Action */}
                <button
                  onClick={() => onReorder(ord)}
                  className="w-full bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold py-2 rounded-lg flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Re-Order These Items Now</span>
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
