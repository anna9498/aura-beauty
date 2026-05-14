import { ChevronLeft, Ticket, Sparkles, Gift } from 'lucide-react';
import { View } from '../types';

export function CouponsView({ onNavigate }: { onNavigate: (view: View) => void }) {
  const coupons = [
    { id: 1, title: '首購現折 $200', code: 'AURA200', expiry: '2024-12-31', desc: '適用於全館單筆訂單滿 $2,000 以上之消費。', type: 'cash' },
    { id: 2, title: '運費免除券', code: 'FREESHIP', expiry: '2024-06-30', desc: '不限金額，享黑貓宅急便免運服務乙次。', type: 'shipping' },
    { id: 3, title: '奢華晚霜體驗組', code: 'NIGHTGIFT', expiry: '2024-05-31', desc: '結帳輸入此代碼，隨貨贈送晚霜旅行組乙套。', type: 'gift' }
  ];

  return (
    <div className="bg-surface min-h-screen pb-10">
      <div className="px-6 py-6 flex items-center border-b border-outline/5 sticky top-0 bg-white/80 backdrop-blur-md z-20">
        <button onClick={() => onNavigate(View.PROFILE)} className="p-2 -ml-2 text-primary">
          <ChevronLeft size={24} />
        </button>
        <h1 className="font-display text-xl font-semibold ml-4">會員禮遇</h1>
      </div>

      <div className="px-6 py-8 space-y-8">
        <div className="bg-gradient-to-r from-primary to-primary-container p-8 rounded-3xl text-on-primary">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="font-label text-[10px] uppercase tracking-widest opacity-80 mb-1">MEMBER STATUS</p>
              <h2 className="font-display text-3xl font-bold">SILVER TIER</h2>
            </div>
            <Sparkles size={24} />
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-label uppercase tracking-widest opacity-60">
              <span>Points</span>
              <span>Next Reward</span>
            </div>
            <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
              <div className="w-3/4 h-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"></div>
            </div>
            <div className="flex justify-between text-[10px] font-label font-bold">
              <span>1,200 P</span>
              <span>1,500 P</span>
            </div>
          </div>
        </div>

        <section className="space-y-6">
          <h3 className="font-display text-xl font-medium">我的優惠券</h3>
          <div className="space-y-4">
            {coupons.map((c) => (
              <div key={c.id} className="bg-white rounded-2xl border border-outline/5 flex overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                <div className={`w-24 flex flex-col items-center justify-center border-r-2 border-dashed border-outline/10 ${c.type === 'cash' ? 'bg-primary/5 text-primary' : 'bg-surface-container-low text-secondary'}`}>
                  {c.type === 'cash' ? <Ticket size={28} /> : (c.type === 'gift' ? <Gift size={28} /> : <Ticket size={28} className="opacity-40" />)}
                  <span className="font-label text-[8px] uppercase tracking-tighter mt-2">VOUCHER</span>
                </div>
                <div className="flex-grow p-5 space-y-2">
                  <h4 className="font-title text-base font-bold">{c.title}</h4>
                  <p className="font-body text-xs text-secondary opacity-60 leading-relaxed">{c.desc}</p>
                  <div className="pt-2 flex justify-between items-center">
                    <span className="font-label text-[10px] text-primary bg-primary/5 px-2 py-0.5 rounded uppercase font-bold tracking-widest">{c.code}</span>
                    <span className="text-[9px] font-label text-secondary opacity-40">有效至 {c.expiry}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
