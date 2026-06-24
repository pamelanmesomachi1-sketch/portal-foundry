import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { toast } from 'sonner';

export const AuthPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const isLogin = location.pathname === '/login';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (!isLogin && !name)) {
      toast.error('Please complete all security fields.');
      return;
    }

    login(isLogin ? email.split('@')[0].toUpperCase() : name.toUpperCase(), email);
    toast.success(isLogin ? 'AUTHENTICATED SUCCESSFULLY' : 'ACCOUNT CREATED SECURELY');
    navigate('/');
  };

  return (
    <div className="max-w-md mx-auto py-20">
      <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden">
        <CardHeader className="text-center p-12 bg-slate-50/50">
          <CardTitle className="text-3xl font-black tracking-tighter uppercase">{isLogin ? 'LOGIN ACCESS' : 'CREATE ACCOUNT'}</CardTitle>
          <CardDescription className="font-bold text-slate-400 uppercase text-[10px] tracking-[0.2em] mt-2">
            {isLogin ? 'Enter credentials for secure access' : 'Join the African marketplace revolution'}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-12 space-y-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">FULL NAME</label>
                <Input 
                  placeholder="e.g. JOHN DOE" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-14 rounded-2xl bg-slate-50 border-none focus-visible:ring-primary font-bold"
                />
              </div>
            )}
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">EMAIL ADDRESS</label>
              <Input 
                type="email" 
                placeholder="USER@DOMAIN.COM" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-14 rounded-2xl bg-slate-50 border-none focus-visible:ring-primary font-bold"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">SECURITY PASSWORD</label>
              <Input 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-14 rounded-2xl bg-slate-50 border-none focus-visible:ring-primary font-bold"
              />
            </div>
            <Button type="submit" className="w-full h-16 font-black tracking-widest uppercase rounded-2xl shadow-xl shadow-primary/20 text-lg">
              {isLogin ? 'AUTHENTICATE' : 'SECURE SIGNUP'}
            </Button>
          </form>

          <div className="text-center">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              {isLogin ? "NEW TO WICONET?" : "ALREADY REGISTERED?"}{' '}
              <Link to={isLogin ? '/signup' : '/login'} className="text-primary hover:underline ml-2">
                {isLogin ? 'JOIN NOW' : 'ACCESS HERE'}
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
