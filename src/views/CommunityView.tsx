import { Play, Video, Heart, MessageSquare, Bookmark, Plus, Eye } from 'lucide-react';

import { View } from '../types';

export function CommunityView({ onNavigate }: { onNavigate: (view: View) => void }) {
  const users = [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuByufF5N3ZswpXZnLoIJ6pEfxt5ExUcbuNhH2iKC2UN1CWTZwLi1t8JShhUAeFSJg9WDPhvTpobCQg9IqMTywsy3AayDjmuMPry2oIc0Oa-wXzEMMB2ArVhwiPdQlkU6HUFL4fhYY53MqOW1RDtS7aXBfFvCrPbNCe3sK52229q3uQR2QUDX5mn0hv7k8uJwmDBHj6To4USYvsNCkrVVhyAkjY4lTFMl__ZBnkWrea29J17CNdyv8l85SNfbn4hZZsy8tEw91FSTVd7',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAj96KA0NIaZioR7O-_GfPL7k9FmgUCdsUrQHb2RPd7Y3t1X-XHFhRaVSSg9luOynCqVuql6JkxF8E85eYYWc2-x18vxjbuTOtATmwz_jJIG6cGg1jYLKURiIv1nUJlJVsHMNrGEVxEDkZrrApDzSGp3hHAYCwexTzO24qs8-51eDluL9KMBZR2T8sBQ8tDlW2zp-YllQwi8WTW0v49s8Y9jXbYCmUVNOsIpT9l2JZmax2MkZ2IAzm8UPeLDZAeTTRTioYeVR9vysWg',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDaYulSwcAIZ-Zc6eB4-9RuqLakfsbkrvPdd2NmvPtakFeDgOAtVW8dkr1dmI93Lfs56FYRKzI3WxuAtVm3fQd6japPajL46HsX0icVOzYXqJgym1iFA3Sb43FZVQwymcYhrsjfE1gCAGfmxhYFsDYXzXIW5uCdufPa0EriTnXtbjARPyXBZaxDbINltxDUiRiwUBaoHp_h4yjlpjoQCYZVRRCVOVt1yVfLumC7P2BqJ_tVx3YFBMr4wDQcReIM4GJFbwM-0CjBNMyL'
  ];

  return (
    <div className="px-6 pb-10 space-y-12">
      {/* Featured Video */}
      <section>
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden shadow-sm group cursor-pointer border border-outline/5 transition-all hover:shadow-lg">
          <img 
            alt="Featured Beauty Tutorial" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuALAbWS-wvJDNPAkqOtH06JOJGKmms7QHvWi6fRN5cFH063HAwGCZY4AgZwpRpnXTgqoHr2nHfMVFOKsYkGBAyvjsfH9LhYAbrc7u163bi0rInnactAn2p-kuLicuJyySZ0bD7BltekaJlbcetEX5g1KB3CWTw_wSjQ3Bsknh8_quJPuB96CrMbkfGNvJEXMNd6oi1RJ2OJ7tYULHuiS4ybjpXW28o075GJU8MV_r8RiHsrRS759x47oD8E25ReJC-XddRLlkOAZu9F" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8">
            <span className="font-label text-[10px] text-surface-container-lowest mb-2 uppercase tracking-[0.2em]">大師級教學課程</span>
            <h1 className="font-display text-2xl text-white mb-4 leading-tight">法式優雅：晨間 5 分鐘速成妝容</h1>
            <button 
              onClick={() => onNavigate(View.VIDEO_DETAIL)}
              className="bg-primary px-6 py-2.5 rounded-full text-white font-label text-xs flex items-center gap-2 hover:opacity-90 transition-opacity w-fit shadow-md"
            >
              <Play size={18} fill="currentColor" />
              立即觀看
            </button>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
        {['全部動態', '底妝技巧', '眼影配色', '唇彩試色', '換季保養'].map((label, i) => (
          <button 
            key={label}
            className={`px-6 py-2 rounded-full font-label text-xs whitespace-nowrap transition-all active:scale-95 ${i === 0 ? 'bg-primary text-white shadow-sm' : 'bg-secondary-container/50 text-secondary hover:bg-secondary-container'}`}
          >
            {label}
          </button>
        ))}
      </section>

      {/* Main Feed */}
      <div className="grid grid-cols-1 gap-10">
        {/* Tutorial Card */}
        <article className="group cursor-pointer">
          <div className="relative rounded-xl overflow-hidden aspect-[3/4] mb-4 bg-surface-container shadow-sm transition-all hover:shadow-xl border border-outline/5">
            <img 
              alt="Makeup Tutorial" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3YiJq19s3kwnLpWGyqbNKUlIYrxh1YO_FcAq-y5v2Wy2sKCXFwRhjZ0MnjfnzCbq1ZpBdLQXoOC4o91qc5YLGPNU_3fAUSUjbtlKoMx1o8ORKERyhhcxHpLSZ2GYpxbCqeUgeT9xHBxJ--LbSq3kjK5Q_wX68j-FRKI1a1IfEo9-GcoxqEr6Fg9GuXkIcFYIDoERn6EjgZiqOOhFHz572aCOZg9mpW6e25X1FBmAgOPfO0fp00ehMZyrJBcRQXZiDMZ4UJSGVs_5I" 
            />
            <div className="absolute top-4 right-4 bg-black/30 backdrop-blur-md p-2.5 rounded-full border border-white/20">
              <Video size={20} className="text-white" />
            </div>
          </div>
          <h3 className="font-title text-xl text-on-surface mb-2 group-hover:text-primary transition-colors">秋冬復古紅唇畫法教學</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary-container overflow-hidden border border-outline/10 p-0.5">
                <img className="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1eIHfR3wFywYe5sUQP3uSKftt2-Nxdb4rPaY0spKH4tQuqyVvqCruAssx29nuQAgxXuqin1fX0IJCkpPff9IuVkqqxohCKZ2K7yH0N0LaeeFLaBvVTXEv3ev8fgWoluMUxOb1hJHLwrlfbo9bM_xjlPDwoEYFPXFrSz-_GGS39ggyaZZkxug08dPZnenhs3JKO0AAchefWib65fidXaH_zMWwQ_kmw32PSo7wEjhnirhkR2utimDLHRfBHpE3UW2zcWWTUBdEO-cG" alt="Sophia" />
              </div>
              <span className="font-body text-sm text-secondary font-medium">Sophia 首席彩妝師</span>
            </div>
            <span className="font-body text-xs text-outline flex items-center gap-1.5 opacity-80">
              <Eye size={14} /> 12.5k
            </span>
          </div>
        </article>

        {/* Discussion Banner */}
        <article className="bg-surface-container-low rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8 border border-primary-container/10 shadow-sm">
          <div className="flex-1 text-center md:text-left">
            <span className="font-label text-[10px] text-primary mb-2 block uppercase tracking-[0.2em]">本週話題</span>
            <h2 className="font-display text-3xl mb-4 text-on-surface leading-tight">#我的命定口紅顏色</h2>
            <p className="font-body text-sm text-secondary mb-6 leading-relaxed">分享妳化妝包裡那支不可或缺的口紅，參與討論即可獲得 50 點 AURA 購物金！</p>
            <button className="bg-primary text-on-primary px-8 py-3 rounded-full font-label text-xs uppercase tracking-wider shadow hover:shadow-lg transition-all active:scale-95 mx-auto md:mx-0">
              立即參與討論
            </button>
          </div>
          <div className="flex -space-x-4">
            {users.map((url, i) => (
              <div key={i} className="w-14 h-14 rounded-full border-4 border-surface-container-low overflow-hidden bg-surface-container-high shadow-md">
                <img alt={`User ${i}`} className="w-full h-full object-cover" src={url} />
              </div>
            ))}
            <div className="w-14 h-14 rounded-full border-4 border-surface-container-low flex items-center justify-center bg-primary-container text-on-primary-container font-black text-xs shadow-md">
              +8k
            </div>
          </div>
        </article>
      </div>

      {/* Floating Action Button */}
      <button className="fixed right-6 bottom-24 w-14 h-14 bg-primary text-on-primary rounded-full shadow-[0_12px_24px_rgba(123,84,85,0.3)] flex items-center justify-center hover:scale-110 active:scale-95 transition-transform z-40 border border-white/20">
        <Plus size={32} />
      </button>
    </div>
  );
}
