import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../lib/constants';
import { Shirt, HeartPulse, Smartphone, Home, Monitor, ShoppingCart, Baby, Car } from 'lucide-react';

const CATEGORY_ICONS: Record<string, any> = {
  'Fashion': Shirt,
  'Health & Beauty': HeartPulse,
  'Electronics': Smartphone,
  'Home & Office': Home,
  'Computing': Monitor,
  'Groceries': ShoppingCart,
  'Baby Products': Baby,
  'Automobile': Car,
};

export const Sidebar = () => {
  return (
    <aside className="w-64 bg-white rounded-xl shadow-sm p-4 h-fit hidden lg:block border border-slate-100">
      <nav className="flex flex-col gap-1">
        {CATEGORIES.map((cat) => {
          const Icon = CATEGORY_ICONS[cat] || ShoppingCart;
          return (
            <Link
              key={cat}
              to={`/search?category=${encodeURIComponent(cat)}`}
              className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-primary hover:bg-slate-50 rounded-lg transition-all group"
            >
              <Icon className="h-4 w-4 group-hover:scale-110 transition-transform" />
              <span>{cat}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};
