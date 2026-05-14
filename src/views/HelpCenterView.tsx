import { ChevronLeft, Search, MessageCircle, Mail, Phone, BookOpen } from 'lucide-react';
import { View } from '../types';

export function HelpCenterView({ onNavigate }: { onNavigate: (view: View) => void }) {
  const faqs = [
    '如何追蹤我的訂單？',
    '產品過敏如何申請退貨？',
    '會員點數如何折抵消費？',
    '運送地區包含哪些？',
  ];

  return (
    <div className="bg-surface min-h-screen pb-10">
      <div className="px-6 py-6 flex items-center border-b border-outline/5 sticky top-0 bg-white/80 backdrop-blur-md z-20">
        <button onClick={() => onNavigate(View.SETTINGS)} className="p-2 -ml-2 text-primary">
          <ChevronLeft size={24} />
        </button>
        <h1 className="font-display text-xl font-semibold ml-4">說明中心</h1>
      </div>

      <div className="px-6 py-8 space-y-10">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary opacity-40" size={18} />
          <input 
            type="text" 
            placeholder="搜尋常見問題..." 
            className="w-full bg-surface-container h-14 rounded-2xl pl-12 pr-6 font-body text-sm border border-outline/5 focus:border-primary/40 outline-none transition-all shadow-sm"
          />
        </div>

        {/* Contact Options */}
        <section className="grid grid-cols-2 gap-4">
          <div className="bg-primary/5 p-6 rounded-3xl border border-primary/10 flex flex-col items-center text-center gap-3">
            <MessageCircle className="text-primary" size={24} />
            <span className="font-title text-sm font-bold">線上客服</span>
            <p className="text-[10px] font-body text-secondary opacity-60">週一至週五 09:00-18:00</p>
          </div>
          <div className="bg-surface-container-low p-6 rounded-3xl border border-outline/5 flex flex-col items-center text-center gap-3">
            <Mail className="text-secondary" size={24} />
            <span className="font-title text-sm font-bold">郵件反饋</span>
            <p className="text-[10px] font-body text-secondary opacity-60">24小時內回覆</p>
          </div>
        </section>

        {/* FAQ List */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <BookOpen size={18} className="text-primary" />
            <h2 className="font-display text-lg font-semibold text-on-surface">熱門常見問題</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((q) => (
              <button 
                key={q}
                className="w-full flex items-center justify-between p-5 bg-white border border-outline/5 rounded-2xl hover:bg-surface-container-low transition-colors text-left"
              >
                <span className="font-body text-sm text-secondary">{q}</span>
                <ChevronLeft size={16} className="rotate-180 opacity-20" />
              </button>
            ))}
          </div>
        </section>

        {/* Support Banner */}
        <section className="bg-surface-container-high p-8 rounded-[32px] text-center space-y-4">
          <h3 className="font-display text-xl font-bold">需要更深入的肌膚諮詢？</h3>
          <p className="font-body text-xs text-secondary opacity-70 leading-relaxed">
            我們提供一對一的線上美容導師諮詢服務，為您量身打造專屬保養方案。
          </p>
          <button className="bg-primary text-white px-8 py-3 rounded-full font-label text-[10px] uppercase tracking-widest font-bold shadow-lg">
            立即預約
          </button>
        </section>
      </div>
    </div>
  );
}
