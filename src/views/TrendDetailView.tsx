import { ChevronLeft, Heart, MessageSquare, Share2, Sparkles, BookOpen } from 'lucide-react';
import { View } from '../types';

export function TrendDetailView({ onNavigate }: { onNavigate: (view: View) => void }) {
  return (
    <div className="bg-surface min-h-screen pb-20">
      {/* Hero Header */}
      <div className="relative h-96 w-full">
        <img 
          src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800" 
          alt="Beauty Trend" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <button 
          onClick={() => onNavigate(View.PROFILE)}
          className="absolute top-8 left-6 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/10 text-white"
        >
          <ChevronLeft size={24} />
        </button>
        <div className="absolute bottom-10 left-6 right-6">
          <span className="bg-primary text-white px-3 py-1 rounded text-[10px] font-label uppercase tracking-widest mb-4 inline-block font-bold">2024 夏季趨勢</span>
          <h1 className="font-display text-3xl text-white font-bold leading-tight">玻璃肌感：極簡高效的保養公式</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 -mt-6 relative z-10 bg-surface rounded-t-[32px] pt-10">
        <div className="flex items-center gap-4 mb-8 pb-8 border-b border-outline/5">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuByufF5N3ZswpXZnLoIJ6pEfxt5ExUcbuNhH2iKC2UN1CWTZwLi1t8JShhUAeFSJg9WDPhvTpobCQg9IqMTywsy3AayDjmuMPry2oIc0Oa-wXzEMMB2ArVhwiPdQlkU6HUFL4fhYY53MqOW1RDtS7aXBfFvCrPbNCe3sK52229q3uQR2QUDX5mn0hv7k8uJwmDBHj6To4USYvsNCkrVVhyAkjY4lTFMl__ZBnkWrea29J17CNdyv8l85SNfbn4hZZsy8tEw91FSTVd7" className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="font-title text-sm font-bold">Aura Editorial</p>
            <p className="font-body text-[10px] text-secondary opacity-60">資深美容編輯 • 2024年5月12日</p>
          </div>
          <button className="ml-auto text-primary border border-primary/20 px-4 py-1.5 rounded-full text-[10px] font-label uppercase tracking-widest font-bold">關注</button>
        </div>

        <div className="space-y-6 font-body text-secondary leading-relaxed text-sm">
          <p className="first-letter:text-5xl first-letter:font-display first-letter:font-bold first-letter:text-primary first-letter:mr-3 first-letter:float-left">
            今年的美妝界再次掀起了「玻璃肌」(Glass Skin) 的熱潮，但與以往不同的是，今年強調的是更極簡、更高效的保養精髓。不再是繁瑣的 10 步驟，而是精確針對肌膚屏障與深層修復。
          </p>
          <div className="bg-surface-container-low p-6 rounded-3xl border-l-4 border-primary">
            <p className="italic text-on-surface">" 真正的光澤感不是來自化妝品的堆疊，而是肌膚健康的自然透射。"</p>
          </div>
          <h2 className="font-display text-xl text-on-surface font-semibold pt-4">三大核心要素</h2>
          <ol className="list-decimal pl-5 space-y-4">
            <li>
              <strong className="text-on-surface">微量角質代谢：</strong> 使用極低濃度的 PHA 替代傳統高濃度果酸，確保天天使用也不傷屏障。
            </li>
            <li>
              <strong className="text-on-surface">多重玻尿酸層析：</strong> 結合大中、極小分子，分層管理肌膚各層含水量。
            </li>
            <li>
              <strong className="text-on-surface">屏障擬態科技：</strong> 補充神經醯胺與肌膚天然脂質極為接近的成分，加速修復。
            </li>
          </ol>
          <img 
            src="https://images.unsplash.com/photo-1556228515-7734e6a8ea20?w=600" 
            alt="Product in use" 
            className="w-full rounded-3xl my-8"
          />
          <h2 className="font-display text-xl text-on-surface font-semibold pt-4">編輯推薦清單</h2>
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-2xl border border-outline/5 flex gap-4 items-center shadow-sm">
              <div className="w-16 h-16 rounded-xl bg-surface flex-shrink-0">
                <img src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=150" className="w-full h-full object-cover rounded-xl" />
              </div>
              <div className="flex-grow">
                <h4 className="font-title text-sm font-bold">晨曦煥采精華液</h4>
                <p className="text-[10px] opacity-60">日間提亮與防禦</p>
              </div>
              <button 
                onClick={() => onNavigate(View.HOME)}
                className="bg-primary text-white p-2 rounded-full shadow-md"
              >
                <Sparkles size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-12 pt-8 border-t border-outline/5 flex justify-between items-center px-4">
          <div className="flex gap-6">
            <button className="flex items-center gap-2 text-secondary hover:text-primary transition-colors">
              <Heart size={20} />
              <span className="text-xs font-label">1.2k</span>
            </button>
            <button className="flex items-center gap-2 text-secondary hover:text-primary transition-colors">
              <MessageSquare size={20} />
              <span className="text-xs font-label">45</span>
            </button>
          </div>
          <div className="flex gap-4">
            <button className="text-secondary"><Share2 size={20} /></button>
            <button className="text-secondary"><BookOpen size={20} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
