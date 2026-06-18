import { MapPin, Navigation, Signal } from 'lucide-react';
import { mockCars } from '../data.ts';

export default function LiveTracking() {
  const activeCars = mockCars.filter(c => c.status === 'En location');

  return (
    <div className="space-y-6 pb-10 h-[calc(100vh-8rem)] min-h-[600px] flex flex-col">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">Suivi en Temps Réel</h1>
          <p className="text-slate-500">Maintien de la connectivité GPS avec la flotte active (Premium).</p>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
          <Signal className="w-4 h-4 animate-pulse" /> Signal Actif
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1">
        {/* Map Placeholder */}
        <div className="lg:col-span-3 bg-slate-200 rounded-2xl border border-slate-300 relative overflow-hidden flex items-center justify-center min-h-[400px]">
          {/* Decorative Grid for map simulation */}
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
          
          {/* Simulated Markers */}
          <div className="absolute top-1/4 left-1/4 bg-blue-600 text-white p-2 rounded-full shadow-lg shadow-blue-500/50 animate-bounce">
            <CarMarker />
          </div>
          <div className="absolute top-1/2 left-2/3 bg-blue-600 text-white p-2 rounded-full shadow-lg shadow-blue-500/50">
            <CarMarker />
          </div>
          
          <div className="relative z-10 bg-white/80 backdrop-blur p-4 rounded-xl shadow-lg flex flex-col items-center">
            <Navigation className="w-8 h-8 text-brand-600 mb-2" />
            <p className="font-medium text-slate-900 text-center">Intégration Google Maps API</p>
            <p className="text-sm text-slate-500 max-w-[250px] text-center mt-1">L'interface cartographique requiert une clé API valide pour le rendu complet du suivi.</p>
          </div>
        </div>

        {/* Sidebar */}
        <div className="bg-white border border-slate-200 rounded-2xl flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-200 bg-slate-50">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <Navigation className="w-4 h-4 text-brand-600" />
              Véhicules en transit
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            {activeCars.map((car, i) => (
              <div key={i} className="p-3 mb-2 rounded-xl border border-transparent hover:border-brand-200 hover:bg-brand-50 transition-colors cursor-pointer group">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-slate-900">{car.brand} {car.model}</span>
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-500 mb-1">
                  <MapPin className="w-4 h-4 shrink-0 text-slate-400" />
                  <span className="truncate">En route vers Paris - Centre</span>
                </div>
                <div className="flex justify-between items-center text-xs mt-3 text-slate-400">
                  <span>Vitesse: 45 km/h</span>
                  <span>Batterie: 82%</span>
                </div>
              </div>
            ))}
            {activeCars.length === 0 && (
              <div className="p-4 text-center text-slate-500 text-sm">
                Aucun véhicule en transit actuellement.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function CarMarker() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>
  );
}
