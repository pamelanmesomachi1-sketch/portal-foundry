import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingCart, MessageSquare, ShieldCheck, Truck, RotateCcw, MapPin } from 'lucide-react';
import { MOCK_PRODUCTS, MOCK_SELLERS } from '../lib/constants';
import { useCartContext } from '../context/CartContext';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';
import { toast } from 'sonner';

export const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCartContext();
  
  const product = MOCK_PRODUCTS.find((p) => p.id === id);
  const seller = MOCK_SELLERS.find((s) => s.id === product?.sellerId);

  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <Link to="/" className="text-primary hover:underline mt-4 block">Back to home</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1">
          <Card className="overflow-hidden border-none shadow-2xl rounded-3xl">
            <img src={product.image} alt={product.name} className="w-full h-auto aspect-square object-cover" />
          </Card>
        </div>
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-4">
            <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none px-4 py-1.5 font-bold uppercase tracking-widest text-[10px]">WiCoNeT Verified</Badge>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-tight">{product.name}</h1>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-slate-200'}`} />
                  ))}
                </div>
                <span className="text-sm font-bold text-slate-400">({product.reviews} ratings)</span>
              </div>
              <div className="h-4 w-px bg-slate-200"></div>
              <p className="text-sm font-bold text-green-600">In Stock</p>
            </div>
          </div>

          <div className="text-5xl font-black text-primary tracking-tighter">${product.price.toFixed(2)}</div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="h-16 px-12 text-lg font-black gap-3 flex-1 rounded-2xl shadow-xl shadow-primary/20" onClick={handleAddToCart}>
              <ShoppingCart className="h-6 w-6" /> ADD TO CART
            </Button>
            <Link to={`/chat/${seller?.id}`} className="flex-1">
              <Button variant="outline" className="h-16 w-full text-lg font-black gap-3 rounded-2xl border-2 border-slate-100 hover:bg-slate-50">
                <MessageSquare className="h-6 w-6" /> CHAT WITH SELLER
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-6 bg-white rounded-2xl border border-slate-100 flex items-center gap-4 group cursor-pointer hover:border-primary transition-colors">
              <div className="h-12 w-12 bg-slate-50 rounded-xl flex items-center justify-center group-hover:bg-primary/5 transition-colors">
                <Truck className="h-6 w-6 text-slate-400 group-hover:text-primary transition-colors" />
              </div>
              <div>
                <p className="font-bold text-sm">Fast Delivery</p>
                <p className="text-xs text-slate-400">Within 24-48 hours</p>
              </div>
            </div>
            <div className="p-6 bg-white rounded-2xl border border-slate-100 flex items-center gap-4 group cursor-pointer hover:border-primary transition-colors">
              <div className="h-12 w-12 bg-slate-50 rounded-xl flex items-center justify-center group-hover:bg-primary/5 transition-colors">
                <ShieldCheck className="h-6 w-6 text-slate-400 group-hover:text-primary transition-colors" />
              </div>
              <div>
                <p className="font-bold text-sm">Encrypted Payments</p>
                <p className="text-xs text-slate-400">Secure transaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
