import React, { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, User, Home, Search, Box, Grid } from 'lucide-react';
import { useCart } from '../App';

interface LayoutProps {
  children: ReactNode;
}

const NavItem = ({ to, icon: Icon, label, active }: { to: string, icon: any, label: string, active: boolean }) => (
  <Link to={to} className={`flex flex-col items-center gap-1 p-2 transition-colors ${active ? 'text-purple-400' : 'text-gray-400 hover:text-white'}`}>
    <Icon size={20} />
    <span className="text-[10px] font-medium uppercase tracking-wider">{label}</span>
    {active && <span className="absolute bottom-0 w-8 h-1 bg-purple-500 rounded-t-full shadow-[0_0_10px_#8A2BE2]" />}
  </Link>
);

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const { cart } = useCart();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-purple-500 selection:text-white flex flex-col">
      {/* Mobile-first Header/Navbar */}
      <nav className="sticky top-0 z-50 bg-[#0f0f12]/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-purple-900 rounded-lg flex items-center justify-center border border-purple-400/30">
              <span className="text-lg font-display font-bold text-white">A</span>
            </div>
            <span className="font-display font-bold text-xl tracking-tight">ARTI<span className="text-purple-500">FANDOM</span></span>
          </Link>

          <div className="flex items-center gap-4 md:hidden">
             <Link to="/cart" className="relative p-2 text-gray-300">
               <ShoppingBag size={24} />
               {cartCount > 0 && (
                 <span className="absolute top-0 right-0 w-4 h-4 bg-purple-600 rounded-full text-[10px] flex items-center justify-center font-bold">
                   {cartCount}
                 </span>
               )}
             </Link>
          </div>

          <div className="hidden md:flex items-center gap-8">
             <Link to="/" className={`text-sm font-medium hover:text-purple-400 transition-colors ${location.pathname === '/' ? 'text-purple-400' : 'text-gray-300'}`}>HOME</Link>
             <Link to="/search" className={`text-sm font-medium hover:text-purple-400 transition-colors ${location.pathname === '/search' ? 'text-purple-400' : 'text-gray-300'}`}>CATEGORIES</Link>
             <Link to="/collections" className={`text-sm font-medium hover:text-purple-400 transition-colors ${location.pathname === '/collections' ? 'text-purple-400' : 'text-gray-300'}`}>MY SHELF</Link>
             <Link to="/cart" className="flex items-center gap-2 bg-purple-900/50 px-4 py-2 rounded-full border border-purple-500/30 hover:bg-purple-800/50 transition-all group">
                <ShoppingBag size={18} className="text-purple-300 group-hover:text-white" />
                <span className="text-sm font-bold">{cartCount}</span>
             </Link>
             <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#0a0a0c] border-t border-white/5 py-12 pb-24 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-display font-bold text-lg mb-4 text-purple-400">ARTIFANDOM</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              The premier marketplace for certified prop replicas. 
              Authenticity guaranteed.
            </p>
          </div>
          <div>
             <h4 className="text-white font-bold mb-4">Shop</h4>
             <ul className="space-y-2 text-sm text-gray-500">
               <li><Link to="/category/hollywood" className="hover:text-purple-400">New Drops</Link></li>
               <li><Link to="/category/anime" className="hover:text-purple-400">Best Sellers</Link></li>
               <li><Link to="/category/decor" className="hover:text-purple-400">Gift Guide</Link></li>
             </ul>
          </div>
          <div>
             <h4 className="text-white font-bold mb-4">Support</h4>
             <ul className="space-y-2 text-sm text-gray-500">
               <li><a href="#" className="hover:text-purple-400">Track Order</a></li>
               <li><a href="#" className="hover:text-purple-400">Authenticity Check</a></li>
               <li><a href="#" className="hover:text-purple-400">Contact Us</a></li>
             </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Join the Legion</h4>
            <div className="flex gap-2">
              <input type="email" placeholder="Enter email" className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm w-full focus:outline-none focus:border-purple-500" />
              <button className="bg-purple-600 hover:bg-purple-500 px-3 py-2 rounded-lg text-sm font-bold transition-colors">JOIN</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-white/5 text-center text-xs text-gray-600">
          © 2024 ArtiFandom Inc. All rights reserved.
        </div>
      </footer>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 w-full bg-[#0f0f12]/95 backdrop-blur-lg border-t border-white/10 flex justify-around items-end pb-2 pt-1 z-40">
        <NavItem to="/" icon={Home} label="Home" active={location.pathname === '/'} />
        <NavItem to="/search" icon={Grid} label="Realms" active={location.pathname === '/search'} />
        <NavItem to="/collections" icon={Box} label="Shelf" active={location.pathname === '/collections'} />
        <NavItem to="/profile" icon={User} label="Profile" active={location.pathname === '/profile'} />
      </div>
    </div>
  );
};