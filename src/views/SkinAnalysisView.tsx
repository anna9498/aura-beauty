import { ChevronLeft, Sparkles, Activity, Droplets, Sun, Wind } from 'lucide-react';
import { View } from '../types';

export function SkinAnalysisView({ onNavigate }: { onNavigate: (view: View) => void }) {
  const metrics = [
    { label: '水份含量', value: '78%', icon: Droplets, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: '修復指數', value: '92', icon: Activity, color: 'text-green-500', bg: 'bg-green-50' },
    { label: '黑色素值', value: '12', icon: Sun, color: 'text-amber-500', bg: 'bg-amber-50' },
    { label: '屏障強度', value: '優良', icon: Wind, color: 'text-purple-500', bg: 'bg-purple-50' },
  ];

  return (
    <div className="bg-surface min-h-screen pb-10">
      {/* Header */}
      <div className="px-6 py-6 flex items-center border-b border-outline/5">
        <button onClick={() => onNavigate(View.PROFILE)} className="p-2 -ml-2 text-primary">
          <ChevronLeft size={24} />
        </button>
        <h1 className="font-display text-xl font-semibold ml-4">專屬肌膚報告</h1>
      </div>

      <div className="px-6 py-8 space-y-10">
        {/* Main Score */}
        <section className="bg-gradient-to-br from-primary to-primary-container p-8 rounded-[40px] text-on-primary shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-10 translate-x-10 blur-3xl"></div>
          <div className="relative z-10 flex flex-col items-center text-center">
            <p className="font-label text-[10px] uppercase tracking-[0.3em] opacity-80 mb-4">SKIN VITALITY SCORE</p>
            <div className="relative mb-6">
              <svg className="w-40 h-40">
                <circle className="text-white/10" cx="80" cy="80" r="74" fill="transparent" stroke="currentColor" strokeWidth="2" />
                <circle className="text-white" cx="80" cy="80" r="74" fill="transparent" stroke="currentColor" strokeWidth="6" strokeDasharray={464} style={{ strokeDashoffset: 46  }} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-5xl font-bold">90</span>
                <span className="text-[10px] font-label opacity-60">良好</span>
              </div>
            </div>
            <p className="font-body text-sm max-w-[240px] opacity-90 leading-relaxed italic">
              " 您的肌膚展現出驚人的自我修復力，整體狀態非常平衡且健康。"
            </p>
          </div>
        </section>

        {/* Detailed Metrics Grid */}
        <section className="grid grid-cols-2 gap-4">
          {metrics.map((m) => (
            <div key={m.label} className="bg-white p-6 rounded-3xl border border-outline/5 shadow-sm space-y-4">
              <div className={`w-10 h-10 rounded-2xl ${m.bg} flex items-center justify-center ${m.color}`}>
                <m.icon size={20} />
              </div>
              <div>
                <p className="text-[10px] font-label uppercase tracking-widest text-secondary opacity-60 mb-1">{m.label}</p>
                <p className="font-display text-xl font-bold">{m.value}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Personalized Recommendations */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold">智慧保養建議</h2>
            <Sparkles size={18} className="text-primary" />
          </div>
          <div className="space-y-4">
            <div className="bg-surface-container-low p-6 rounded-3xl border border-outline/5 flex gap-4">
              <div className="w-12 h-12 rounded-xl border border-outline/10 flex-shrink-0 bg-white p-1">
                <img src="https://images.unsplash.com/photo-1556228515-7734e6a8ea20?w=100" alt="Product" className="w-full h-full object-cover rounded-lg" />
              </div>
              <div className="flex-grow">
                <h4 className="font-title text-sm font-medium mb-1">高效鎖水能量噴霧</h4>
                <p className="font-body text-xs text-secondary opacity-60">根據您的水份感測值，建議在下午 3 點補充一次。 </p>
              </div>
              <button 
                onClick={() => onNavigate(View.HOME)}
                className="text-primary p-2"
              >
                <ChevronLeft className="rotate-180" size={20} />
              </button>
            </div>
            <div className="bg-surface-container-low p-6 rounded-3xl border border-outline/5 flex gap-4">
              <div className="w-12 h-12 rounded-xl border border-outline/10 flex-shrink-0 bg-white p-1">
                <img src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=100" alt="Product" className="w-full h-full object-cover rounded-lg" />
              </div>
              <div className="flex-grow">
                <h4 className="font-title text-sm font-medium mb-1">夜間深度修復晚霜</h4>
                <p className="font-body text-xs text-secondary opacity-60">夜間是您的修復高峰期，厚塗此晚霜可提升 30% 修復力。</p>
              </div>
              <button 
                onClick={() => onNavigate(View.HOME)}
                className="text-primary p-2"
              >
                <ChevronLeft className="rotate-180" size={20} />
              </button>
            </div>
          </div>
        </section>

        <button 
          onClick={() => alert('已重新啟動感測器...')}
          className="w-full bg-surface text-primary py-5 rounded-2xl border-2 border-primary/20 font-label text-xs uppercase tracking-widest font-bold hover:bg-primary/5 transition-all"
        >
          重新分析肌膚
        </button>
      </div>
    </div>
  );
}
