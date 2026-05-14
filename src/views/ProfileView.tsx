import { Bookmark, Heart, ChevronRight, Gift, Library, Headphones, Settings, Edit3 } from 'lucide-react';
import { ArrowForward } from '../components/Icons';
import { View, UserProfile } from '../types';

export function ProfileView({ onNavigate, user }: { onNavigate: (view: View) => void, user: UserProfile }) {
  const menuItems = [
    { label: '會員禮遇', icon: Gift },
    { label: '美妝趨勢', icon: Library },
    { label: '客服中心', icon: Headphones },
    { label: '帳號設定', icon: Settings },
  ];

  return (
    <div className="px-6 pb-10 space-y-12">
      {/* Profile Header */}
      <section className="flex flex-col items-center relative">
        <button 
          onClick={() => onNavigate(View.EDIT_PROFILE)}
          className="absolute top-0 right-0 p-2 bg-surface-container rounded-full text-primary shadow-sm hover:scale-105 transition-all"
        >
          <Edit3 size={18} />
        </button>
        <div className="relative mb-6">
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-primary-container p-1 shadow-sm">
            <img 
              src={user.avatar} 
              alt="User" 
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div className="absolute -bottom-1 -right-1 bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full text-[10px] uppercase font-label tracking-widest shadow-sm border border-on-tertiary-container/10">
            {user.level}
          </div>
        </div>
        <div className="text-center">
          <h2 className="font-display text-2xl text-primary font-bold">{user.name}</h2>
          <p className="font-body text-sm text-secondary opacity-70">Aura Member • {user.points} P</p>
        </div>
      </section>

      {/* Skin Report Hero */}
      <section>
        <div className="relative overflow-hidden rounded-xl bg-surface-container-high aspect-[16/9] flex items-center group cursor-pointer transition-all duration-500 hover:shadow-lg border border-outline/5">
          <div className="absolute inset-0">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_UYJIeavGeTGyQW6jqrRkHgFJ7Bl8D7qbb3NjlwEcriEi6BjtVublXSxZ-xejW4Tvx4EqDLGVsUm0dJK00_8-UzpqQAvhs7Z5qGtE8AnKbYQ6X7xtNb2NEFEzfb242gQdQvOma8ykccZ0OW020yUNQIwaghb2WNebCweqL7KxyP1Nf3iF8fj_FSgn7NRZtwaa6UB0TbYfoOOeT8hDVXldMlr_JXE9Hg9D7XF0NMtK-6VrnB_CpJXE_ji5RZ0rHZ7dIkDf4JD5yr_P" 
              alt="Skin Report" 
              className="w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div 
            onClick={() => onNavigate(View.SKIN_ANALYSIS)}
            className="relative z-10 p-6 w-full flex justify-between items-end"
          >
            <div className="space-y-2">
              <span className="font-label text-[10px] text-tertiary tracking-[0.2em] uppercase">智能分析</span>
              <h3 className="font-title text-lg text-on-surface">專屬肌膚報告</h3>
              <p className="font-body text-xs text-secondary max-w-[200px] leading-relaxed">查看最近一次的肌膚水分與修復指數分析結果。</p>
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); onNavigate(View.SKIN_ANALYSIS); }}
              className="bg-primary text-on-primary px-5 py-2 rounded-lg font-label text-[10px] uppercase tracking-wider hover:opacity-90 shadow-sm"
            >
              查看詳情
            </button>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="grid grid-cols-2 gap-4">
        <div 
          onClick={() => onNavigate(View.ORDERS)}
          className="bg-surface-container-low p-6 rounded-xl flex flex-col gap-4 border border-outline/5 hover:border-outline/10 transition-all active:scale-95 cursor-pointer shadow-sm"
        >
          <div className="flex justify-between items-start">
            <Bookmark size={24} className="text-primary" />
            <span className="bg-primary-container text-on-primary-container text-[10px] px-2 py-0.5 rounded-full font-label tracking-wider">3 待收貨</span>
          </div>
          <div>
            <h4 className="font-title text-base">我的訂單</h4>
            <p className="font-body text-xs text-secondary opacity-60">追蹤包裹進度</p>
          </div>
        </div>
        <div 
          onClick={() => alert('進入收藏清單')}
          className="bg-surface-container-low p-6 rounded-xl flex flex-col gap-4 border border-outline/5 hover:border-outline/10 transition-all active:scale-95 cursor-pointer shadow-sm"
        >
          <Heart size={24} className="text-primary" fill="currentColor" />
          <div>
            <h4 className="font-title text-base">收藏清單</h4>
            <p className="font-body text-xs text-secondary opacity-60">12 件心儀單品</p>
          </div>
        </div>
      </section>

      {/* App Menu */}
      <div className="space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const handleMenuClick = () => {
            switch(item.label) {
              case '會員禮遇': onNavigate(View.COUPONS); break;
              case '美妝趨勢': onNavigate(View.TREND_DETAIL); break;
              case '客服中心': onNavigate(View.HELP_CENTER); break;
              case '帳號設定': onNavigate(View.SETTINGS); break;
              default: alert(`進入 ${item.label}`);
            }
          };

          return (
            <div 
              key={item.label} 
              onClick={handleMenuClick}
              className="flex items-center justify-between p-4 bg-surface rounded-lg hover:bg-surface-container-low transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <Icon size={20} className="text-secondary group-hover:text-primary transition-colors" />
                <span className="font-body text-base">{item.label}</span>
              </div>
              <ChevronRight size={18} className="text-outline opacity-40 group-hover:opacity-100 transition-opacity" />
            </div>
          );
        })}
      </div>

      <button 
        onClick={() => onNavigate(View.LANDING)}
        className="w-full py-4 border border-outline/10 rounded-xl text-error font-label text-sm tracking-[0.2em] uppercase hover:bg-error/5 transition-all active:scale-[0.98]"
      >
        登出帳號
      </button>
    </div>
  );
}
