import { Package, Truck, CheckCircle2, MapPin, ChevronRight } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

export const OrderTrackingPage = () => {
  const orderSteps = [
    { status: 'Confirmed', date: 'Oct 20, 2023, 10:45 AM', completed: true, current: false },
    { status: 'Processed', date: 'Oct 20, 2023, 02:30 PM', completed: true, current: false },
    { status: 'Shipped', date: 'Oct 21, 2023, 09:15 AM', completed: true, current: true },
    { status: 'Out for Delivery', date: 'Expected today', completed: false, current: false },
    { status: 'Delivered', date: 'Expected by 6 PM', completed: false, current: false },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tight uppercase">TRACK ORDER</h1>
          <p className="text-slate-400 font-bold mt-1 tracking-widest">WIC-98745-AFR</p>
        </div>
        <Badge className="bg-orange-500 hover:bg-orange-500 text-white border-none px-6 py-2 font-black uppercase tracking-widest rounded-full">IN TRANSIT</Badge>
      </div>

      <Card className="p-10 border-none shadow-2xl rounded-[3rem]">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-12">
            <div className="flex items-center gap-6 p-8 bg-slate-50 rounded-[2rem] border border-slate-100">
              <div className="h-16 w-16 bg-white rounded-2xl shadow-sm flex items-center justify-center">
                <Truck className="h-8 w-8 text-primary" />
              </div>
              <div>
                <p className="font-black text-slate-900 text-xl tracking-tight">ESTIMATED DELIVERY</p>
                <p className="text-slate-500 font-bold">Today, Oct 22 between 2:00 PM - 6:00 PM</p>
              </div>
            </div>

            <div className="space-y-10 relative before:absolute before:left-[15px] before:top-4 before:bottom-4 before:w-[2px] before:bg-slate-100">
              {orderSteps.map((step, i) => (
                <div key={i} className="flex gap-8 relative">
                  <div className={`h-8 w-8 rounded-full border-4 flex items-center justify-center z-10 transition-colors ${
                    step.completed ? 'bg-primary border-primary shadow-lg shadow-primary/20' : 
                    step.current ? 'bg-white border-primary animate-pulse' : 'bg-white border-slate-100'
                  }`}>
                    {step.completed && <CheckCircle2 className="h-4 w-4 text-white" />}
                  </div>
                  <div className="flex-1">
                    <p className={`font-black tracking-tight ${step.completed || step.current ? 'text-slate-900' : 'text-slate-300'}`}>
                      {step.status.toUpperCase()}
                    </p>
                    <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-tighter">{step.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <div className="bg-slate-50 p-8 rounded-[2rem] space-y-6 border border-slate-100">
              <h3 className="font-black text-xs uppercase tracking-[0.3em] text-slate-400">SHIPPING DESTINATION</h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <MapPin className="h-5 w-5 text-primary shrink-0" />
                  <div className="text-sm font-bold leading-relaxed">
                    <p className="text-slate-900">RN PAMELA.N.IYIAKIMO</p>
                    <p className="text-slate-500">123 Victoria Island, Lagos, Nigeria</p>
                    <p className="text-slate-500">07048394726</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-[2rem] space-y-6 border border-slate-100">
              <h3 className="font-black text-xs uppercase tracking-[0.3em] text-slate-400">PACKAGE CONTENT</h3>
              <div className="flex gap-4 items-center">
                <div className="h-16 w-16 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center">
                  <Package className="h-8 w-8 text-slate-300" />
                </div>
                <div className="text-xs font-black tracking-tight">
                  <p className="text-slate-900">STANDARD PARCEL</p>
                  <p className="text-slate-400 mt-1 uppercase">1.2 KG • FRAGILE</p>
                </div>
              </div>
            </div>

            <Button variant="outline" className="w-full h-16 rounded-2xl border-2 border-slate-100 font-black gap-3 hover:bg-slate-50">
              CONTACT SUPPORT <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};