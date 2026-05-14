import { ChevronLeft, Package, Truck, CheckCircle2, Clock } from 'lucide-react';
import { View } from '../types';

export function OrdersView({ onNavigate }: { onNavigate: (view: View) => void }) {
  const orders = [
    {
      id: 'AURA-88291',
      date: '2024-05-10',
      status: 'shipping',
      items: [
        { name: '絲絨啞致唇膏 #08', qty: 1, price: 1280, img: 'https://images.unsplash.com/photo-1586776917999-043f25151781?w=100' },
        { name: '晨曦煥采精華液', qty: 1, price: 3200, img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=100' }
      ],
      total: 4480
    },
    {
      id: 'AURA-87102',
      date: '2024-04-25',
      status: 'delivered',
      items: [
        { name: '法式保濕化妝水', qty: 2, price: 1800, img: 'https://images.unsplash.com/photo-1556228515-7734e6a8ea20?w=100' }
      ],
      total: 3600
    }
  ];

  const getStatusDisplay = (status: string) => {
    switch (status) {
      case 'shipping':
        return { label: '運送中', icon: Truck, color: 'text-amber-500', bg: 'bg-amber-50' };
      case 'delivered':
        return { label: '已送達', icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-50' };
      default:
        return { label: '處理中', icon: Clock, color: 'text-blue-500', bg: 'bg-blue-50' };
    }
  };

  return (
    <div className="bg-surface min-h-screen pb-10">
      <div className="px-6 py-6 flex items-center border-b border-outline/5 sticky top-0 bg-white/80 backdrop-blur-md z-20">
        <button onClick={() => onNavigate(View.PROFILE)} className="p-2 -ml-2 text-primary">
          <ChevronLeft size={24} />
        </button>
        <h1 className="font-display text-xl font-semibold ml-4">我的訂單</h1>
      </div>

      <div className="px-6 py-8 space-y-6">
        {orders.map((order) => {
          const status = getStatusDisplay(order.status);
          const StatusIcon = status.icon;

          return (
            <div key={order.id} className="bg-white rounded-3xl border border-outline/5 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-outline/5 flex justify-between items-center bg-surface-container-low">
                <div>
                  <p className="font-label text-[10px] text-secondary opacity-60 uppercase tracking-widest">訂單編號</p>
                  <p className="font-display text-sm font-bold">{order.id}</p>
                </div>
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${status.bg} ${status.color}`}>
                  <StatusIcon size={14} />
                  <span className="font-label text-[10px] uppercase font-bold">{status.label}</span>
                </div>
              </div>

              <div className="p-5 space-y-4">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-title text-sm font-medium line-clamp-1">{item.name}</h4>
                      <p className="font-label text-[10px] text-secondary opacity-60">數量: {item.qty} • NT$ {item.price.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-5 py-4 bg-surface-container-lowest flex justify-between items-center">
                <p className="font-body text-xs text-secondary">{order.date}</p>
                <div className="text-right">
                  <p className="text-[10px] font-label text-secondary uppercase opacity-60">總額</p>
                  <p className="font-display text-base font-bold text-primary">NT$ {order.total.toLocaleString()}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
