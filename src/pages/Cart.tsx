import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Trash2, ChevronLeft, Minus, Plus } from 'lucide-react';
import { useCartContext } from '../context/CartContext';
import { Button } from '../components/ui/button';

export const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCartContext();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 bg-white rounded-3xl shadow-sm border border-slate-100">
        <div className="h-24 w-24 bg-slate-50 rounded-full flex items-center justify-center mb-8">
          <ShoppingCart className="h-12 w-12 text-slate-300" />
        </div>
        <h2 className="text-3xl font-black mb-4 tracking-tight">YOUR CART IS EMPTY</h2>
        <p className="text-slate-500 mb-10 max-w-sm text-center font-medium leading-relaxed">
          Looks like you haven't added anything to your cart yet. Explore our marketplace and find great deals!
        </p>
        <Link to="/">
          <Button className="h-14 px-12 font-black uppercase text-lg rounded-2xl shadow-xl shadow-primary/20">START SHOPPING</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h1 className="text-2xl font-black mb-8 tracking-tight">SHOPPING CART ({totalItems})</h1>
          <div className="divide-y divide-slate-100">
            {cart.map((item) => (
              <div key={item.id} className="flex gap-6 py-6 first:pt-0">
                <div className="h-24 w-24 rounded-2xl overflow-hidden bg-slate-50 shrink-0 border border-slate-100">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-slate-900 line-clamp-1">{item.name}</h3>
                      <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wider">WiCoNeT Marketplace</p>
                    </div>
                    <p className="font-black text-xl text-slate-900">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-primary text-xs font-black flex items-center gap-1.5 hover:text-primary/80 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" /> REMOVE
                    </button>
                    <div className="flex items-center gap-4 bg-slate-100 p-1.5 rounded-xl">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 hover:bg-white transition-colors"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="font-black w-4 text-center text-sm">{item.quantity}</span>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 hover:bg-white transition-colors"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 sticky top-28">
          <h2 className="font-black text-xs uppercase tracking-[0.2em] text-slate-400 mb-8 pb-4 border-b border-slate-100">Order Summary</h2>
          <div className="space-y-6">
            <div className="flex justify-between">
              <span className="text-slate-500 font-bold">Subtotal</span>
              <span className="font-black text-slate-900 text-lg">${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-bold">Shipping</span>
              <span className="font-black text-green-600 text-lg">FREE</span>
            </div>
            <div className="h-px bg-slate-100"></div>
            <div className="flex justify-between items-end">
              <span className="text-slate-900 font-black text-xl">TOTAL</span>
              <span className="text-primary font-black text-3xl tracking-tighter">${totalPrice.toFixed(2)}</span>
            </div>
            <Button 
              className="w-full h-16 text-lg font-black uppercase rounded-2xl shadow-xl shadow-primary/20 mt-4"
              onClick={() => navigate('/checkout')}
            >
              PROCEED TO CHECKOUT
            </Button>
          </div>
        </div>
        <Link to="/" className="flex items-center justify-center gap-2 text-primary font-black text-sm hover:underline transition-all">
          <ChevronLeft className="h-4 w-4" />
          CONTINUE SHOPPING
        </Link>
      </div>
    </div>
  );
};
