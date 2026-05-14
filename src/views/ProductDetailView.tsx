import { ChevronLeft, ShoppingBag, Heart, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import { View, Product } from '../types';
import { PRODUCTS } from '../constants';

interface ProductDetailProps {
  productId: string;
  onNavigate: (view: View) => void;
  onAddToCart: (product: Product) => void;
}

export function ProductDetailView({ productId, onNavigate, onAddToCart }: ProductDetailProps) {
  const product = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];

  return (
    <div className="bg-surface min-h-screen pb-32">
      {/* Header */}
      <div className="fixed top-0 left-0 w-full z-20 flex justify-between items-center px-6 py-4 bg-gradient-to-b from-white to-transparent">
        <button
          onClick={() => onNavigate(View.HOME)}
          className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-primary shadow-sm hover:scale-105 transition-all"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={() => onNavigate(View.CART)}
          className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-primary shadow-sm hover:scale-105 transition-all"
        >
          <ShoppingBag size={20} />
        </button>
      </div>

      {/* Main Image */}
      <div className="aspect-square w-full overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="px-6 -mt-8 relative z-10 bg-surface rounded-t-[32px] pt-10">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="font-label text-xs text-primary uppercase tracking-widest mb-1">{product.category}</p>
            <h1 className="font-display text-3xl text-on-surface leading-tight font-semibold">{product.name}</h1>
          </div>
          <button className="text-primary p-2">
            <Heart size={28} />
          </button>
        </div>

        <div className="flex items-center gap-4 mb-8">
          <span className="font-display text-2xl text-primary font-bold">NT$ {product.price.toLocaleString()}</span>
          <span className="font-body text-sm text-secondary line-through opacity-40">NT$ {(product.price * 1.5).toLocaleString()}</span>
          <span className="bg-tertiary-container text-on-tertiary-container px-2 py-0.5 rounded text-[10px] font-label font-bold uppercase">限定優惠</span>
        </div>

        <div className="flex gap-4 mb-10 overflow-x-auto no-scrollbar">
          <div className="bg-surface-container flex-shrink-0 px-4 py-2 rounded-lg border border-outline/5">
            <span className="font-label text-[10px] opacity-40 block mb-1">規格</span>
            <span className="font-body text-sm">{product.spec || '50ml'}</span>
          </div>
          <div className="bg-surface-container flex-shrink-0 px-4 py-2 rounded-lg border border-outline/5">
            <span className="font-label text-[10px] opacity-40 block mb-1">適合膚質</span>
            <span className="font-body text-sm">全膚質適用</span>
          </div>
          <div className="bg-surface-container flex-shrink-0 px-4 py-2 rounded-lg border border-outline/5">
            <span className="font-label text-[10px] opacity-40 block mb-1">主要成份</span>
            <span className="font-body text-sm">玻尿酸、維生素C</span>
          </div>
        </div>

        <section className="space-y-6 mb-10">
          <h2 className="font-display text-xl text-on-surface font-medium border-l-4 border-primary pl-4">產品描述</h2>
          <p className="font-body text-sm text-secondary leading-relaxed opacity-80">
            {product.description}
            這款產品採用專利提取技術，能深入肌底由內而外喚醒肌膚的光澤感。配合獨家「時空鎖水」技術，能在肌膚表面形成一道天然屏障，長效鎖住水份，讓您的肌膚時刻保持飽滿Q彈。
          </p>
        </section>

        {/* Benefits */}
        <div className="grid grid-cols-1 gap-4 mb-10">
          <div className="flex items-center gap-4 p-4 bg-surface-container-low rounded-2xl border border-outline/5">
            <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="font-title text-sm font-medium">100% 正品保證</p>
              <p className="font-body text-[10px] text-secondary opacity-60">官方授權銷售，品質絕不妥協</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-surface-container-low rounded-2xl border border-outline/5">
            <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary">
              <Truck size={20} />
            </div>
            <div>
              <p className="font-title text-sm font-medium">尊榮免運服務</p>
              <p className="font-body text-[10px] text-secondary opacity-60">單筆訂單滿 $2,000 即享黑貓宅急便免運</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-surface-container-low rounded-2xl border border-outline/5">
            <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary">
              <RefreshCcw size={20} />
            </div>
            <div>
              <p className="font-title text-sm font-medium">7 天鑑賞期</p>
              <p className="font-body text-[10px] text-secondary opacity-60">完整包裝未拆封即可申請退換貨</p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Bar */}
      <div className="fixed bottom-0 left-0 w-full p-6 bg-white/80 backdrop-blur-xl border-t border-outline/5 flex gap-4 items-center z-30">
        <button
          onClick={() => onNavigate(View.AR_TRYON)}
          className="flex-shrink-0 w-14 h-14 rounded-2xl border border-primary/20 flex flex-col items-center justify-center text-primary hover:bg-primary/5 transition-colors"
        >
          <span className="font-label text-[8px] uppercase tracking-tighter">AR TRY-ON</span>
        </button>
        <button
          onClick={() => {
            // --- 在這裡加上 console.log ---
            console.log("🚀 按鈕點擊成功！準備傳送商品：", product.name, "ID:", product.id);

            onAddToCart(product); // 這是呼叫父層的函式
            onNavigate(View.CART);
          }}
          className="flex-grow bg-primary text-on-primary h-14 rounded-2xl font-label text-sm uppercase tracking-[0.2em] shadow-lg hover:shadow-xl active:scale-[0.98] transition-all font-bold"
        >
          立即加入購物車
        </button>
      </div>
    </div>
  );
}
