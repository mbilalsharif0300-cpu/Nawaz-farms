import React, { useState, useEffect, useMemo } from 'react';
import { Product, CartItem, CustomerDetails, StoreSettings, CategoryType, OrderRecord } from './types';
import { INITIAL_PRODUCTS, INITIAL_STORE_SETTINGS } from './data/initialProducts';
import { Header } from './components/Header';
import { Banner } from './components/Banner';
import { CategoryNav } from './components/CategoryNav';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';
import { SettingsModal } from './components/SettingsModal';
import { AdminProductModal } from './components/AdminProductModal';
import { OrderHistoryModal } from './components/OrderHistoryModal';
import { PhoneCall, ShoppingBag, Leaf, Settings } from 'lucide-react';

export default function App() {
  // Local Storage State Initialization
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('fresh_shop_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [storeSettings, setStoreSettings] = useState<StoreSettings>(() => {
    const saved = localStorage.getItem('fresh_shop_settings');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.whatsappNumber === '3001234567') {
        parsed.whatsappNumber = '03014785773';
      }
      return parsed;
    }
    return INITIAL_STORE_SETTINGS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('fresh_shop_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [orderHistory, setOrderHistory] = useState<OrderRecord[]>(() => {
    const saved = localStorage.getItem('fresh_shop_order_history');
    return saved ? JSON.parse(saved) : [];
  });

  // UI States
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<CategoryType>('All');
  const [showOrganicOnly, setShowOrganicOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('featured');

  // Modals Visibility
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isConfirmationOpen, setIsConfirmationOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isAdminProductModalOpen, setIsAdminProductModalOpen] = useState<boolean>(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);

  // Admin Mode
  const [isStoreAdminMode, setIsStoreAdminMode] = useState<boolean>(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Generated WhatsApp Data for Confirmation
  const [whatsappLink, setWhatsappLink] = useState<string>('');
  const [rawWhatsappMessage, setRawWhatsappMessage] = useState<string>('');
  const [submittedCustomer, setSubmittedCustomer] = useState<CustomerDetails | null>(null);
  const [activeDiscount, setActiveDiscount] = useState<number>(0);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('fresh_shop_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('fresh_shop_settings', JSON.stringify(storeSettings));
  }, [storeSettings]);

  useEffect(() => {
    localStorage.setItem('fresh_shop_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('fresh_shop_order_history', JSON.stringify(orderHistory));
  }, [orderHistory]);

  // Categories with live product counters
  const categoryList = useMemo(() => {
    const counts = {
      All: products.length,
      Fruits: products.filter((p) => p.category === 'Fruits').length,
      Vegetables: products.filter((p) => p.category === 'Vegetables').length,
      'Herbs & Spices': products.filter((p) => p.category === 'Herbs & Spices').length,
      Exotics: products.filter((p) => p.category === 'Exotics').length,
      Offers: products.filter((p) => p.originalPrice && p.originalPrice > p.price).length,
    };

    return [
      { id: 'All' as CategoryType, label: 'All Produce', icon: '', count: counts.All },
      { id: 'Fruits' as CategoryType, label: 'Fresh Fruits', icon: '', count: counts.Fruits },
      { id: 'Vegetables' as CategoryType, label: 'Veggies & Greens', icon: '', count: counts.Vegetables },
      { id: 'Herbs & Spices' as CategoryType, label: 'Herbs & Seasoning', icon: '', count: counts['Herbs & Spices'] },
      { id: 'Exotics' as CategoryType, label: 'Exotics', icon: '', count: counts.Exotics },
      { id: 'Offers' as CategoryType, label: 'Special Offers', icon: '', count: counts.Offers },
    ];
  }, [products]);

  // Filtered and Sorted Products List
  const filteredProducts = useMemo(() => {
    let list = [...products];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.description && p.description.toLowerCase().includes(q))
      );
    }

    // Category filter
    if (activeCategory === 'Offers') {
      list = list.filter((p) => p.originalPrice && p.originalPrice > p.price);
    } else if (activeCategory !== 'All') {
      list = list.filter((p) => p.category === activeCategory);
    }

    // Organic Filter
    if (showOrganicOnly) {
      list = list.filter((p) => p.isOrganic);
    }

    // Sorting
    if (sortBy === 'price-low') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }, [products, searchQuery, activeCategory, showOrganicOnly, sortBy]);

  // Cart Calculations
  const cartCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }, [cart]);

  // Cart Handlers
  const handleAddToCart = (product: Product, quantity: number) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prevCart, { product, quantity }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Checkout & Order Submission
  const handleProceedToCheckout = (discount: number) => {
    setActiveDiscount(discount);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderSubmitted = (
    customerDetails: CustomerDetails,
    link: string,
    rawMessage: string
  ) => {
    setSubmittedCustomer(customerDetails);
    setWhatsappLink(link);
    setRawWhatsappMessage(rawMessage);

    // Save to order history
    const itemsSubtotal = cartTotal;
    const isFree = itemsSubtotal >= storeSettings.minOrderForFreeDelivery || itemsSubtotal === 0;
    const deliveryFee = isFree ? 0 : storeSettings.deliveryFee;
    const finalTotal = Math.max(0, itemsSubtotal - activeDiscount + deliveryFee);

    const newRecord: OrderRecord = {
      id: 'ORD_' + Date.now(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      items: [...cart],
      customerDetails,
      totalAmount: itemsSubtotal,
      discountAmount: activeDiscount,
      deliveryFee,
      finalTotal,
      status: 'Pending WhatsApp',
    };

    setOrderHistory((prev) => [newRecord, ...prev]);

    setIsCheckoutOpen(false);
    setIsConfirmationOpen(true);
  };

  // Re-Order past items
  const handleReorder = (order: OrderRecord) => {
    setCart(order.items);
    setIsHistoryOpen(false);
    setIsCartOpen(true);
  };

  // Store Admin Handlers
  const handleSaveProduct = (product: Product) => {
    setProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.map((p) => (p.id === product.id ? product : p));
      }
      return [product, ...prev];
    });
  };

  const handleDeleteProduct = (productId: string) => {
    if (window.confirm('Are you sure you want to remove this item from shop catalog?')) {
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      setCart((prev) => prev.filter((i) => i.product.id !== productId));
    }
  };

  const handleResetSettings = () => {
    if (window.confirm('Reset store settings to default?')) {
      setStoreSettings(INITIAL_STORE_SETTINGS);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8faf8] text-slate-900 font-sans flex flex-col justify-between selection:bg-emerald-200">
      
      {/* Sticky Header - No customer option to change WhatsApp number */}
      <Header
        settings={storeSettings}
        cartCount={cartCount}
        cartTotal={cartTotal}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenAddProduct={() => {
          setEditingProduct(null);
          setIsAdminProductModalOpen(true);
        }}
        isStoreAdminMode={isStoreAdminMode}
        onToggleAdminMode={() => setIsStoreAdminMode(!isStoreAdminMode)}
      />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-4">
        
        {/* Banner */}
        <Banner
          settings={storeSettings}
          onSelectCategory={(cat) => setActiveCategory(cat as CategoryType)}
        />

        {/* Category Pills & Sorting Bar */}
        <CategoryNav
          categories={categoryList}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          showOrganicOnly={showOrganicOnly}
          onToggleOrganic={() => setShowOrganicOnly(!showOrganicOnly)}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        {/* Store Admin Mode Notice */}
        {isStoreAdminMode && (
          <div className="bg-emerald-50 border border-emerald-300 rounded-xl p-3.5 mb-6 text-xs text-emerald-950 flex flex-wrap items-center justify-between gap-2 shadow-xs">
            <span className="font-semibold flex items-center space-x-2">
              <Settings className="w-4 h-4 text-emerald-700" />
              <span><strong>Store Admin Controls:</strong> Manage product catalog, prices, and configure store WhatsApp number below.</span>
            </span>
            <div className="flex items-center space-x-2 shrink-0">
              <button
                onClick={() => setIsSettingsOpen(true)}
                className="bg-white hover:bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                Store Settings
              </button>
              <button
                onClick={() => {
                  setEditingProduct(null);
                  setIsAdminProductModalOpen(true);
                }}
                className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                + Add New Item
              </button>
            </div>
          </div>
        )}

        {/* Product Grid Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
              {activeCategory === 'All' ? 'Fresh Farm Catalog' : activeCategory}
            </h2>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
              {filteredProducts.length} items
            </span>
          </div>

          {searchQuery && (
            <p className="text-xs text-slate-500">
              Results for "<strong className="text-slate-900">{searchQuery}</strong>"
            </p>
          )}
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-xs max-w-md mx-auto my-8 space-y-3">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <Leaf className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-slate-800">No produce items found</h3>
            <p className="text-xs text-slate-500">
              Try adjusting your search query or clearing filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
                setShowOrganicOnly(false);
              }}
              className="mt-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs px-4 py-2 rounded-xl transition-colors cursor-pointer"
            >
              Reset Search & Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
            {filteredProducts.map((product) => {
              const inCartItem = cart.find((i) => i.product.id === product.id);
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  settings={storeSettings}
                  cartQuantity={inCartItem ? inCartItem.quantity : 0}
                  onAddToCart={handleAddToCart}
                  onUpdateCartQuantity={handleUpdateCartQuantity}
                  isStoreAdminMode={isStoreAdminMode}
                  onEditProduct={(p) => {
                    setEditingProduct(p);
                    setIsAdminProductModalOpen(true);
                  }}
                  onDeleteProduct={handleDeleteProduct}
                />
              );
            })}
          </div>
        )}

      </main>

      {/* Floating Cart Button (Mobile Sticky Bar) */}
      {cartCount > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-40 sm:hidden">
          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-emerald-900 hover:bg-emerald-950 text-white font-bold py-3.5 px-5 rounded-2xl shadow-xl flex items-center justify-between border border-emerald-700/30 cursor-pointer"
          >
            <div className="flex items-center space-x-2">
              <span className="bg-emerald-200 text-emerald-950 w-6 h-6 rounded-full font-bold text-xs flex items-center justify-center">
                {cartCount}
              </span>
              <span className="text-xs font-bold">View Cart Items</span>
            </div>
            <div className="flex items-center space-x-1 text-sm font-black">
              <span>{storeSettings.currencySymbol} {cartTotal.toLocaleString()}</span>
              <span>→</span>
            </div>
          </button>
        </div>
      )}

      {/* Footer - Static Contact info with NO customer option to edit WhatsApp number */}
      <footer className="mt-12 bg-slate-900 text-slate-300 text-xs py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center space-x-2">
            <Leaf className="w-5 h-5 text-emerald-400" />
            <span className="font-bold text-white">{storeSettings.storeName}</span>
            <span className="text-slate-400">| Direct WhatsApp Orders</span>
          </div>

          <div className="flex items-center space-x-4 text-slate-300">
            <div className="flex items-center space-x-1.5 text-emerald-400 font-mono text-xs">
              <PhoneCall className="w-3.5 h-3.5" />
              <span>WhatsApp Orders: +{storeSettings.phoneCountryCode} {storeSettings.whatsappNumber}</span>
            </div>
            <span>•</span>
            <button
              onClick={() => setIsHistoryOpen(true)}
              className="hover:text-white underline cursor-pointer"
            >
              Past Orders ({orderHistory.length})
            </button>
          </div>
        </div>
      </footer>

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        settings={storeSettings}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {/* Customer Delivery Details Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        settings={storeSettings}
        discountAmount={activeDiscount}
        onOrderSubmitted={handleOrderSubmitted}
      />

      {/* Order Confirmation / Direct WhatsApp Launcher Modal */}
      <OrderConfirmationModal
        isOpen={isConfirmationOpen}
        onClose={() => setIsConfirmationOpen(false)}
        whatsappLink={whatsappLink}
        rawMessage={rawWhatsappMessage}
        cart={cart}
        customer={submittedCustomer}
        settings={storeSettings}
        discountAmount={activeDiscount}
      />

      {/* Settings Modal (Only accessible if Admin Mode activated) */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={storeSettings}
        onSaveSettings={setStoreSettings}
        onResetDefaults={handleResetSettings}
      />

      {/* Admin Add/Edit Product Modal */}
      <AdminProductModal
        isOpen={isAdminProductModalOpen}
        onClose={() => setIsAdminProductModalOpen(false)}
        productToEdit={editingProduct}
        settings={storeSettings}
        onSaveProduct={handleSaveProduct}
      />

      {/* Order History Modal */}
      <OrderHistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        orders={orderHistory}
        settings={storeSettings}
        onReorder={handleReorder}
      />

    </div>
  );
}
