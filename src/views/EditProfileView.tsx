import { useState } from 'react';
import { ChevronLeft, Camera, Check } from 'lucide-react';
import { View, UserProfile } from '../types';

interface EditProfileViewProps {
  user: UserProfile;
  onNavigate: (view: View) => void;
  onUpdateUser: (user: UserProfile) => void;
}

export function EditProfileView({ user, onNavigate, onUpdateUser }: EditProfileViewProps) {
  const [formData, setFormData] = useState<UserProfile>(user);

  const handleSave = () => {
    onUpdateUser(formData);
    onNavigate(View.PROFILE);
  };

  return (
    <div className="bg-surface min-h-screen pb-10">
      {/* Header */}
      <div className="px-6 py-6 flex items-center justify-between border-b border-outline/5 sticky top-0 bg-white/80 backdrop-blur-md z-20">
        <div className="flex items-center">
          <button onClick={() => onNavigate(View.PROFILE)} className="p-2 -ml-2 text-primary">
            <ChevronLeft size={24} />
          </button>
          <h1 className="font-display text-xl font-semibold ml-4">修改個人資料</h1>
        </div>
        <button 
          onClick={handleSave}
          className="text-primary font-label text-sm font-bold uppercase tracking-widest flex items-center gap-1"
        >
          <Check size={18} />
          儲存
        </button>
      </div>

      <div className="px-6 py-10 space-y-10">
        {/* Avatar Section */}
        <div className="flex flex-col items-center gap-4">
          <div className="relative group cursor-pointer">
            <div className="w-28 h-28 rounded-full border-4 border-primary/10 overflow-hidden shadow-xl">
              <img src={formData.avatar} alt="Avatar" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full shadow-lg border-2 border-white">
              <Camera size={16} />
            </div>
            <div className="absolute inset-0 bg-black/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-[10px] text-white font-label uppercase tracking-widest">更換頭像</span>
            </div>
          </div>
          <p className="font-label text-[10px] text-secondary opacity-60 uppercase tracking-widest">目前等級: {formData.level}</p>
        </div>

        {/* Form Fields */}
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-label uppercase tracking-widest text-secondary ml-1">顯示名稱</label>
            <input 
              type="text" 
              className="w-full bg-surface-container h-14 rounded-xl px-5 font-body text-sm border border-outline/5 focus:border-primary/40 outline-none transition-all"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-label uppercase tracking-widest text-secondary ml-1">電子郵件</label>
            <input 
              type="email" 
              className="w-full bg-surface-container h-14 rounded-xl px-5 font-body text-sm border border-outline/5 focus:border-primary/40 outline-none transition-all"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-label uppercase tracking-widest text-secondary ml-1">聯繫電話</label>
            <input 
              type="tel" 
              className="w-full bg-surface-container h-14 rounded-xl px-5 font-body text-sm border border-outline/5 focus:border-primary/40 outline-none transition-all"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-label uppercase tracking-widest text-secondary ml-1">出生日期</label>
            <input 
              type="date" 
              className="w-full bg-surface-container h-14 rounded-xl px-5 font-body text-sm border border-outline/5 focus:border-primary/40 outline-none transition-all"
              value={formData.birthday}
              onChange={(e) => setFormData({ ...formData, birthday: e.target.value })}
            />
          </div>
        </div>

        <div className="pt-6">
          <p className="text-center font-body text-[10px] text-secondary opacity-40 leading-relaxed max-w-[240px] mx-auto">
            修改後的部分資訊可能需要經過系統審核。我們承諾保護您的隱私資料。
          </p>
        </div>
      </div>
    </div>
  );
}
