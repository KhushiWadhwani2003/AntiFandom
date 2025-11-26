import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CATEGORIES, PRODUCTS } from '../constants';
import { ProductCard } from '../components/ProductCard';
import { ArrowLeft, Filter } from 'lucide-react';

export const CategoryView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const category = CATEGORIES.find(c => c.id === id);
  const [activeSub, setActiveSub] = useState<string>('all');

  if (!category) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-2xl font-bold mb-4">Realm Not Found</h2>
        <Link to="/" className="text-purple-400 hover:text-white flex items-center gap-2">
           <ArrowLeft size={16} /> Return to Base
        </Link>
      </div>
    );
  }

  // Filter products
  const categoryProducts = PRODUCTS.filter(p => p.categoryId === category.id);
  const displayedProducts = activeSub === 'all' 
    ? categoryProducts 
    : categoryProducts.filter(p => p.subcategoryId === activeSub);

  return (
    <div className="min-h-screen pb-20">
      {/* Category Hero */}
      <div className="relative h-64 md:h-80 w-full overflow-hidden">
        <img 
            src={category.image} 
            alt={category.name} 
            className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 max-w-7xl mx-auto">
            <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-4 text-sm font-bold uppercase tracking-wider transition-colors">
                <ArrowLeft size={14} /> Back
            </Link>
            <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-2">{category.name}</h1>
            <p className="text-gray-300 max-w-xl text-lg">{category.description}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Subcategory Filter Pills */}
        <div className="flex flex-wrap items-center gap-3 mb-10">
            <div className="flex items-center gap-2 text-purple-400 mr-2">
                <Filter size={18} />
                <span className="text-xs font-bold uppercase tracking-widest">Filter:</span>
            </div>
            <button 
                onClick={() => setActiveSub('all')}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${activeSub === 'all' ? 'bg-purple-600 text-white shadow-[0_0_15px_#8A2BE2]' : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'}`}
            >
                All Artifacts
            </button>
            {category.subcategories.map(sub => (
                <button 
                    key={sub.id}
                    onClick={() => setActiveSub(sub.id)}
                    className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${activeSub === sub.id ? 'bg-purple-600 text-white shadow-[0_0_15px_#8A2BE2]' : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'}`}
                >
                    {sub.name}
                </button>
            ))}
        </div>

        {/* Product Grid */}
        {displayedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {displayedProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        ) : (
            <div className="flex flex-col items-center justify-center py-20 border border-dashed border-white/10 rounded-xl bg-white/5">
                <p className="text-xl font-bold text-gray-500 mb-2">Sector Empty</p>
                <p className="text-sm text-gray-600">No artifacts found in this sub-sector yet. Check back soon.</p>
            </div>
        )}
      </div>
    </div>
  );
};