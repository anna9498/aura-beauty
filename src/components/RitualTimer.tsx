import { useState, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';

export function RitualTimer({ durationSeconds = 180 }: { durationSeconds?: number }) {
  const [timeLeft, setTimeLeft] = useState(durationSeconds);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const percentage = (timeLeft / durationSeconds) * 100;
  const radius = 88;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="bg-surface-container rounded-3xl p-10 flex flex-col items-center border border-outline/5 shadow-inner">
      <p className="font-label text-[10px] text-primary mb-8 tracking-[0.3em] uppercase font-bold opacity-80">DAILY SKINCARE RITUAL</p>
      
      <div className="relative w-56 h-56 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            className="text-outline/5"
            cx="112"
            cy="112"
            fill="transparent"
            r={radius}
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            className="text-primary transition-all duration-1000 ease-linear"
            cx="112"
            cy="112"
            fill="transparent"
            r={radius}
            stroke="currentColor"
            strokeDasharray={circumference}
            style={{ strokeDashoffset }}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="font-display text-5xl text-on-surface mb-1">{formatTime(timeLeft)}</span>
          <span className="font-label text-[10px] text-primary/60 tracking-widest uppercase">精華吸收中</span>
        </div>
      </div>

      <p className="font-body text-sm text-secondary mt-10 text-center max-w-[240px] leading-relaxed opacity-80 italic">
        " 深呼吸，讓精華成分在您的肌膚上輕柔運作。這是屬於您的療癒時刻。"
      </p>

      <button 
        onClick={() => setIsActive(!isActive)}
        className="mt-8 bg-white text-primary px-8 py-3 rounded-full font-label text-[10px] uppercase tracking-widest hover:shadow-md transition-all active:scale-95 flex items-center gap-2 border border-outline/10 shadow-sm font-bold"
      >
        {isActive ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
        {isActive ? '暫停儀式' : '開始儀式'}
      </button>
    </div>
  );
}
