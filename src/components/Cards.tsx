import { Product, Category } from '../types';
import { Heart } from 'lucide-react';

export function ProductCard({ product, onClick }: { product: Product; onClick?: () => void }) {
  return (
    <div className="flex flex-col gap-3 group cursor-pointer" onClick={onClick}>
      <div className="aspect-[3/4] rounded-lg overflow-hidden relative">
        <img 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          src={product.image} 
          alt={product.name} 
        />
        <div className="absolute top-3 right-3" onClick={(e) => e.stopPropagation()}>
          <button className="bg-white/80 backdrop-blur-sm p-1.5 rounded-full text-primary hover:bg-white transition-colors">
            <Heart size={20} />
          </button>
        </div>
      </div>
      <div>
        <h4 className="font-title text-base text-on-surface">{product.name}</h4>
        {product.spec && <p className="text-secondary font-body text-sm">{product.spec}</p>}
        <p className="font-label text-xs text-primary mt-1">NT$ {product.price.toLocaleString()}</p>
      </div>
    </div>
  );
}

export function CategoryCard({ category, onClick }: { category: Category; onClick?: () => void }) {
  return (
    <div 
      className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer shadow-[0_8px_24px_rgba(74,69,67,0.05)]"
      onClick={onClick}
    >
      <img 
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        src={category.image} 
        alt={category.name} 
      />
      <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-colors"></div>
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
        <span className="text-white font-title block">{category.name}</span>
        <span className="text-white/80 text-[10px] font-label uppercase">{category.productCount} PRODUCTS</span>
      </div>
    </div>
  );
}
