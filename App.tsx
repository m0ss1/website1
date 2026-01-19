
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import HomeView from './views/HomeView';
import ShopView from './views/ShopView';
import ProductView from './views/ProductView';
import CheckoutView from './views/CheckoutView';
import ConfirmationView from './views/ConfirmationView';
import ContactView from './views/ContactView';
import DashboardView from './views/DashboardView';
import AdminView from './views/AdminView';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import { PRODUCTS } from './constants';

export type ViewType = 'home' | 'shop' | 'product' | 'checkout-shipping' | 'checkout-payment' | 'checkout-review' | 'confirmation' | 'contact' | 'dashboard' | 'admin';

const App: React.FC = () => {
  const [view, setView] = useState<ViewType>('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<any[]>([
    { ...PRODUCTS[0], quantity: 1 },
    { ...PRODUCTS[2], quantity: 1 },
  ]);

  const addToCart = (product: any) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const cartTotal = useMemo(() => cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0), [cartItems]);

  const renderView = () => {
    switch (view) {
      case 'home': return <HomeView setView={setView} addToCart={addToCart} />;
      case 'shop': return <ShopView setView={setView} addToCart={addToCart} />;
      case 'product': return <ProductView setView={setView} addToCart={addToCart} />;
      case 'checkout-shipping':
      case 'checkout-payment':
      case 'checkout-review':
        return <CheckoutView step={view} setView={setView} cartItems={cartItems} cartTotal={cartTotal} />;
      case 'confirmation': return <ConfirmationView setView={setView} cartItems={cartItems} cartTotal={cartTotal} />;
      case 'contact': return <ContactView setView={setView} />;
      case 'dashboard': return <DashboardView setView={setView} />;
      case 'admin': return <AdminView setView={setView} />;
      default: return <HomeView setView={setView} addToCart={addToCart} />;
    }
  };

  // Dashboard has its own header/layout
  const showMainHeader = view !== 'dashboard' && view !== 'admin' && !view.startsWith('checkout') && view !== 'confirmation';

  return (
    <div className="flex flex-col min-h-screen bg-background text-slate-100 selection:bg-primary selection:text-white">
      {showMainHeader && (
        <Header
          setView={setView}
          onOpenCart={() => setIsCartOpen(true)}
          cartCount={cartItems.reduce((a, b) => a + b.quantity, 0)}
        />
      )}

      <main className="flex-1">
        {renderView()}
      </main>

      {showMainHeader && view !== 'contact' && <Footer setView={setView} />}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeItem}
        total={cartTotal}
        onCheckout={() => {
          setIsCartOpen(false);
          setView('checkout-shipping');
        }}
      />
    </div>
  );
};

export default App;
