import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { View, Product } from './types';
import { TopAppBar, BottomNavBar } from './components/Navigation';

// Import Views
import { LandingView } from './views/LandingView';
import { HomeView } from './views/HomeView';
import { CategoriesView } from './views/CategoriesView';
import { CommunityView } from './views/CommunityView';
import { ProfileView } from './views/ProfileView';
import { ARTryonView } from './views/ARTryonView';
import { ProductDetailView } from './views/ProductDetailView';
import { CartView } from './views/CartView';
import { CheckoutView } from './views/CheckoutView';
import { SkinAnalysisView } from './views/SkinAnalysisView';
import { OrdersView } from './views/OrdersView';
import { VideoDetailView } from './views/VideoDetailView';
import { SettingsView } from './views/SettingsView';
import { CouponsView } from './views/CouponsView';
import { EditProfileView } from './views/EditProfileView';
import { TrendDetailView } from './views/TrendDetailView';
import { HelpCenterView } from './views/HelpCenterView';

interface CartItem extends Product {
  quantity: number;
}

export default function App() {
  const [view, setView] = useState<View>(View.LANDING);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [user, setUser] = useState({
    name: 'Anna Wang',
    email: 'anna@example.com',
    phone: '0912345678',
    birthday: '1995-05-20',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    level: 'Silver Member',
    points: 1200
  });

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const handleNavigateToProduct = (id: string) => {
    setSelectedProductId(id);
    setView(View.PRODUCT_DETAIL);
  };

  const renderView = () => {
    switch (view) {
      case View.LANDING:
        return <LandingView onLogin={() => setView(View.HOME)} />;
      case View.HOME:
        return <HomeView onNavigate={setView} onProductClick={handleNavigateToProduct} />;
      case View.CATEGORIES:
        return <CategoriesView onNavigate={setView} />;
      case View.PRODUCT_DETAIL:
        return <ProductDetailView productId={selectedProductId!} onNavigate={setView} onAddToCart={addToCart} />;
      case View.AR_TRYON:
        return <ARTryonView onNavigate={setView} />;
      case View.CART:
        return <CartView onNavigate={setView} cartItems={cartItems} onUpdateQuantity={updateQuantity} onRemoveItem={removeItem} />;
      case View.CHECKOUT:
        const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0) + (cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0) > 2000 ? 0 : 150);
        return <CheckoutView onNavigate={(v) => { if (v === View.HOME) setCartItems([]); setView(v); }} total={total} />;
      case View.COMMUNITY:
        return <CommunityView onNavigate={(v) => { if (v === View.VIDEO_DETAIL) setSelectedVideoId('video1'); setView(v); }} />;
      case View.VIDEO_DETAIL:
        return <VideoDetailView onNavigate={setView} />;
      case View.PROFILE:
        return <ProfileView onNavigate={setView} user={user} />;
      case View.EDIT_PROFILE:
        return <EditProfileView user={user} onNavigate={setView} onUpdateUser={setUser} />;
      case View.TREND_DETAIL:
        return <TrendDetailView onNavigate={setView} />;
      case View.ORDERS:
        return <OrdersView onNavigate={setView} />;
      case View.SETTINGS:
        return <SettingsView onNavigate={setView} />;
      case View.COUPONS:
        return <CouponsView onNavigate={setView} />;
      case View.HELP_CENTER:
        return <HelpCenterView onNavigate={setView} />;
      case View.SKIN_ANALYSIS:
        return <SkinAnalysisView onNavigate={setView} />;
      default:
        return <HomeView onNavigate={setView} onProductClick={handleNavigateToProduct} />;
    }
  };

  const hideBars = view === View.LANDING || 
                   view === View.PRODUCT_DETAIL || 
                   view === View.CHECKOUT || 
                   view === View.SKIN_ANALYSIS || 
                   view === View.CART || 
                   view === View.ORDERS || 
                   view === View.SETTINGS || 
                   view === View.COUPONS || 
                   view === View.HELP_CENTER || 
                   view === View.EDIT_PROFILE || 
                   view === View.TREND_DETAIL || 
                   view === View.VIDEO_DETAIL;

  return (
    <div className="min-h-screen bg-background selection:bg-primary/20">
      {!hideBars && <TopAppBar onCartClick={() => setView(View.CART)} cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)} />}
      <AnimatePresence mode="wait">
        <motion.main
          key={view}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className={hideBars ? "" : "pb-24 pt-16"}
        >
          {renderView()}
        </motion.main>
      </AnimatePresence>
      {!hideBars && <BottomNavBar currentView={view} onNavigate={setView} />}
    </div>
  );
}
