import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../lib/constants';
import { ProductCard } from '../components/marketplace/ProductCard';
import { Sidebar } from '../components/layout/Sidebar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { SlidersHorizontal, Search as SearchIcon } from 'lucide-react';

export const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const categoryParam = searchParams.get('category') || '';
  
  const [sortBy, setSortBy] = useState('newest');

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((p) => {
      const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase()) || 
                          p.description.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = categoryParam ? p.category.toLowerCase() === categoryParam.toLowerCase() : true;
      return matchesQuery && matchesCategory;
    });
  }, [query, categoryParam]);

  const sortedProducts = useMemo(() => {
    const products = [...filteredProducts];
    if (sortBy === 'price-low') return products.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') return products.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return products.sort((a, b) => b.rating - a.rating);
    return products;
  }, [filteredProducts, sortBy]);

  return (
    <div className="flex gap-8">
      <Sidebar />
      <div className="flex-1 space-y-8">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black tracking-tight">
              {query ? `RESULTS FOR "${query.toUpperCase()}"` : categoryParam ? categoryParam.toUpperCase() : 'ALL PRODUCTS'}
            </h1>
            <p className="text-sm font-bold text-slate-400">{sortedProducts.length} items found</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest">
              <SlidersHorizontal className="h-4 w-4" />
              <span>Sort:</span>
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[200px] h-11 rounded-xl border-slate-100 font-bold">
                <SelectValue placeholder="Newest Arrivals" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest Arrivals</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Customer Rating</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white py-32 rounded-3xl shadow-sm border border-slate-100 text-center">
            <div className="inline-flex items-center justify-center p-10 bg-slate-50 rounded-full mb-8">
              <SearchIcon className="h-16 w-16 text-slate-200" />
            </div>
            <h2 className="text-3xl font-black mb-4 tracking-tight">NO MATCHES FOUND</h2>
            <p className="text-slate-500 max-w-sm mx-auto font-medium leading-relaxed">
              We couldn't find anything matching your search. Try different keywords or browse our categories.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
