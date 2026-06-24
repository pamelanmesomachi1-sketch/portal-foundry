import { useAuth } from '../context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { User, Mail, Package, Heart, MapPin, Bell, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const ProfilePage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { label: 'MY ORDERS', icon: Package, count: '12' },
    { label: 'WISHLIST', icon: Heart, count: '5' },
    { label: 'ADDRESS BOOK', icon: MapPin },
    { label: 'NOTIFICATIONS', icon: Bell, count: '3' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <h1 className="text-4xl font-black tracking-tight uppercase">ACCOUNT OVERVIEW</h1>
        <div className="flex gap-4">
          <Button variant="outline" className="h-12 px-6 rounded-xl border-2 border-slate-100 font-black text-xs tracking-widest uppercase hover:bg-slate-50">EDIT PROFILE</Button>
          <Button onClick={handleLogout} className="h-12 px-6 rounded-xl font-black text-xs tracking-widest uppercase shadow-lg shadow-primary/20">LOGOUT SESSION</Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
            <CardHeader className="flex flex-col items-center p-12 bg-slate-50/50">
              <div className="h-32 w-32 bg-white rounded-[2.5rem] shadow-xl flex items-center justify-center mb-6 border-4 border-white">
                <User className="h-14 w-14 text-primary" />
              </div>
              <CardTitle className="text-2xl font-black tracking-tight uppercase text-center">{user.name}</CardTitle>
              <div className="flex items-center gap-2 mt-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                <ShieldCheck className="h-4 w-4 text-green-500" />
                <span>SECURED ACCOUNT</span>
              </div>
            </CardHeader>
            <CardContent className="p-12 space-y-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 bg-slate-50 rounded-xl flex items-center justify-center">
                    <Mail className="h-5 w-5 text-slate-400" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">EMAIL ADDRESS</p>
                    <p className="font-bold text-slate-900">{user.email.toUpperCase()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 bg-slate-50 rounded-xl flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-slate-400" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">LOCATION</p>
                    <p className="font-bold text-slate-900">NAIROBI, KENYA</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {menuItems.map((item) => (
            <Card key={item.label} className="p-10 flex flex-col items-start border-none shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer group rounded-[2.5rem] bg-white relative overflow-hidden">
              <div className="absolute top-0 right-0 h-32 w-32 bg-slate-50 rounded-bl-[4rem] -mr-10 -mt-10 group-hover:bg-primary/5 transition-colors"></div>
              <div className="h-16 w-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:scale-110 transition-all shadow-sm">
                <item.icon className="h-8 w-8 text-slate-500 group-hover:text-white transition-colors" />
              </div>
              <div className="space-y-2 relative">
                <span className="font-black text-xl tracking-tight text-slate-900 uppercase group-hover:text-primary transition-colors">{item.label}</span>
                {item.count && (
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{item.count} ACTIVE ITEMS</p>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
