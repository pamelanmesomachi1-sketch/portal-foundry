import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../../types';
import { useCartContext } from '../../context/CartContext';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { toast } from 'sonner';

export const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCartContext();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <Link to={`/product/${product.id}`}>
      <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-none bg-white">
        <div className="relative aspect-square overflow-hidden bg-slate-100">
          <img
            src={product.image}
            alt={product.name}
            className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
          />
        </div>
        <CardContent className="p-4">
          <h3 className="text-sm font-bold text-slate-800 line-clamp-2 min-h-[2.5rem] mb-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center justify-between mt-auto">
            <p className="text-xl font-black text-slate-900">${product.price.toFixed(2)}</p>
            <Button 
              size="icon"
              className="h-8 w-8 rounded-full bg-primary hover:bg-primary/90" 
              onClick={handleAddToCart}
            >
              <ShoppingCart className="h-4 w-4 text-white" />
            </Button>
          </div>
          <div className="flex items-center gap-1 mt-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-slate-200'
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] font-bold text-slate-400">({product.reviews})</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
