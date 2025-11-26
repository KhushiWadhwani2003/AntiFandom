import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Sparkles } from 'lucide-react';
import { PRODUCTS, MOCK_DROPS, CATEGORIES } from '../constants';
import { ProductCard } from '../components/ProductCard';
import { DropCountdown } from '../components/DropCountdown';

export const Home: React.FC = () => {
  const featuredDrop = MOCK_DROPS[0];

  return (
    <div className="pb-20">
      {/* Hero / Featured Drop */}
      <section className="relative h-[85vh] w-full overflow-hidden flex items-end md:items-center">
        <div className="absolute inset-0 z-0">
            <img 
                src={featuredDrop.image} 
                alt="Hero Background" 
                className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 pb-12 md:pb-0 pt-20">
            <div className="max-w-2xl">
                <div className="flex items-center gap-2 mb-4">
                    <span className="bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-[0_0_15px_#8A2BE2]">
                        Upcoming Drop
                    </span>
                    <span className="text-purple-300 text-sm tracking-wide border-l border-white/20 pl-3">
                        {featuredDrop.title}
                    </span>
                </div>
                
                <h1 className="font-display font-extrabold text-5xl md:text-7xl leading-tight mb-6 text-transparent bg-clip-text bg-gradient-to-br from-white via-purple-100 to-purple-400">
                    {featuredDrop.productName}
                </h1>

                <div className="mb-8">
                    <DropCountdown targetDate={featuredDrop.releaseDate} />
                </div>

                <div className="flex gap-4">
                    <button className="bg-white text-black font-bold px-8 py-4 rounded-xl hover:bg-purple-100 transition-colors flex items-center gap-2">
                        Set Reminder <Sparkles size={18} className="text-purple-600" />
                    </button>
                    <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold px-8 py-4 rounded-xl hover:bg-white/20 transition-colors">
                        View Details
                    </button>
                </div>
            </div>
        </div>
      </section>

      {/* Trending / Featured Products */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
                <Flame className="text-orange-500" />
                <h2 className="text-2xl font-display font-bold">Trending Artifacts</h2>
            </div>
            <Link to="/category/hollywood" className="text-sm text-purple-400 hover:text-white flex items-center gap-1">
                View All <ArrowRight size={14} />
            </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.slice(0, 4).map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
      </section>

      {/* Categories Grid */}
      <section className="bg-gradient-to-b from-[#0a0a0c] to-[#050505] py-16 border-y border-white/5">
         <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl font-display font-bold mb-8">Browse by Realm</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {CATEGORIES.map((category) => (
                    <Link to={`/category/${category.id}`} key={category.id} className="group relative h-48 rounded-xl overflow-hidden cursor-pointer border border-white/5 hover:border-purple-500 transition-all">
                        <img 
                            src={category.image} 
                            alt={category.name} 
                            className="w-full h-full object-cover opacity-50 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent group-hover:bg-black/20 transition-all" />
                        <div className="absolute bottom-4 left-4 right-4">
                            <h3 className="font-display font-bold text-sm md:text-base text-white group-hover:text-purple-300 transition-colors leading-tight">
                                {category.name}
                            </h3>
                            <div className="h-0.5 w-0 bg-purple-500 mt-2 transition-all duration-300 group-hover:w-full" />
                        </div>
                    </Link>
                ))}
            </div>
         </div>
      </section>
    </div>
  );
};