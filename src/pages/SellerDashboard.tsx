import { useState } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  BarChart3, 
  Settings, 
  Plus, 
  DollarSign, 
  Users, 
  TrendingUp,
  Image as ImageIcon,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { CATEGORIES, MOCK_PRODUCTS } from '../lib/constants';
import { toast } from 'sonner';

export const SellerDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isAddingProduct, setIsAddingProduct] = useState(false);

  const stats = [
    { label: 'Total Revenue', value: '$4,250.00', icon: DollarSign, color: 'text-green-600 bg-green-50' },
    { label: 'Total Orders', value: '154', icon: Package, color: 'text-blue-600 bg-blue-50' },
    { label: 'Total Customers', value: '1.2k', icon: Users, color: 'text-purple-600 bg-purple-50' },
    { label: 'Store Rating', value: '4.8', icon: TrendingUp, color: 'text-orange-600 bg-orange-50' },
  ];

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Product submitted for verification!');
    setIsAddingProduct(false);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-10">
      <aside className="w-full lg:w-80 space-y-6">
        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100 text-center">
          <div className="h-24 w-24 bg-primary/10 text-primary rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-inner">
            <LayoutDashboard className="h-10 w-10" />
          </div>
          <h2 className="font-black text-2xl tracking-tight">FASHION HUB</h2>
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mt-2">Verified Merchant</p>
          <Badge className="mt-6 bg-green-500 text-white border-none px-4 py-1.5 font-black uppercase tracking-widest text-[9px] rounded-full">OFFICIAL STORE</Badge>
        </div>

        <nav className="space-y-2">
          {[
            { id: 'dashboard', label: 'DASHBOARD', icon: LayoutDashboard },
            { id: 'products', label: 'MY LISTINGS', icon: Package },
            { id: 'analytics', label: 'INSIGHTS', icon: BarChart3 },
            { id: 'settings', label: 'STORE SETTINGS', icon: Settings },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-4 px-8 py-5 rounded-2xl text-xs font-black tracking-widest transition-all ${
                activeTab === tab.id ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-105' : 'bg-white hover:bg-slate-50 text-slate-400'
              }`}
            >
              <tab.icon className="h-5 w-5" />
              {tab.label}
            </button>
          ))}
        </nav>
      </aside>

      <div className="flex-1 space-y-10">
        {activeTab === 'dashboard' && (
          <>
            <div className="flex items-center justify-between">
              <h1 className="text-4xl font-black tracking-tight uppercase">MERCHANT HUB</h1>
              <Button className="h-14 px-8 font-black gap-3 rounded-2xl shadow-xl shadow-primary/20" onClick={() => setIsAddingProduct(true)}>
                <Plus className="h-5 w-5" /> NEW PRODUCT
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <Card key={i} className="border-none shadow-lg rounded-3xl overflow-hidden">
                  <CardContent className="p-8 flex items-center gap-6">
                    <div className={`p-4 rounded-2xl ${stat.color} shadow-sm`}>
                      <stat.icon className="h-7 w-7" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
                      <p className="text-2xl font-black text-slate-900 tracking-tighter mt-1">{stat.value}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
              <Card className="xl:col-span-2 border-none shadow-2xl rounded-[3rem] overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between p-10 border-b border-slate-50">
                  <CardTitle className="text-xl font-black tracking-tight">RECENT TRANSACTIONS</CardTitle>
                  <Button variant="ghost" size="sm" className="font-black text-xs text-primary tracking-widest">VIEW ALL</Button>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                          <th className="px-10 py-5 text-left">REFERENCE</th>
                          <th className="px-10 py-5 text-left">ITEM</th>
                          <th className="px-10 py-5 text-left">REVENUE</th>
                          <th className="px-10 py-5 text-left">STATUS</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-10 py-6 font-black text-primary tracking-tighter">#ORD-{9823 + i}</td>
                            <td className="px-10 py-6 font-bold text-slate-600">SUMMER COLLECTION...</td>
                            <td className="px-10 py-6 font-black text-slate-900">$45.99</td>
                            <td className="px-10 py-6">
                              <Badge className="bg-orange-100 text-orange-600 border-none px-4 py-1 font-black text-[9px] uppercase tracking-widest rounded-full">IN TRANSIT</Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-slate-950 text-white">
                <CardHeader className="p-10 border-b border-white/10">
                  <CardTitle className="text-xl font-black tracking-tight uppercase">INSIGHTS</CardTitle>
                </CardHeader>
                <CardContent className="p-10 space-y-10">
                  <div className="text-center">
                    <p className="text-6xl font-black tracking-tighter text-primary">4.8</p>
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 mt-4">Merchant Score</p>
                  </div>
                  <div className="space-y-6">
                    <h4 className="text-xs font-black tracking-widest uppercase">MARKET TIPS</h4>
                    <div className="p-6 bg-white/5 rounded-3xl text-sm font-medium leading-relaxed border border-white/10">
                      "Products in <b>Fashion</b> category are trending in your region. Consider listing more summer items."
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </div>

      {isAddingProduct && (
        <div className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-xl flex items-center justify-center p-6">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto border-none shadow-2xl rounded-[3rem]">
            <CardHeader className="flex flex-row items-center justify-between p-10 border-b sticky top-0 bg-white z-10">
              <CardTitle className="text-2xl font-black tracking-tight uppercase">LIST NEW ITEM</CardTitle>
              <Button variant="ghost" className="h-10 w-10 p-0 rounded-full" onClick={() => setIsAddingProduct(false)}>✕</Button>
            </CardHeader>
            <CardContent className="p-10">
              <form onSubmit={handleAddProduct} className="space-y-8">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">ITEM NAME</label>
                      <Input placeholder="e.g. Designer Summer Dress" className="h-14 rounded-2xl bg-slate-50 border-none focus-visible:ring-primary font-bold" required />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">CATEGORY</label>
                      <Select required>
                        <SelectTrigger className="h-14 rounded-2xl bg-slate-50 border-none font-bold">
                          <SelectValue placeholder="Select Category" />
                        </SelectTrigger>
                        <SelectContent className="rounded-2xl border-none shadow-xl">
                          {CATEGORIES.map(c => <SelectItem key={c} value={c} className="font-bold py-3">{c}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">PRICE ($)</label>
                      <Input type="number" placeholder="0.00" className="h-14 rounded-2xl bg-slate-50 border-none focus-visible:ring-primary font-bold" required />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">STOCK UNIT</label>
                      <Input type="number" placeholder="1" className="h-14 rounded-2xl bg-slate-50 border-none focus-visible:ring-primary font-bold" required />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">DESCRIPTION</label>
                    <Textarea placeholder="Describe the item details, materials, and features..." className="h-40 rounded-3xl bg-slate-50 border-none focus-visible:ring-primary font-bold p-6" required />
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">MEDIA ASSETS</label>
                    <div className="border-4 border-dashed border-slate-100 rounded-[2.5rem] p-12 text-center space-y-4 hover:border-primary transition-all cursor-pointer bg-slate-50/50 group">
                      <div className="h-20 w-20 bg-white rounded-3xl shadow-sm flex items-center justify-center mx-auto text-slate-200 group-hover:text-primary transition-colors">
                        <ImageIcon className="h-10 w-10" />
                      </div>
                      <div>
                        <p className="text-sm font-black tracking-tight">UPLOAD MEDIA FILES</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase mt-2 tracking-widest">DRAG & DROP HIGH-RES IMAGES</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-6 pt-10">
                  <Button variant="outline" className="flex-1 h-16 rounded-2xl border-2 border-slate-100 font-black tracking-widest" onClick={() => setIsAddingProduct(false)}>CANCEL</Button>
                  <Button type="submit" className="flex-1 h-16 rounded-2xl shadow-xl shadow-primary/20 font-black tracking-widest">PUBLISH ITEM</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
