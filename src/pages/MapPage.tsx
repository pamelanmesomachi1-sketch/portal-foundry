import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MOCK_SELLERS } from '../lib/constants';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { MapPin, Navigation, Phone, Star } from 'lucide-react';
import { Button } from '../components/ui/button';

// Fix Leaflet icon issue
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

export const MapPage = () => {
  const defaultPosition: [number, number] = [6.5244, 3.3792]; // Lagos, Nigeria

  const handleGetDirections = (lat: number, lng: number) => {
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, '_blank');
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight uppercase">BUSINESS NETWORK</h1>
          <p className="text-slate-400 font-bold mt-1 tracking-widest uppercase text-xs">Locate verified WiCoNeT merchants across the continent</p>
        </div>
        <div className="flex gap-3">
          <Badge className="bg-white text-slate-900 border-2 border-slate-100 px-6 py-2 font-black uppercase tracking-widest rounded-full hover:bg-slate-50 cursor-pointer">GLOBAL VIEW</Badge>
          <Badge className="bg-primary text-white border-none px-6 py-2 font-black uppercase tracking-widest rounded-full shadow-lg shadow-primary/20 cursor-pointer">NEARBY MERCHANTS</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 h-[700px]">
        <div className="lg:col-span-1 space-y-4 overflow-y-auto pr-4 custom-scrollbar">
          {MOCK_SELLERS.map((seller) => (
            <Card key={seller.id} className="p-6 hover:border-primary border-2 border-transparent cursor-pointer transition-all duration-300 group rounded-[2rem] shadow-sm hover:shadow-xl bg-white">
              <div className="flex gap-5">
                <img src={seller.logo} alt={seller.name} className="h-14 w-14 rounded-2xl object-cover shrink-0 shadow-sm group-hover:scale-110 transition-transform" />
                <div className="space-y-1">
                  <h3 className="font-black text-slate-900 tracking-tight group-hover:text-primary transition-colors">{seller.name}</h3>
                  <div className="flex items-center gap-2 text-xs font-black text-orange-500 uppercase tracking-tighter">
                    <Star className="h-3.5 w-3.5 fill-orange-500" />
                    <span>{seller.rating} MERCHANT SCORE</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                    <MapPin className="h-3 w-3" />
                    <span>{seller.location}</span>
                  </div>
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <Button 
                  size="sm" 
                  className="flex-1 text-[10px] h-10 rounded-xl font-black tracking-widest uppercase"
                  onClick={() => handleGetDirections(seller.coordinates[0], seller.coordinates[1])}
                >
                  <Navigation className="h-3.5 w-3.5 mr-2" /> DIRECTIONS
                </Button>
                <Button size="sm" variant="outline" className="h-10 w-10 p-0 rounded-xl border-2 border-slate-100 hover:bg-slate-50">
                  <Phone className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="lg:col-span-3 rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white">
          <MapContainer center={defaultPosition} zoom={4} style={{ height: '100%', width: '100%' }}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {MOCK_SELLERS.map((seller) => (
              <Marker key={seller.id} position={seller.coordinates}>
                <Popup className="custom-popup">
                  <div className="p-6 min-w-[280px] space-y-4">
                    <div className="flex items-center gap-4">
                      <img src={seller.logo} alt={seller.name} className="h-12 w-12 rounded-xl border shadow-sm" />
                      <div>
                        <p className="font-black text-slate-900 tracking-tight">{seller.name}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{seller.location}</p>
                      </div>
                    </div>
                    <p className="text-xs font-medium text-slate-600 leading-relaxed">{seller.description}</p>
                    <Button 
                      size="sm" 
                      className="w-full h-12 rounded-xl font-black text-[10px] tracking-[0.2em] uppercase shadow-lg shadow-primary/20"
                      onClick={() => handleGetDirections(seller.coordinates[0], seller.coordinates[1])}
                    >
                      GET NAVIGATION ROUTES
                    </Button>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  );
};
