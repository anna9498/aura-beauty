import { ChevronLeft, Bell, Lock, User, Eye, Globe, Info, MessageCircleQuestion } from 'lucide-react';
import { View } from '../types';

export function SettingsView({ onNavigate }: { onNavigate: (view: View) => void }) {
  const sections = [
    {
      title: '帳戶設定',
      items: [
        { label: '個人資料', icon: User },
        { label: '通知設定', icon: Bell },
        { label: '隱私與安全', icon: Lock },
      ]
    },
    {
      title: '一般',
      items: [
        { label: '外觀顯示', icon: Eye },
        { label: '語言 (Language)', icon: Globe },
      ]
    },
    {
      title: '支援與關於',
      items: [
        { label: '幫助中心', icon: MessageCircleQuestion },
        { label: '關於 AURA Beauty', icon: Info },
      ]
    }
  ];

  return (
    <div className="bg-surface min-h-screen pb-10">
      <div className="px-6 py-6 flex items-center border-b border-outline/5 sticky top-0 bg-white/80 backdrop-blur-md z-20">
        <button onClick={() => onNavigate(View.PROFILE)} className="p-2 -ml-2 text-primary">
          <ChevronLeft size={24} />
        </button>
        <h1 className="font-display text-xl font-semibold ml-4">設定</h1>
      </div>

      <div className="px-6 py-8 space-y-10">
        {sections.map((section) => (
          <div key={section.title} className="space-y-4">
            <h2 className="font-label text-[10px] uppercase tracking-[0.2em] text-secondary opacity-60 ml-1">{section.title}</h2>
            <div className="bg-white rounded-3xl border border-outline/5 overflow-hidden shadow-sm">
              {section.items.map((item, idx) => (
                <button 
                  key={item.label}
                  onClick={() => {
                    if (item.label === '個人資料') onNavigate(View.EDIT_PROFILE);
                    else if (item.label === '幫助中心') onNavigate(View.HELP_CENTER);
                    else alert(`進入 ${item.label}`);
                  }}
                  className={`w-full flex items-center justify-between p-5 hover:bg-surface-container-low transition-colors ${idx !== section.items.length - 1 ? 'border-b border-outline/5' : ''}`}
                >
                  <div className="flex items-center gap-4">
                    <item.icon size={20} className="text-secondary" />
                    <span className="font-body text-base">{item.label}</span>
                  </div>
                  <ChevronLeft size={16} className="rotate-180 text-secondary opacity-40" />
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="pt-4 flex flex-col gap-4">
          <p className="text-center font-body text-[10px] text-secondary opacity-40">版本 2.4.0 (Build 8829)</p>
          <button 
            onClick={() => onNavigate(View.LANDING)}
            className="w-full py-5 text-error font-label text-xs uppercase tracking-widest font-bold border border-error/10 rounded-2xl hover:bg-error/5 transition-all"
          >
            登出帳號
          </button>
        </div>
      </div>
    </div>
  );
}
