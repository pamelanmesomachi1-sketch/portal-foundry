import { Link } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../lib/constants';
import { ProductCard } from '../components/marketplace/ProductCard';
import { Sidebar } from '../components/layout/Sidebar';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ChevronRight, Zap } from 'lucide-react';

export const Home = () => {
  return (
    <div className="flex gap-8">
      <Sidebar />
      <div className="flex-1 space-y-10 min-w-0">
        <div className="relative h-[450px] rounded-3xl overflow-hidden shadow-2xl group">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4d2aaa21-696a-44b0-8f08-d78783c8fea6/hero-banner-591908ed-1782340997956.webp" 
            alt="WiCoNeT Hero" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-12">
            <div className="max-w-xl space-y-6">
              <Badge className="bg-orange-500 hover:bg-orange-500 text-white border-none px-4 py-1.5 font-bold uppercase tracking-widest text-[10px]">
                Limited Time Offer
              </Badge>
              <h1 className="text-white text-5xl md:text-7xl font-black leading-tight tracking-tighter">
                ELEVATE YOUR <br />SHOPPING
              </h1>
              <p className="text-white/80 text-xl font-medium max-w-md">
                Experience the continent's most secure and integrated marketplace. 
              </p>
              <Button className="w-fit h-14 px-10 text-lg font-black bg-white text-primary hover:bg-slate-100 border-none rounded-full shadow-lg">
                EXPLORE DEALS
              </Button>
            </div>
          </div>
        </div>

        <section>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-orange-100 rounded-full flex items-center justify-center">
                <Zap className="h-6 w-6 text-orange-500 fill-orange-500" />
              </div>
              <h2 className="text-3xl font-black tracking-tight">FLASH DEALS</h2>
            </div>
            <Link to="/search" className="text-primary hover:text-primary/80 flex items-center gap-1 font-bold text-sm tracking-tight group">
              VIEW ALL <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
            {MOCK_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
