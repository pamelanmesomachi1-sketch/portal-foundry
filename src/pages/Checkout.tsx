import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Truck, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useCartContext } from '../context/CartContext';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';

export const CheckoutPage = () => {
  const { totalPrice, clearCart } = useCartContext();
  const [paymentPlan, setPaymentPlan] = useState('full');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsProcessing(false);
    setIsSuccess(true);
    clearCart();
    toast.success('Order placed successfully!');
  };

  if (isSuccess) {
    return (
      <div className="max-w-xl mx-auto py-32 text-center space-y-10">
        <div className="flex justify-center">
          <div className="h-32 w-32 bg-green-50 rounded-[2.5rem] flex items-center justify-center shadow-inner">
            <CheckCircle2 className="h-16 w-16 text-green-500" />
          </div>
        </div>
        <div className="space-y-4">
          <h2 className="text-5xl font-black tracking-tight uppercase">SUCCESS!</h2>
          <p className="text-slate-500 font-bold max-w-sm mx-auto leading-relaxed">
            Your order has been secured. Our merchants are preparing your package for dispatch.
          </p>
        </div>
        <div className="space-y-4">
          <Button className="w-full h-16 rounded-2xl font-black tracking-widest text-lg shadow-xl shadow-primary/20" onClick={() => navigate('/')}>CONTINUE SHOPPING</Button>
          <Button variant="outline" className="w-full h-16 rounded-2xl font-black tracking-widest text-lg border-2 border-slate-100" onClick={() => navigate('/track-order')}>TRACK SHIPMENT</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
      <div className="lg:col-span-2 space-y-10">
        <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100">
          <h2 className="text-2xl font-black mb-10 flex items-center gap-4 tracking-tight uppercase">
            <CreditCard className="h-8 w-8 text-primary" />
            PAYMENT STRATEGY
          </h2>
          
          <RadioGroup value={paymentPlan} onValueChange={setPaymentPlan} className="space-y-6">
            <div className="flex items-center space-x-6 p-8 rounded-[2rem] border-4 border-slate-50 has-[:checked]:border-primary transition-all cursor-pointer bg-slate-50/50 hover:bg-slate-50 group">
              <RadioGroupItem value="full" id="full" className="h-6 w-6" />
              <Label htmlFor="full" className="flex-1 cursor-pointer">
                <div className="font-black text-xl tracking-tight text-slate-900 uppercase">IMMEDIATE SETTLEMENT</div>
                <div className="text-sm font-bold text-slate-500 mt-1 uppercase tracking-widest">One-time payment of ${totalPrice.toFixed(2)}</div>
              </Label>
            </div>

            <div className="flex items-center space-x-6 p-8 rounded-[2rem] border-4 border-slate-50 has-[:checked]:border-primary transition-all cursor-pointer bg-slate-50/50 hover:bg-slate-50 group">
              <RadioGroupItem value="3months" id="3months" className="h-6 w-6" />
              <Label htmlFor="3months" className="flex-1 cursor-pointer">
                <div className="font-black text-xl tracking-tight text-slate-900 uppercase">3-MONTH INSTALLMENT</div>
                <div className="text-sm font-bold text-slate-500 mt-1 uppercase tracking-widest">${(totalPrice / 3).toFixed(2)} / MONTH</div>
                <Badge className="mt-4 bg-green-500 text-white border-none px-4 py-1 font-black text-[9px] uppercase tracking-[0.2em] rounded-full">ZERO INTEREST</Badge>
              </Label>
            </div>

            <div className="flex items-center space-x-6 p-8 rounded-[2rem] border-4 border-slate-50 has-[:checked]:border-primary transition-all cursor-pointer bg-slate-50/50 hover:bg-slate-50 group">
              <RadioGroupItem value="6months" id="6months" className="h-6 w-6" />
              <Label htmlFor="6months" className="flex-1 cursor-pointer">
                <div className="font-black text-xl tracking-tight text-slate-900 uppercase">6-MONTH INSTALLMENT</div>
                <div className="text-sm font-bold text-slate-500 mt-1 uppercase tracking-widest">${(totalPrice / 6 * 1.05).toFixed(2)} / MONTH</div>
                <Badge className="mt-4 bg-blue-500 text-white border-none px-4 py-1 font-black text-[9px] uppercase tracking-[0.2em] rounded-full">STANDARD RATE</Badge>
              </Label>
            </div>
          </RadioGroup>
        </div>

        <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100">
          <h2 className="text-2xl font-black mb-10 flex items-center gap-4 tracking-tight uppercase">
            <Truck className="h-8 w-8 text-primary" />
            LOGISTICS DATA
          </h2>
          <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 space-y-4">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <p className="font-black text-lg tracking-tight">PRIMARY RESIDENCE</p>
                <p className="text-sm font-bold text-slate-500">RN PAMELA.N.IYIAKIMO • 07048394726</p>
                <p className="text-sm font-bold text-slate-500">123 Victoria Island, Lagos, Nigeria</p>
              </div>
              <Button variant="ghost" className="font-black text-xs text-primary tracking-widest p-0 h-auto">UPDATE</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-1 space-y-10">
        <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-100 sticky top-28">
          <h2 className="font-black text-xs uppercase tracking-[0.3em] text-slate-400 mb-10 pb-6 border-b border-slate-50">FINAL SUMMARY</h2>
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <span className="text-slate-500 font-bold uppercase tracking-widest text-xs">CART VALUE</span>
              <span className="font-black text-slate-900 text-2xl tracking-tighter">${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500 font-bold uppercase tracking-widest text-xs">LOGISTICS</span>
              <span className="font-black text-green-600 text-2xl tracking-tighter">FREE</span>
            </div>
            <div className="h-px bg-slate-100"></div>
            <div className="space-y-2">
              <span className="text-slate-900 font-black text-xs uppercase tracking-[0.4em] ml-1">TOTAL DUE</span>
              <div className="text-primary font-black text-5xl tracking-tighter">${totalPrice.toFixed(2)}</div>
            </div>
            
            <div className="bg-slate-950 p-6 rounded-3xl flex gap-4 text-[10px] text-white/60 font-black uppercase leading-relaxed tracking-widest border border-white/5 shadow-inner">
              <ShieldCheck className="h-6 w-6 text-primary shrink-0" />
              <p>WiCoNeT SHIELD PROTECTED: ALL TRANSACTIONS ARE SECURED & ELIGIBLE FOR DISPUTE RESOLUTION.</p>
            </div>

            <Button 
              className="w-full h-20 text-xl font-black uppercase rounded-2xl shadow-2xl shadow-primary/30 mt-6 tracking-widest"
              onClick={handlePlaceOrder}
              disabled={isProcessing}
            >
              {isProcessing ? 'PROCESSING SECURELY...' : 'CONFIRM TRANSACTION'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};