import { ArrowForward, Google, Apple } from '../components/Icons';

export function LandingView({ onLogin }: { onLogin: () => void }) {
  return (
    <div className="relative min-h-[100dvh] -mt-16 flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBo4ROOnzBYnTVL3XpJem_jdDvTG54mhL19RgV-muYHq7FnIssHU6C-phdP_GOtdMwVZWYlUNW1yt6DVAlc8hiT5RDlnTpFGMWCAwnJpCq6idCWhn2Hmqw7AK6aNYuDip6BRzhxIdjAkOG_SK4D_S_B_ZlcCDah6eyY_sO2krtnckjv3yfBL7HRtZuFS4GmpzF86PMDriteQ1_kxx8SkdBzA0pmLVnXo5Fs8JlXu3Xl89t0vi3ZK6tWZ33wh-I8KHOfxbF2ERIusji1" 
          alt="Luxury Beauty Background" 
          className="w-full h-full object-cover opacity-30 grayscale-[20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background/90"></div>
      </div>

      <div className="relative z-10 w-full max-w-[420px] flex flex-col items-center">
        {/* Brand Identity */}
        <header className="mb-10 text-center">
          <h1 className="font-display text-4xl text-primary tracking-[0.2em] mb-2 font-bold">AURA BEAUTY</h1>
          <p className="font-label text-xs text-secondary tracking-[0.2em] uppercase opacity-80">The Art of Mindful Rituals</p>
        </header>

        {/* Welcome Message */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl text-on-surface mb-3 leading-tight">啟程，遇見更純粹的自己</h2>
          <p className="font-body text-secondary text-base leading-relaxed px-4 opacity-90">探索專屬於您的肌膚美學，讓每日的保養成為一場儀式感十足的感官饗宴。</p>
        </div>

        {/* Login Container */}
        <div className="w-full bg-white/40 backdrop-blur-3xl rounded-3xl p-8 shadow-2xl border border-white/20">
          <div className="space-y-8">
            <div className="text-left">
              <label className="font-label text-xs text-primary mb-3 block tracking-widest uppercase font-bold">手機號碼登入</label>
              <div className="flex items-center border-b border-outline/30 focus-within:border-primary transition-all duration-300 py-3">
                <span className="font-body text-on-surface-variant pr-4 border-r border-outline/10 mr-4 font-semibold">+886</span>
                <input 
                  className="bg-transparent border-none focus:ring-0 w-full font-body text-on-surface text-lg placeholder:text-outline/40" 
                  placeholder="輸入手機號碼" 
                  type="tel"
                />
              </div>
            </div>
            
            <button 
              onClick={onLogin}
              className="w-full bg-primary text-on-primary font-label text-xs uppercase tracking-[0.2em] py-5 rounded-2xl shadow-lg active:scale-[0.98] transition-all hover:bg-primary/90 flex items-center justify-center gap-3 font-bold"
            >
              發送驗證碼
              <ArrowForward size={18} />
            </button>
          </div>

          {/* Social Divider */}
          <div className="flex items-center my-8">
            <div className="flex-grow h-[1px] bg-outline/10"></div>
            <span className="px-6 font-label text-[10px] text-outline tracking-widest uppercase opacity-60 font-bold">或</span>
            <div className="flex-grow h-[1px] bg-outline/10"></div>
          </div>

          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 py-4 border border-outline/10 rounded-2xl font-body text-sm text-secondary hover:bg-white/40 transition-all active:scale-95 shadow-sm">
              <Google size={18} />
              <span className="font-medium">Google</span>
            </button>
            <button className="flex items-center justify-center gap-3 py-4 border border-outline/10 rounded-2xl font-body text-sm text-secondary hover:bg-white/40 transition-all active:scale-95 shadow-sm">
              <Apple size={18} />
              <span className="font-medium">Apple</span>
            </button>
          </div>
        </div>

        {/* Footer Links */}
        <footer className="mt-12 space-y-4 text-center">
          <p className="font-body text-sm text-secondary opacity-80">
            尚未加入？ <a className="text-primary font-bold underline underline-offset-8 decoration-primary/30 hover:decoration-primary transition-all" href="#">立即註冊</a>
          </p>
          <div className="flex justify-center gap-8 pt-4">
            <a className="font-label text-[9px] text-outline uppercase tracking-widest hover:text-primary transition-colors font-bold" href="#">服務條款</a>
            <a className="font-label text-[9px] text-outline uppercase tracking-widest hover:text-primary transition-colors font-bold" href="#">隱私政策</a>
          </div>
        </footer>
      </div>

      {/* Decorative Blur Elements */}
      <div className="absolute -top-32 -left-32 w-80 h-80 bg-primary-container/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-tertiary-container/10 rounded-full blur-[120px] pointer-events-none"></div>
    </div>
  );
}
