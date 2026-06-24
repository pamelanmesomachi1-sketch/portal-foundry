import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MessageSquare, Send, Lock, ArrowLeft, MoreVertical, Phone, Video, ShieldCheck } from 'lucide-react';
import { MOCK_SELLERS } from '../lib/constants';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Message } from '../types';

export const ChatPage = () => {
  const { sellerId } = useParams();
  const seller = MOCK_SELLERS.find((s) => s.id === sellerId);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isEncrypting, setIsEncrypting] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    setIsEncrypting(true);
    await new Promise(r => setTimeout(r, 600));
    
    const msg: Message = {
      id: Math.random().toString(36).substring(2, 11),
      senderId: 'user1',
      receiverId: sellerId || '',
      text: newMessage,
      timestamp: Date.now(),
      isEncrypted: true
    };

    setMessages([...messages, msg]);
    setNewMessage('');
    setIsEncrypting(false);

    setTimeout(() => {
      const response: Message = {
        id: Math.random().toString(36).substring(2, 11),
        senderId: sellerId || '',
        receiverId: 'user1',
        text: "Thanks for reaching out! How can I help you today?",
        timestamp: Date.now(),
        isEncrypted: true
      };
      setMessages(prev => [...prev, response]);
    }, 1500);
  };

  if (!seller) return <div className="p-20 text-center font-black">Seller not found</div>;

  return (
    <div className="max-w-4xl mx-auto h-[750px] flex flex-col bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
      <div className="p-6 border-b flex items-center justify-between bg-slate-50/50">
        <div className="flex items-center gap-4">
          <Link to="/" className="md:hidden">
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <div className="relative">
            <img src={seller.logo} alt={seller.name} className="h-12 w-12 rounded-2xl object-cover border-2 border-white shadow-sm" />
            <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <div>
            <h3 className="font-black text-slate-900 tracking-tight">{seller.name}</h3>
            <p className="text-[10px] text-green-600 font-black uppercase tracking-widest">Active Now</p>
          </div>
        </div>
        <div className="flex items-center gap-6 text-slate-400">
          <Phone className="h-5 w-5 cursor-pointer hover:text-primary transition-colors" />
          <Video className="h-5 w-5 cursor-pointer hover:text-primary transition-colors" />
          <MoreVertical className="h-5 w-5 cursor-pointer hover:text-primary transition-colors" />
        </div>
      </div>

      <div className="bg-blue-600 py-2.5 px-4 flex items-center justify-center gap-3 text-[10px] text-white font-black uppercase tracking-widest">
        <Lock className="h-3.5 w-3.5" />
        <span>End-to-End Encrypted Chat Channel</span>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6 bg-slate-50/30">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-slate-300 space-y-4">
            <div className="h-20 w-20 bg-white rounded-3xl shadow-sm flex items-center justify-center">
              <MessageSquare className="h-10 w-10 opacity-20" />
            </div>
            <p className="text-sm font-bold uppercase tracking-widest">Secure session started with {seller.name}</p>
          </div>
        )}
        {messages.map((msg) => {
          const isMe = msg.senderId === 'user1';
          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] p-4 rounded-2xl shadow-sm text-sm font-medium leading-relaxed ${
                isMe ? 'bg-primary text-white rounded-tr-none' : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
              }`}>
                <p>{msg.text}</p>
                <div className={`flex items-center gap-1.5 mt-2 text-[9px] font-black uppercase tracking-tighter ${isMe ? 'text-white/60' : 'text-slate-400'}`}>
                  <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  {msg.isEncrypted && <ShieldCheck className="h-3 w-3" />}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-6 border-t bg-white">
        <form onSubmit={handleSendMessage} className="flex gap-4">
          <div className="relative flex-1">
            <Input 
              placeholder="Type a secure message..." 
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="pr-12 h-14 rounded-2xl bg-slate-100 border-none focus-visible:ring-primary font-medium"
              disabled={isEncrypting}
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              {isEncrypting ? (
                <div className="h-5 w-5 border-2 border-primary border-t-transparent animate-spin rounded-full"></div>
              ) : (
                <Lock className="h-5 w-5 text-slate-300" />
              )}
            </div>
          </div>
          <Button type="submit" className="h-14 w-14 p-0 rounded-2xl shadow-lg shadow-primary/20" disabled={isEncrypting || !newMessage.trim()}>
            <Send className="h-6 w-6" />
          </Button>
        </form>
      </div>
    </div>
  );
};
