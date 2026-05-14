import { PRODUCTS } from '../constants';
import { ProductCard } from '../components/Cards';
import { RitualTimer } from '../components/RitualTimer';
import { Sparkles } from 'lucide-react';

import { View } from '../types';

export function HomeView({ onNavigate, onProductClick }: { onNavigate: (view: View) => void, onProductClick: (id: string) => void }) {
  return (
    <div className="space-y-12 pb-10">
      {/* Hero Section */}
      <section className="px-6">
        <div className="relative aspect-[4/5] rounded-xl overflow-hidden group">
          <img 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDazJN8bAyjevSowI_VzmJDBr7UPy3CaAzBg9K06hLYt_pD-d9E9QEAamGzbgK2eD4GPBTvc4bubJpCmuIiGPTBWpjvl3g_4DAy0D4z-7sjvI2T7MwoDvg3nb7_aBwJUy5ZFE4Pjqg2ULzdEYEt1Hp78_I8UmqZFP034v1vZRMw_W78kXEz4u6Uz4Yw5d22reZHMvBj_Yw6TCOFaFCEnJQkhPGoIfp7E-RdI8W5QDv4RBDrk4e4d2DAF5WYAuOK7ucfwmBqn2BcJz3h" 
            alt="Hero Skincare"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-6">
            <p className="font-label text-[10px] text-white/80 mb-2 tracking-[0.2em] uppercase">SEASONAL HIGHLIGHT</p>
            <h2 className="font-display text-3xl text-white mb-4">晨曦之美：秋季修復系列</h2>
            <button 
              onClick={() => onNavigate(View.CATEGORIES)}
              className="bg-surface/90 text-primary px-6 py-2 rounded-full font-label text-xs w-fit hover:bg-white transition-all active:scale-95"
            >
              探索更多
            </button>
          </div>
        </div>
      </section>

      {/* AR Entry Promo */}
      <section className="px-6">
        <div className="bg-secondary-container rounded-xl p-8 flex flex-col items-center justify-between gap-6 overflow-hidden relative">
          <div className="z-10 text-center">
            <h3 className="font-display text-2xl text-on-primary-container mb-2">AR 虛擬試妝</h3>
            <p className="text-on-secondary-container font-body text-sm max-w-md mx-auto leading-relaxed">利用先進的人工智慧技術，在幾秒鐘內找到最適合您的唇色與腮紅。</p>
            <button 
              onClick={() => onNavigate(View.AR_TRYON)}
              className="mt-6 bg-primary text-white px-8 py-3 rounded-full font-label text-sm hover:opacity-90 transition-all flex items-center justify-center gap-2 mx-auto shadow-sm active:scale-95"
            >
              立即體驗
            </button>
          </div>
          <div className="relative w-64 h-64 opacity-80">
            <div className="absolute inset-0 rounded-full border border-tertiary-container animate-pulse"></div>
            <img 
              className="w-full h-full object-cover rounded-full" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdzTDV8H_xEmaFsfnAfukrFR4nOChzWjb97cs0rMuMZqwjaX8_xvkjlF4UpwOGg9CU_v4R-k5pI-p6l38SmGCTO0dw_jiIuRAyz0gQvOdqCHvzbPrToURAoZzoXsTcyN5Z3AmK1J_0r0QhBYgq0C7RPM-bZsqIyv-2R9keGjCFXrmP35gaC2TVn1aU1UOn1p4fZdGkAJ69OKIkgI_CukTcASst54bi5Z5NMgTyn009OJvS5wrN_3OxcMqTNYZueXvkV5rXxOR6zZzj" 
              alt="AR Model"
            />
          </div>
        </div>
      </section>

      {/* Recommendations */}
      <section className="px-6">
        <div className="flex justify-between items-end mb-8">
          <div>
            <p className="font-label text-[10px] text-primary mb-1 tracking-[0.2em] uppercase">RECOMMENDED FOR YOU</p>
            <h3 className="font-display text-2xl text-on-surface">專屬您的美學推薦</h3>
          </div>
          <a className="font-label text-xs text-secondary hover:text-primary transition-colors border-b border-secondary/20 pb-1" href="#">查看全部</a>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8">
          {PRODUCTS.map(product => (
            <div key={product.id}>
              <ProductCard 
                product={product} 
                onClick={() => onProductClick(product.id)}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Ritual Timer Component */}
      <section className="px-6">
        <RitualTimer />
      </section>
    </div>
  );
}
