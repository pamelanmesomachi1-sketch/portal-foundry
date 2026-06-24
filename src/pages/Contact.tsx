import { Phone, Mail, Globe, Clock, ShieldCheck, User } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';

export const ContactPage = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-16 py-10">
      <div className="text-center space-y-4">
        <h1 className="text-6xl font-black tracking-tighter uppercase">CONTACT US</h1>
        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">We are here to support your marketplace journey</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1 space-y-8">
          <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-primary text-white">
            <CardContent className="p-10 space-y-10">
              <h3 className="text-2xl font-black uppercase tracking-tight">Direct Channels</h3>
              
              <div className="space-y-8 font-bold">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white/60 text-[10px] uppercase tracking-widest mb-1">Phone Support</p>
                    <p className="text-xl">07048394726</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white/60 text-[10px] uppercase tracking-widest mb-1">Email Access</p>
                    <p className="text-xl">support@wiconet.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                    <Globe className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white/60 text-[10px] uppercase tracking-widest mb-1">Main HQ</p>
                    <p className="text-xl">Nigeria</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                    <User className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white/60 text-[10px] uppercase tracking-widest mb-1">App Builder</p>
                    <p className="text-xl uppercase">RN PAMELA.N.IYIAKIMO</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white/60 text-[10px] uppercase tracking-widest mb-1">Operating Hours</p>
                    <p className="text-xl">24/7 Digital Support</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center gap-3">
                <ShieldCheck className="h-6 w-6 text-white/40" />
                <p className="text-[10px] text-white/40 uppercase font-black tracking-widest">
                  All communications are recorded for quality assurance.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
            <CardContent className="p-12 space-y-10">
              <div className="space-y-2">
                <h3 className="text-3xl font-black uppercase tracking-tight">Send a message</h3>
                <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Complete the form for priority response</p>
              </div>

              <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">YOUR NAME</label>
                  <Input placeholder="JOHN DOE" className="h-14 rounded-2xl bg-slate-50 border-none font-bold" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">EMAIL ADDRESS</label>
                  <Input type="email" placeholder="USER@DOMAIN.COM" className="h-14 rounded-2xl bg-slate-50 border-none font-bold" />
                </div>
                <div className="space-y-3 md:col-span-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">SUBJECT</label>
                  <Input placeholder="GENERAL INQUIRY" className="h-14 rounded-2xl bg-slate-50 border-none font-bold" />
                </div>
                <div className="space-y-3 md:col-span-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">MESSAGE BODY</label>
                  <Textarea placeholder="HOW CAN WE ASSIST YOU?" className="min-h-[150px] rounded-[2rem] bg-slate-50 border-none font-bold p-6" />
                </div>
                <div className="md:col-span-2 pt-4">
                  <Button className="w-full h-16 text-lg font-black uppercase rounded-2xl shadow-xl shadow-primary/20 tracking-widest">
                    SUBMIT MESSAGE
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};