import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User, HelpCircle, MapPin, LogOut } from 'lucide-react';
import { useCartContext } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';

export const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { totalItems } = useCartContext();
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="bg-primary py-1 px-4 text-primary-foreground text-xs text-center font-bold">
        <span>WiCoNeT: YOUR SMART MARKETPLACE</span>
      </div>
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4d2aaa21-696a-44b0-8f08-d78783c8fea6/logo-4c7b864a-1782340997285.webp" 
            alt="WiCoNeT Logo" 
            className="h-14 w-auto"
          />
          <span className="font-black text-4xl tracking-tighter text-primary">WiCoNeT</span>
        </Link>

        <form onSubmit={handleSearch} className="flex-1 max-w-xl hidden md:flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search products..."
              className="pl-10 h-11 w-full rounded-full bg-slate-100 border-none focus-visible:ring-primary"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </form>

        <div className="flex items-center gap-4 lg:gap-6">
          <Link to="/map" className="flex flex-col items-center group">
            <MapPin className="h-6 w-6 group-hover:text-primary transition-colors" />
            <span className="text-[10px] font-bold hidden lg:block uppercase mt-1">Map</span>
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/profile" className="flex flex-col items-center group">
                <User className="h-6 w-6 group-hover:text-primary transition-colors" />
                <span className="text-[10px] font-bold hidden lg:block uppercase mt-1">Hi, {user?.name.split(' ')[0]}</span>
              </Link>
              <button 
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                className="flex flex-col items-center group cursor-pointer"
              >
                <LogOut className="h-6 w-6 group-hover:text-primary transition-colors" />
                <span className="text-[10px] font-bold hidden lg:block uppercase mt-1">Logout</span>
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <Button variant="ghost" className="font-bold text-xs h-9 px-3">
                  LOGIN
                </Button>
              </Link>
              <Link to="/signup">
                <Button className="font-bold text-xs h-9 px-4 bg-orange-500 hover:bg-orange-600">
                  SIGN UP
                </Button>
              </Link>
            </div>
          )}

          <Link to="/cart" className="flex items-center gap-1 group relative">
            <div className="relative">
              <ShoppingCart className="h-6 w-6 group-hover:text-primary transition-colors" />
              {totalItems > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 min-w-[20px] px-1 flex items-center justify-center bg-orange-500 text-white border-none text-[10px]">
                  {totalItems}
                </Badge>
              )}
            </div>
            <span className="text-[10px] font-bold hidden lg:block uppercase mt-1">Cart</span>
          </Link>
        </div>
      </div>
    </header>
  );
};
