import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingBag, Shield, Box, Share2, Sparkles, Loader2 } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { useCart } from '../App';
import { generateProductLore } from '../services/geminiService';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [activeImg, setActiveImg] = useState(0);
  const [lore, setLore] = useState<string | null>(null);
  const [isLoadingLore, setIsLoadingLore] = useState(false);

  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    return <div className="min-h-screen flex items-center justify-center">Product not found</div>;
  }

  const handleAddToCart = () => {
    addToCart(product);
    // Simple feedback
    const btn = document.getElementById('add-btn');
    if (btn) {
        btn.innerText = "Added to Cart";
        setTimeout(() => btn.innerText = "Add to Cart", 2000);
    }
  };

  const handleGenerateLore = async () => {
    setIsLoadingLore(true);
    const generatedLore = await generateProductLore(product.name, product.fandom);
    setLore(generatedLore);
    setIsLoadingLore(false);
  };

  return (
    <div className="pt-8 pb-24 max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Gallery Section */}
        <div className="space-y-4">
            <div className="aspect-square bg-[#111] rounded-2xl overflow-hidden border border-white/10 relative group">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="bg-black/50 backdrop-blur text-white p-2 rounded-lg hover:bg-purple-600 transition-colors">
                        <Share2 size={20} />
                    </button>
                    <button className="bg-black/50 backdrop-blur text-white p-2 rounded-lg hover:bg-purple-600 transition-colors">
                        <Box size={20} />
                    </button>
                </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
                {[0, 1, 2, 3].map(i => (
                    <div key={i} className={`aspect-square rounded-lg overflow-hidden cursor-pointer border-2 ${activeImg === i ? 'border-purple-500' : 'border-transparent'}`} onClick={() => setActiveImg(i)}>
                        <img src={product.image} alt="Thumbnail" className="w-full h-full object-cover opacity-70 hover:opacity-100" />
                    </div>
                ))}
            </div>
        </div>

        {/* Info Section */}
        <div className="space-y-8">
            <div>
                <div className="flex items-center gap-3 mb-4">
                    <span className="text-purple-400 font-bold uppercase tracking-wider text-sm">{product.fandom}</span>
                    {product.isLimited && (
                        <span className="bg-gold-400/20 text-gold-400 text-xs font-bold px-2 py-1 rounded border border-gold-400/20">
                            Limited Edition
                        </span>
                    )}
                </div>
                <h1 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-4 leading-tight">
                    {product.name}
                </h1>
                <p className="text-2xl text-white font-light">
                    ${product.price.toLocaleString()}
                </p>
            </div>

            <div className="bg-purple-900/10 border border-purple-500/20 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold flex items-center gap-2 text-purple-200">
                        <Sparkles size={16} /> Artifact Lore
                    </h3>
                    {!lore && !isLoadingLore && (
                        <button 
                            onClick={handleGenerateLore}
                            className="text-xs bg-purple-600 px-3 py-1 rounded-full text-white hover:bg-purple-500 transition-colors"
                        >
                            Reveal History (AI)
                        </button>
                    )}
                </div>
                
                {isLoadingLore ? (
                    <div className="flex items-center gap-2 text-purple-300 text-sm animate-pulse">
                        <Loader2 size={16} className="animate-spin" /> Decrypting archives...
                    </div>
                ) : lore ? (
                    <p className="text-purple-100/80 text-sm italic leading-relaxed border-l-2 border-purple-500 pl-4">
                        "{lore}"
                    </p>
                ) : (
                    <p className="text-gray-400 text-sm leading-relaxed">
                        {product.description}
                    </p>
                )}
            </div>

            <div className="space-y-4">
                <h4 className="font-bold text-gray-300 text-sm uppercase">Specifications</h4>
                <ul className="grid grid-cols-2 gap-y-2">
                    {product.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-gray-400">
                            <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                            {feature}
                        </li>
                    ))}
                    <li className="flex items-center gap-2 text-sm text-gray-400">
                        <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                        Official License
                    </li>
                </ul>
            </div>

            <div className="flex flex-col gap-4 pt-6 border-t border-white/10">
                <button 
                    id="add-btn"
                    onClick={handleAddToCart}
                    className="w-full bg-white text-black font-bold text-lg py-4 rounded-xl hover:bg-purple-100 transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(138,43,226,0.4)]"
                >
                    <ShoppingBag size={20} /> Add to Collection
                </button>
                <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                    <Shield size={12} />
                    Secure Transaction • Authenticity Guarantee • Insured Shipping
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
