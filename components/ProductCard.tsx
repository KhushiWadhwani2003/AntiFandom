import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShieldCheck } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`} className="group relative block bg-[#111] rounded-2xl overflow-hidden border border-white/5 hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(138,43,226,0.15)]">
      {/* Image Container */}
      <div className="aspect-[4/5] overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent opacity-80" />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
           {product.isLimited && (
             <span className="bg-gold-400 text-black text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wide">
               Limited Run
             </span>
           )}
           <span className="bg-purple-900/80 backdrop-blur-sm text-purple-200 text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wide border border-purple-500/20">
             {product.fandom}
           </span>
        </div>

        {product.editionSize && (
            <div className="absolute bottom-3 right-3 text-xs font-mono text-gold-400 bg-black/60 px-2 py-1 rounded backdrop-blur-md border border-gold-400/20">
              1 of {product.editionSize}
            </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 relative">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-display font-bold text-white text-lg leading-tight group-hover:text-purple-400 transition-colors">
            {product.name}
          </h3>
        </div>
        
        <div className="flex items-center gap-2 mb-3">
          <ShieldCheck size={14} className="text-green-400" />
          <span className="text-xs text-gray-400 uppercase tracking-wide">Certified Authentic</span>
        </div>

        <div className="flex justify-between items-center mt-4">
          <span className="text-xl font-bold text-white">
            ${product.price.toLocaleString()}
          </span>
          <button className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-purple-600 transition-colors">
             <Star size={14} className="text-gray-400 group-hover:text-white" />
          </button>
        </div>
      </div>
    </Link>
  );
};
