import { ChevronLeft, Trash2, Minus, Plus, ShoppingBag } from 'lucide-react';
import { View, Product } from '../types';

interface CartItem extends Product {
  quantity: number;
}

interface CartViewProps {
  onNavigate: (view: View) => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
}

export function CartView({ onNavigate, cartItems, onUpdateQuantity, onRemoveItem }: CartViewProps) {
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 2000 ? 0 : 150;
  const total = subtotal + shipping;

  return (
    <div className="bg-surface min-h-screen pb-40">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-surface/80 backdrop-blur-md px-6 py-4 flex items-center justify-between border-bottom border-outline/5">
        <button onClick={() => onNavigate(View.HOME)} className="p-2 -ml-2 text-primary">
          <ChevronLeft size={24} />
        </button>
        <h1 className="font-display text-xl font-semibold">購物車</h1>
        <div className="w-10"></div>
      </div>

      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 px-10 text-center">
          <div className="w-24 h-24 rounded-full bg-surface-container-low flex items-center justify-center text-outline/20 mb-6">
            <ShoppingBag size={48} />
          </div>
          <h2 className="font-display text-2xl text-on-surface-variant mb-3">購物車目前是空的</h2>
          <p className="font-body text-sm text-secondary mb-10 opacity-60">探索美妝精品，呵護您的每一刻肌膚。</p>
          <button 
            onClick={() => onNavigate(View.HOME)}
            className="bg-primary text-on-primary px-10 py-4 rounded-full font-label text-xs uppercase tracking-widest shadow-md hover:shadow-lg active:scale-95 transition-all"
          >
            去逛逛產品
          </button>
        </div>
      ) : (
        <div className="px-6 py-6 space-y-6">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl p-4 flex gap-4 border border-outline/5 shadow-sm">
                <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow flex flex-col justify-between py-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-title text-sm font-semibold line-clamp-1">{item.name}</h3>
                      <p className="font-label text-[10px] text-secondary opacity-60 uppercase">{item.category}</p>
                    </div>
                    <button 
                      onClick={() => onRemoveItem(item.id)}
                      className="text-error/40 hover:text-error transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="font-display text-sm text-primary font-bold">NT$ {item.price.toLocaleString()}</p>
                    <div className="flex items-center gap-3 bg-surface-container-low rounded-lg px-2 py-1 border border-outline/5">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="w-6 h-6 flex items-center justify-center text-secondary hover:text-primary transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="font-display text-xs w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="w-6 h-6 flex items-center justify-center text-secondary hover:text-primary transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary Card */}
          <div className="bg-surface-container-lowest rounded-3xl p-6 space-y-4 border border-outline/5 shadow-sm">
            <div className="flex justify-between font-body text-sm text-secondary">
              <span>小計 ({cartItems.length} 個商品)</span>
              <span>NT$ {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between font-body text-sm text-secondary">
              <span>運費</span>
              <span>{shipping === 0 ? '免運' : `NT$ ${shipping.toLocaleString()}`}</span>
            </div>
            <div className="pt-4 border-t border-outline/5 flex justify-between items-center">
              <span className="font-display text-base font-semibold">總計</span>
              <span className="font-display text-xl text-primary font-bold">NT$ {total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      )}

      {/* Floating Checkout Bar */}
      {cartItems.length > 0 && (
        <div className="fixed bottom-0 left-0 w-full p-6 bg-white/80 backdrop-blur-xl border-t border-outline/5 z-30">
          <button 
            onClick={() => onNavigate(View.CHECKOUT)}
            className="w-full bg-primary text-on-primary h-14 rounded-2xl font-label text-sm uppercase tracking-[0.2em] shadow-lg hover:shadow-xl active:scale-[0.98] transition-all font-bold"
          >
            進行結帳
          </button>
          <p className="text-center mt-3 font-body text-[10px] text-secondary opacity-40">
            結帳過程全程加密，保障您的交易安全
          </p>
        </div>
      )}
    </div>
  );
}
