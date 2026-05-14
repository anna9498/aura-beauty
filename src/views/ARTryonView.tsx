import { useState } from 'react';
import { Camera, Sparkles, ChevronUp } from 'lucide-react';
import { CATEGORIES } from '../constants';
import { View } from '../types';

export function ARTryonView({ onNavigate }: { onNavigate: (view: View) => void }) {
  const [activeCategory, setActiveCategory] = useState('口紅');
  const [activeColorIndex, setActiveColorIndex] = useState(0);

  const lipstickColors = [
    { name: '絨霧磚紅', color: '#A52A2A' },
    { name: '經典緋紅', color: '#DC143C' },
    { name: '晨露蜜桃', color: '#E9967A' },
    { name: '魅惑漿果', color: '#C71585' },
    { name: '煙粉玫瑰', color: '#DB7093' },
    { name: '暖陽肉桂', color: '#CD5C5C' },
  ];

  return (
    <div className="relative h-[calc(100vh-64px-72px)] -mx-6 -mt-16 overflow-hidden">
      {/* Camera Viewport Placeholder */}
      <div className="absolute inset-0">
        <img 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHbjYZapmJxG8vh-hXBt_BElD6friApyRzUxwnM7NTj4z8pAc4kCTXOBOkwFhHFnC4ncx0HOShVp9f9am3tqMq-0rpKgziDY2orsRImMXIX-LarDlbchNGvUbg7xOiUDT1qxjqOMa8n9x8YaYjYYc2FLYPSnr0ZI-s30owUBlyx26nHW9pLd-QixlvtsFeWkPBQoO9PEz7Hqkxu0tEboeL__LkYd_ynfCFhRrF7TlbfTnI2kY2Jf8pBEhjX4Z4fSbL3Mw5TutErZsT"
          alt="AR Virtual Makeup"
        />
        {/* Mock AR overlay effect based on color */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none transition-colors duration-1000"
          style={{ 
            background: `radial-gradient(circle at 50% 60%, ${lipstickColors[activeColorIndex].color} 0%, transparent 40%)` 
          }}
        />
      </div>

      {/* Control Buttons */}
      <div className="absolute top-20 right-6 flex flex-col gap-4">
        <button 
          onClick={() => alert('已截取您的試妝照片！')}
          className="w-12 h-12 rounded-full bg-surface/40 backdrop-blur-md flex items-center justify-center text-primary shadow-sm border border-white/20 active:scale-90 transition-transform"
        >
          <Camera size={24} />
        </button>
        <button className="w-12 h-12 rounded-full bg-surface/40 backdrop-blur-md flex items-center justify-center text-primary shadow-sm border border-white/20">
          <Sparkles size={24} />
        </button>
      </div>

      {/* Center Indicator */}
      <div className="absolute inset-y-0 left-1/2 w-[1px] bg-white/50 backdrop-blur-sm pointer-events-none">
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full border border-white/50 bg-white/20 backdrop-blur-md flex items-center justify-center">
          <ChevronUp className="text-white transform rotate-90" size={16} />
        </div>
      </div>

      {/* Selection Panel */}
      <section className="absolute bottom-0 left-0 w-full bg-surface/60 backdrop-blur-xl pt-6 pb-2 rounded-t-3xl border-t border-outline/10 shadow-2xl">
        <div className="flex px-6 gap-8 mb-6 overflow-x-auto no-scrollbar">
          {['口紅', '眼影', '腮紅', '粉底', '睫毛'].map((cat) => (
            <button 
              key={cat} 
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 font-label text-xs tracking-wider transition-all ${activeCategory === cat ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-secondary opacity-60'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="px-6 space-y-6">
          <div className="flex gap-6 overflow-x-auto no-scrollbar pb-2">
            {lipstickColors.map((item, i) => (
              <button 
                key={item.name} 
                onClick={() => setActiveColorIndex(i)}
                className="flex-shrink-0 flex flex-col items-center gap-2 group"
              >
                <div 
                  className={`w-14 h-14 rounded-full transition-all duration-300 ${activeColorIndex === i ? 'ring-2 ring-primary ring-offset-2 scale-110' : 'hover:scale-105'}`}
                  style={{ backgroundColor: item.color }}
                />
                <span className={`font-label text-[10px] transition-colors ${activeColorIndex === i ? 'text-primary' : 'text-secondary'}`}>{item.name}</span>
              </button>
            ))}
          </div>

          <div className="flex justify-between items-center bg-white/40 p-4 rounded-xl border border-white/20 mb-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-lg overflow-hidden border border-outline/10">
                <img 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4zksegRG6KgINZnBX-7R2TDGtnV1sOMWGUvbPCDgirGUGfqnBNAqjpgf9yt9DZG57QaWGnmnjfhYx_3wpYSxDFclhwjWlNLpSAlus9bpoST3Yd81G-MzLAxOn_FHjiuY0o_7x4Bh60ITsfCRIO6kjQrm71CNpoUbwLwoj3Z-JDSje-HufipB275s6hg-ypUpaKp-f85kAaVSXzH2IbIQpPY_3ioJbmM8docCmO7hMzySQeWi8cSnqmSr4N2aiHopBzRpx6KTPR-d4" 
                  alt="Product"
                />
              </div>
              <div>
                <p className="font-title text-sm text-on-surface">絲絨啞致唇膏 #{activeColorIndex + 8}</p>
                <p className="font-label text-xs text-primary">NT$ 1,280</p>
              </div>
            </div>
            <button 
              onClick={() => onNavigate(View.CART)}
              className="bg-primary text-white px-4 py-2 rounded-full font-label text-[10px] tracking-wider uppercase hover:opacity-90 active:scale-95 transition-transform"
            >
              立即購買
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
