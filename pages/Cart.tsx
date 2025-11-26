import React from 'react';
import { useCart } from '../App';
import { Trash2, ArrowRight } from 'lucide-react';

export const Cart: React.FC = () => {
  const { cart, removeFromCart } = useCart();

  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = total > 500 ? 0 : 25;

  if (cart.length === 0) {
    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
            <h2 className="text-2xl font-bold mb-4">Your Inventory is Empty</h2>
            <p className="text-gray-500 mb-8">Time to hunt for some artifacts.</p>
            <a href="/" className="bg-purple-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-purple-500 transition-colors">
                Explore The Market
            </a>
        </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-display font-bold mb-8">Requisition List</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-4">
            {cart.map(item => (
                <div key={item.id} className="bg-[#111] border border-white/5 rounded-xl p-4 flex gap-4 items-center">
                    <div className="w-20 h-20 bg-black rounded-lg overflow-hidden shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow">
                        <h3 className="font-bold text-white">{item.name}</h3>
                        <p className="text-sm text-purple-400">{item.category}</p>
                    </div>
                    <div className="text-right">
                        <p className="font-bold mb-2">${item.price.toLocaleString()}</p>
                        <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-500 hover:text-red-400 transition-colors p-2"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                </div>
            ))}
        </div>

        <div className="bg-[#111] border border-white/5 rounded-xl p-6 h-fit">
            <h3 className="font-bold mb-6 text-lg">Order Summary</h3>
            
            <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-400 text-sm">
                    <span>Subtotal</span>
                    <span>${total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-400 text-sm">
                    <span>Shipping (Armored Courier)</span>
                    <span>{shipping === 0 ? 'FREE' : `$${shipping}`}</span>
                </div>
                <div className="h-px bg-white/10 my-4" />
                <div className="flex justify-between text-white font-bold text-lg">
                    <span>Total</span>
                    <span>${(total + shipping).toLocaleString()}</span>
                </div>
            </div>

            <button className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-purple-100 transition-colors flex items-center justify-center gap-2">
                Secure Checkout <ArrowRight size={18} />
            </button>
            <p className="text-center text-xs text-gray-500 mt-4">
                Powered by Galactic Credits (Stripe)
            </p>
        </div>
      </div>
    </div>
  );
};
