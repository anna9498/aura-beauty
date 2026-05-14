import { CATEGORIES } from '../constants';
import { CategoryCard } from '../components/Cards';
import { Search } from 'lucide-react';
import { View } from '../types';

export function CategoriesView({ onNavigate }: { onNavigate: (view: View) => void }) {
  return (
    <div className="px-6 space-y-12 pb-10">
      {/* Search Bar */}
      <div className="relative max-w-xl mx-auto w-full">
        <input 
          className="w-full bg-transparent border-b border-outline/30 focus:border-primary transition-all py-4 pl-2 pr-12 font-body text-base placeholder:text-outline focus:ring-0" 
          placeholder="搜尋您的美感靈感..." 
          type="text"
        />
        <Search className="absolute right-2 top-4 text-secondary/60" size={24} strokeWidth={1.5} />
      </div>

      {/* Featured Banner */}
      <section>
        <div className="relative rounded-2xl overflow-hidden aspect-[21/9] flex items-center p-8 group cursor-pointer border border-outline/5 shadow-md">
          <img 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQLdIEPKSW8qaodXMERUV2mh2b_6rOJGo7mZhm0ydIWYQHMyQKz2ua0uYcDXHNRJ4e0CRl33mi6xbPm9O81Y11Mqf_MF_CXG9dbBR2rH3mW6gR3Ypk2fsmuu_qIXZN9BjIYnO3sEIyXHI7GzBMMqtfo1_L5Lq87PUUUEsfwcitPRE0MPFj42GNraXqDDS9ebAXzgAtNoRQzFfOkEu1DqtkQ5J6Zak053YPjONP1TRplPzqOz7rYJftRXyyu2bLHV8B7wFwL2gAIMlc" 
            alt="French Elegance Skincare"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-container/90 via-surface-container/60 to-transparent"></div>
          <div className="relative z-10 max-w-[280px]">
            <span className="font-label text-[10px] text-primary mb-2 block uppercase tracking-[0.2em]">SEASONAL SPECIAL</span>
            <h2 className="font-display text-2xl text-on-surface mb-3 leading-tight font-semibold">法式優雅保養系列</h2>
            <p className="text-secondary mb-6 text-sm font-body leading-relaxed">探索專為亞洲肌膚設計的奢華護理，讓每一吋肌膚都散發天生光采。</p>
            <button 
              onClick={() => onNavigate(View.HOME)}
              className="bg-primary text-on-primary px-8 py-2.5 rounded-full font-label text-xs uppercase tracking-wider hover:opacity-90 transition-all shadow active:scale-95"
            >
              立即探索
            </button>
          </div>
        </div>
      </section>

      {/* Collection Grid */}
      <section>
        <div className="flex justify-between items-end mb-8">
          <div>
            <p className="font-label text-[10px] text-tertiary mb-1 uppercase tracking-[0.2em] font-bold">COLLECTIONS</p>
            <h3 className="font-display text-3xl text-on-surface">產品分類</h3>
          </div>
          <button 
            onClick={() => onNavigate(View.HOME)}
            className="text-primary font-label text-xs border-b border-primary/20 pb-1"
          >
            查看全部
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {CATEGORIES.map(category => (
            <div key={category.id}>
              <CategoryCard 
                category={category} 
                onClick={() => onNavigate(View.HOME)}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Recommended Ritual Entry */}
      <section className="bg-surface-container-low rounded-3xl p-8 flex flex-col items-center text-center gap-6 border border-outline/5 shadow-inner">
        <div>
          <h3 className="font-display text-2xl mb-2 text-on-surface">專屬肌膚儀式</h3>
          <p className="text-secondary text-sm font-body max-w-[280px] leading-relaxed mx-auto opacity-80">透過我們的 AR 試妝與肌膚分析，為您量身打造最完美的保養與彩妝方案。</p>
        </div>
        <div className="flex gap-4 w-full justify-center">
          <button 
            onClick={() => onNavigate(View.SKIN_ANALYSIS)}
            className="bg-white border border-outline/10 text-primary px-6 py-3 rounded-xl font-label text-xs uppercase tracking-wider shadow-sm hover:shadow active:scale-95 transition-all"
          >
            肌膚檢測
          </button>
          <button 
            onClick={() => onNavigate(View.AR_TRYON)}
            className="bg-tertiary-container text-on-tertiary-container px-6 py-3 rounded-xl font-label text-xs uppercase tracking-wider shadow-sm hover:shadow active:scale-95 transition-all"
          >
            AR 試妝
          </button>
        </div>
      </section>
    </div>
  );
}
