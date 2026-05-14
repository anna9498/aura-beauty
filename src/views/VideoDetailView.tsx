import { ChevronLeft, Heart, MessageSquare, Bookmark, Share2, Play } from 'lucide-react';
import { View } from '../types';

export function VideoDetailView({ onNavigate }: { onNavigate: (view: View) => void }) {
  return (
    <div className="bg-black min-h-screen text-white">
      {/* Video Player Mockup */}
      <div className="relative aspect-[9/16] w-full bg-zinc-900 overflow-hidden">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuByufF5N3ZswpXZnLoIJ6pEfxt5ExUcbuNhH2iKC2UN1CWTZwLi1t8JShhUAeFSJg9WDPhvTpobCQg9IqMTywsy3AayDjmuMPry2oIc0Oa-wXzEMMB2ArVhwiPdQlkU6HUFL4fhYY53MqOW1RDtS7aXBfFvCrPbNCe3sK52229q3uQR2QUDX5mn0hv7k8uJwmDBHj6To4USYvsNCkrVVhyAkjY4lTFMl__ZBnkWrea29J17CNdyv8l85SNfbn4hZZsy8tEw91FSTVd7" 
          alt="Video Thumbnail"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/40">
            <Play size={40} className="ml-2" />
          </div>
        </div>

        {/* Back Button */}
        <button 
          onClick={() => onNavigate(View.COMMUNITY)}
          className="absolute top-8 left-6 w-10 h-10 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center border border-white/10"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Right Side Overlay Actions */}
        <div className="absolute right-6 bottom-32 flex flex-col gap-8 items-center">
          <div className="flex flex-col items-center gap-1 group">
            <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-active:scale-90 transition-all">
              <Heart size={24} />
            </div>
            <span className="text-[10px] font-label">2.4k</span>
          </div>
          <div className="flex flex-col items-center gap-1 group">
            <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-active:scale-90 transition-all">
              <MessageSquare size={24} />
            </div>
            <span className="text-[10px] font-label">128</span>
          </div>
          <div className="flex flex-col items-center gap-1 group">
            <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-active:scale-90 transition-all">
              <Bookmark size={24} />
            </div>
            <span className="text-[10px] font-label">850</span>
          </div>
          <div className="flex flex-col items-center gap-1 group">
            <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-active:scale-90 transition-all">
              <Share2 size={24} />
            </div>
            <span className="text-[10px] font-label">分享</span>
          </div>
        </div>

        {/* Info Overlay at Bottom */}
        <div className="absolute bottom-10 left-6 right-20 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuByufF5N3ZswpXZnLoIJ6pEfxt5ExUcbuNhH2iKC2UN1CWTZwLi1t8JShhUAeFSJg9WDPhvTpobCQg9IqMTywsy3AayDjmuMPry2oIc0Oa-wXzEMMB2ArVhwiPdQlkU6HUFL4fhYY53MqOW1RDtS7aXBfFvCrPbNCe3sK52229q3uQR2QUDX5mn0hv7k8uJwmDBHj6To4USYvsNCkrVVhyAkjY4lTFMl__ZBnkWrea29J17CNdyv8l85SNfbn4hZZsy8tEw91FSTVd7" className="w-full h-full object-cover" />
            </div>
            <span className="font-title text-sm font-bold">Aura Studio</span>
            <button className="bg-primary px-4 py-1.5 rounded-full text-[10px] font-label uppercase tracking-widest font-bold">關注</button>
          </div>
          <h2 className="font-display text-xl leading-tight">法式優雅：晨間 5 分鐘速成妝容教學</h2>
          <p className="font-body text-xs text-white/60 line-clamp-2">在這集教學中，我們將揭示如何利用 Aura 的經典產品在 5 分鐘內打造出優雅的法式自然妝容...</p>
        </div>
      </div>
    </div>
  );
}
