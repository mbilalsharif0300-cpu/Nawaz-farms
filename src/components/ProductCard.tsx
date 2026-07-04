import React, { useState } from 'react';
import { Product, StoreSettings } from '../types';
import { Plus, Minus, ShoppingCart, Check, Leaf, Edit, Trash2 } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  settings: StoreSettings;
  cartQuantity: number;
  onAddToCart: (product: Product, quantity: number) => void;
  onUpdateCartQuantity: (productId: string, delta: number) => void;
  isStoreAdminMode?: boolean;
  onEditProduct?: (product: Product) => void;
  onDeleteProduct?: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  settings,
  cartQuantity,
  onAddToCart,
  onUpdateCartQuantity,
  isStoreAdminMode = false,
  onEditProduct,
  onDeleteProduct,
}) => {
  const [selectedQty, setSelectedQty] = useState<number>(1);
  const [addedAnimation, setAddedAnimation] = useState<boolean>(false);

  const handleAdd = () => {
    onAddToCart(product, selectedQty);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1000);
  };

  return (
    <div className={`group bg-white rounded-xl border transition-all duration-200 flex flex-col justify-between overflow-hidden relative ${
      cartQuantity > 0 
        ? 'border-emerald-600 shadow-sm ring-1 ring-emerald-600/20' 
        : 'border-gray-200 hover:border-emerald-400 hover:shadow-md'
    }`}>
      {/* Top Badges */}
      <div className="absolute top-2.5 left-2.5 right-2.5 z-10 flex items-center justify-between gap-1 pointer-events-none">
        {product.isOrganic ? (
          <span className="inline-flex items-center space-x-1 bg-emerald-800 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-2xs">
            <Leaf className="w-2.5 h-2.5 text-emerald-300" />
            <span>ORGANIC</span>
          </span>
        ) : <span />}

        {product.badge && (
          <span className="bg-orange-500 text-white text-[10px] font-black px-2 py-0.5 rounded shadow-2xs uppercase tracking-wider">
            {product.badge}
          </span>
        )}
      </div>

      {/* Store Admin Edit Controls Overlay */}
      {isStoreAdminMode && (
        <div className="absolute top-2 right-2 z-20 flex items-center space-x-1 bg-white/95 backdrop-blur p-1 rounded shadow-md border border-gray-200">
          {onEditProduct && (
            <button
              onClick={() => onEditProduct(product)}
              className="p-1 text-blue-600 hover:bg-blue-50 rounded"
              title="Edit Product Price/Details"
            >
              <Edit className="w-3.5 h-3.5" />
            </button>
          )}
          {onDeleteProduct && (
            <button
              onClick={() => onDeleteProduct(product.id)}
              className="p-1 text-rose-600 hover:bg-rose-50 rounded"
              title="Delete Product"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {/* Product Image */}
      <div className="relative h-40 sm:h-44 w-full bg-gray-50 overflow-hidden flex items-center justify-center p-3">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
      </div>

      {/* Card Details Body */}
      <div className="p-3.5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Category Label */}
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
            {product.category}
          </span>

          {/* Product Name */}
          <h3 className="font-bold text-gray-900 text-sm line-clamp-1 group-hover:text-emerald-700 transition-colors mt-0.5">
            {product.name}
          </h3>

          {/* Description */}
          {product.description && (
            <p className="text-[11px] text-gray-500 line-clamp-2 mt-0.5 leading-tight">
              {product.description}
            </p>
          )}
        </div>

        {/* Pricing Row */}
        <div className="flex items-baseline space-x-1.5 pt-1.5 border-t border-gray-100">
          <span className="text-base sm:text-lg font-black text-emerald-800">
            {settings.currencySymbol} {product.price}
          </span>
          <span className="text-[11px] text-gray-500 font-medium">
            / {product.unit}
          </span>

          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-xs text-gray-400 line-through ml-auto font-medium">
              {settings.currencySymbol} {product.originalPrice}
            </span>
          )}
        </div>

        {/* Add to Cart / Quantity Stepper Controls */}
        <div className="pt-1">
          {cartQuantity > 0 ? (
            <div className="flex items-center justify-between bg-emerald-50 border border-emerald-300 rounded-lg p-1">
              <span className="text-xs text-emerald-900 font-semibold pl-1.5">
                In Cart: <strong className="text-emerald-950 font-black">{cartQuantity}</strong>
              </span>
              <div className="flex items-center space-x-1">
                <button
                  onClick={() => onUpdateCartQuantity(product.id, -1)}
                  className="w-6 h-6 rounded bg-emerald-200 hover:bg-emerald-300 text-emerald-900 flex items-center justify-center font-bold text-xs transition-colors cursor-pointer"
                  title="Reduce"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <button
                  onClick={() => onUpdateCartQuantity(product.id, 1)}
                  className="w-6 h-6 rounded bg-emerald-700 hover:bg-emerald-800 text-white flex items-center justify-center font-bold text-xs transition-colors cursor-pointer"
                  title="Increase"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              {/* Stepper */}
              <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50 overflow-hidden shrink-0">
                <button
                  onClick={() => setSelectedQty(Math.max(1, selectedQty - 1))}
                  className="px-1.5 py-1.5 text-gray-600 hover:bg-gray-200 transition-colors cursor-pointer"
                  disabled={selectedQty <= 1}
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="px-1.5 text-xs font-bold text-gray-800">
                  {selectedQty}
                </span>
                <button
                  onClick={() => setSelectedQty(selectedQty + 1)}
                  className="px-1.5 py-1.5 text-gray-600 hover:bg-gray-200 transition-colors cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>

              {/* Add Button */}
              <button
                onClick={handleAdd}
                className={`flex-1 py-1.5 px-3 rounded-lg font-bold text-xs flex items-center justify-center space-x-1 transition-all shadow-2xs cursor-pointer ${
                  addedAnimation
                    ? 'bg-emerald-800 text-white scale-95'
                    : 'bg-emerald-700 hover:bg-emerald-800 text-white active:scale-95'
                }`}
              >
                {addedAnimation ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-white" />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
