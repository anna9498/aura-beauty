import { useState } from 'react';
import { ChevronLeft, MapPin, CreditCard, CheckCircle2 } from 'lucide-react';
import { View } from '../types';

interface CheckoutViewProps {
  onNavigate: (view: View) => void;
  total: number;
}

export function CheckoutView({ onNavigate, total }: CheckoutViewProps) {
  const [step, setStep] = useState(1);

  if (step === 3) {
    return (
      <div className="bg-surface min-h-screen flex flex-col items-center justify-center px-10 text-center py-20">
        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-8 animate-bounce">
          <CheckCircle2 size={48} strokeWidth={1.5} />
        </div>
        <h1 className="font-display text-3xl text-on-surface mb-4">訂單已完成！</h1>
        <p className="font-body text-sm text-secondary mb-12 max-w-xs leading-relaxed">
          感謝您的訂購。系統已發送訂單確認信至您的信箱，我們將盡快為您安排出貨。
        </p>
        <div className="w-full space-y-4">
          <button 
            onClick={() => onNavigate(View.HOME)}
            className="w-full bg-primary text-on-primary py-4 rounded-xl font-label text-xs uppercase tracking-widest font-bold shadow-lg"
          >
            返回首頁
          </button>
          <button 
            onClick={() => alert('進入訂單查詢')}
            className="w-full bg-transparent text-primary py-4 rounded-xl font-label text-xs uppercase tracking-widest font-bold"
          >
            查詢訂單詳情
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface min-h-screen pb-32">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-surface/80 backdrop-blur-md px-6 py-4 flex items-center border-b border-outline/5">
        <button onClick={() => setStep(step > 1 ? step - 1 : 1)} className={`${step === 1 ? 'hidden' : ''} p-2 -ml-2 text-primary`}>
          <ChevronLeft size={24} />
        </button>
        <button onClick={() => onNavigate(View.CART)} className={`${step !== 1 ? 'hidden' : ''} p-2 -ml-2 text-primary`}>
          <ChevronLeft size={24} />
        </button>
        <h1 className="font-display text-xl font-semibold ml-4">結帳</h1>
      </div>

      {/* Progress */}
      <div className="px-10 py-8">
        <div className="flex justify-between relative">
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-outline/10 -z-10 -translate-y-1/2"></div>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500 ${step >= 1 ? 'bg-primary text-white' : 'bg-surface-container text-secondary'}`}>1</div>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500 ${step >= 2 ? 'bg-primary text-white' : 'bg-surface-container text-secondary'}`}>2</div>
        </div>
        <div className="flex justify-between mt-2 px-2">
          <span className="text-[10px] font-label uppercase tracking-widest text-secondary opacity-60">配送資訊</span>
          <span className="text-[10px] font-label uppercase tracking-widest text-secondary opacity-60">支付方式</span>
        </div>
      </div>

      <div className="px-6 space-y-8">
        {step === 1 && (
          <section className="space-y-6">
            <div className="flex items-center gap-4 mb-2">
              <MapPin size={24} className="text-primary" />
              <h2 className="font-display text-xl font-medium">配送地址</h2>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-label uppercase tracking-widest text-secondary ml-1">收件人姓名</label>
                <input type="text" className="w-full bg-surface-container h-14 rounded-xl px-5 font-body text-sm border border-outline/5 focus:border-primary/40 outline-none transition-all" defaultValue="Anna Wang" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-label uppercase tracking-widest text-secondary ml-1">電話號碼</label>
                <input type="tel" className="w-full bg-surface-container h-14 rounded-xl px-5 font-body text-sm border border-outline/5 focus:border-primary/40 outline-none transition-all" defaultValue="0912-345-678" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-label uppercase tracking-widest text-secondary ml-1">詳細地址</label>
                <textarea className="w-full bg-surface-container py-4 px-5 rounded-xl font-body text-sm border border-outline/5 focus:border-primary/40 outline-none transition-all h-24" defaultValue="110 台北市信義區信義路五段 7 號 88 樓" />
              </div>
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="space-y-6">
            <div className="flex items-center gap-4 mb-2">
              <CreditCard size={24} className="text-primary" />
              <h2 className="font-display text-xl font-medium">支付方式</h2>
            </div>
            <div className="space-y-4">
              <div className="p-5 bg-primary/5 border border-primary/20 rounded-2xl flex justify-between items-center cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-6 bg-secondary text-white rounded flex items-center justify-center text-[10px] font-bold">VISA</div>
                  <span className="font-body text-sm font-medium">**** 4242</span>
                </div>
                <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                </div>
              </div>
              <div className="p-5 bg-white border border-outline/10 rounded-2xl flex justify-between items-center cursor-pointer opacity-50 grayscale">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-6 bg-on-secondary-container text-white rounded flex items-center justify-center text-[10px] font-bold">Apple</div>
                  <span className="font-body text-sm font-medium">Apple Pay</span>
                </div>
                <div className="w-5 h-5 rounded-full border-2 border-outline/20" />
              </div>
              <button 
                onClick={() => alert('目前僅支援 VISA')}
                className="w-full py-4 border-2 border-dashed border-outline/10 rounded-2xl text-secondary font-label text-[10px] uppercase tracking-widest hover:bg-surface-container-low transition-all"
              >
                + 新增支付方式
              </button>
            </div>
          </section>
        )}
      </div>

      {/* Summary Recap */}
      <div className="mt-12 px-6">
        <div className="bg-surface-container-low p-6 rounded-3xl border border-outline/5">
          <div className="flex justify-between items-center mb-2">
            <span className="font-body text-xs text-secondary">訂單金額</span>
            <span className="font-display text-base font-bold text-primary">NT$ {total.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-0 left-0 w-full p-6 bg-white/80 backdrop-blur-xl border-t border-outline/5 z-30">
        <button 
          onClick={() => setStep(step + 1)}
          className="w-full bg-primary text-on-primary h-14 rounded-2xl font-label text-sm uppercase tracking-[0.2em] shadow-lg hover:shadow-xl active:scale-[0.98] transition-all font-bold"
        >
          {step === 1 ? '確認配送資訊' : `確認支付 NT$ ${total.toLocaleString()}`}
        </button>
      </div>
    </div>
  );
}
