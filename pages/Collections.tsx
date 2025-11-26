import React, { useState } from 'react';
import { CURRENT_USER, PRODUCTS } from '../constants';
import { Grid, Layers, Share2, Plus } from 'lucide-react';
import { CollectionViewMode } from '../types';

export const Collections: React.FC = () => {
  const [viewMode, setViewMode] = useState<CollectionViewMode>(CollectionViewMode.SHELF);

  // Mocking some owned items
  const ownedItems = [PRODUCTS[0], PRODUCTS[2]];

  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Profile Header */}
      <div className="relative h-64 bg-gradient-to-b from-purple-900/30 to-[#050505]">
        <div className="max-w-7xl mx-auto px-4 h-full flex flex-col justify-end pb-8">
            <div className="flex items-end gap-6">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 border-4 border-[#050505] shadow-xl flex items-center justify-center text-4xl font-bold">
                    {CURRENT_USER.name.charAt(0)}
                </div>
                <div className="mb-2">
                    <h1 className="text-3xl font-display font-bold text-white">{CURRENT_USER.name}</h1>
                    <div className="flex items-center gap-3 mt-1">
                        <span className="bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded text-xs border border-purple-500/30 font-bold uppercase">
                            {CURRENT_USER.rank}
                        </span>
                        <span className="text-gray-500 text-sm">{CURRENT_USER.points} XP</span>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Shelves Control */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-white">My Shelves</h2>
            <div className="flex bg-white/5 rounded-lg p-1">
                <button 
                    onClick={() => setViewMode(CollectionViewMode.SHELF)}
                    className={`p-2 rounded-md transition-colors ${viewMode === CollectionViewMode.SHELF ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'}`}
                >
                    <Layers size={18} />
                </button>
                <button 
                    onClick={() => setViewMode(CollectionViewMode.GRID)}
                    className={`p-2 rounded-md transition-colors ${viewMode === CollectionViewMode.GRID ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'}`}
                >
                    <Grid size={18} />
                </button>
            </div>
        </div>

        {/* Shelf View Implementation */}
        <div className="space-y-12">
            <div className="relative">
                <div className="flex justify-between items-baseline mb-2 px-2">
                    <h3 className="text-purple-300 font-display font-bold uppercase tracking-widest text-sm">Weapons Locker</h3>
                    <button className="text-xs text-gray-500 hover:text-white flex items-center gap-1"><Share2 size={12}/> Share Shelf</button>
                </div>
                
                {/* The "Shelf" Background Visual */}
                <div className="relative bg-[#1a1a1e] rounded-t-lg border-x border-t border-white/5 min-h-[300px] flex items-end px-8 pb-8 gap-8 overflow-x-auto">
                     {/* Shelf Texture */}
                     <div className="absolute top-0 left-0 right-0 h-full w-full opacity-30 pointer-events-none" 
                          style={{backgroundImage: 'radial-gradient(circle at 50% 0%, #4a1d96 0%, transparent 60%)'}} />
                     
                     {ownedItems.map(item => (
                         <div key={item.id} className="relative group shrink-0 w-48 z-10">
                            <img 
                                src={item.image} 
                                alt={item.name} 
                                className="w-full h-auto drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] group-hover:-translate-y-4 transition-transform duration-500"
                            />
                            <div className="absolute -bottom-8 left-0 right-0 text-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="text-xs font-bold text-white bg-black/80 px-2 py-1 rounded">{item.name}</span>
                            </div>
                         </div>
                     ))}

                     {/* Add Slot */}
                     <div className="shrink-0 w-32 h-32 border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center text-gray-600 hover:border-purple-500/50 hover:text-purple-400 cursor-pointer transition-colors">
                        <Plus size={24} />
                        <span className="text-xs mt-2 font-bold">Add Item</span>
                     </div>
                </div>
                {/* Shelf Front Edge */}
                <div className="h-4 bg-[#2a2a30] rounded-b-lg shadow-[0_10px_30px_rgba(0,0,0,0.5)] border-t border-white/10 relative z-20"></div>
            </div>

            {/* Empty State / Second Shelf */}
            <div className="relative opacity-60">
                <div className="flex justify-between items-baseline mb-2 px-2">
                    <h3 className="text-gray-500 font-display font-bold uppercase tracking-widest text-sm">Rare Artifacts</h3>
                </div>
                <div className="bg-[#1a1a1e] rounded-t-lg border-x border-t border-white/5 min-h-[220px] flex items-center justify-center">
                     <p className="text-gray-600 text-sm">This shelf is gathering dust...</p>
                </div>
                 <div className="h-4 bg-[#2a2a30] rounded-b-lg border-t border-white/10"></div>
            </div>
        </div>
      </div>
    </div>
  );
};
