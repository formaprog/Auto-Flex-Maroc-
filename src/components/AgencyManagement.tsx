import { Building2, Plus, Edit2, Trash2, MapPin, Phone, Car } from 'lucide-react';
import { toast } from 'sonner';

const mockAgencies = [
  { id: 'a1', name: 'Auto Flex - Casa Aéroport', city: 'Casablanca', address: 'Aéroport Mohammed V, Terminal 1', phone: '+212 522 00 00 01', fleetSize: 45, status: 'Active' },
  { id: 'a2', name: 'Auto Flex - Casa Centre', city: 'Casablanca', address: 'Bd d\'Anfa, Centre-ville', phone: '+212 522 00 00 02', fleetSize: 22, status: 'Active' },
  { id: 'a3', name: 'Auto Flex - Kech Menara', city: 'Marrakech', address: 'Aéroport Menara', phone: '+212 524 00 00 01', fleetSize: 60, status: 'Active' },
  { id: 'a4', name: 'Auto Flex - Rabat Agdal', city: 'Rabat', address: 'Avenue de France, Agdal', phone: '+212 537 00 00 01', fleetSize: 18, status: 'Active' },
  { id: 'a5', name: 'Auto Flex - Tanger Ville', city: 'Tanger', address: 'Place des Nations Unies', phone: '+212 539 00 00 01', fleetSize: 25, status: 'Inactive' },
];

export default function AgencyManagement() {
  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">Réseau d'Agences</h1>
          <p className="text-slate-500">Gérez vos différentes agences, franchisés ou points de retrait.</p>
        </div>
        <button 
          onClick={() => toast.success("Nouvelle agence", { description: "Le formulaire de création d'agence a été ouvert." })}
          className="bg-brand-500 text-brand-900 px-4 py-2 rounded-lg font-bold hover:bg-brand-600 shadow-md shadow-brand-500/10 transition-colors flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Ajouter une Agence
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockAgencies.map((agency) => (
          <div key={agency.id} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-brand-50 text-brand-600 rounded-xl">
                <Building2 className="w-6 h-6" />
              </div>
              <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${agency.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
                {agency.status}
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">{agency.name}</h3>
            <div className="space-y-2 mt-4 text-sm text-slate-600">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                <span>{agency.address}<br/>{agency.city}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{agency.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Car className="w-4 h-4 text-slate-400 shrink-0" />
                <span><strong className="text-slate-900">{agency.fleetSize}</strong> véhicules rattachés</span>
              </div>
            </div>
            <div className="flex gap-2 mt-6 pt-4 border-t border-slate-100">
              <button 
                onClick={() => toast.info("Redirection", { description: `Affichage de la flotte pour l'agence ${agency.name}.` })}
                className="flex-1 text-center py-2 text-sm font-medium text-slate-600 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors border border-slate-200">
                Gérer la flotte
              </button>
              <button 
                onClick={() => toast.info("Modification", { description: "Ouverture des paramètres de l'agence." })}
                className="px-3 py-2 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors border border-slate-200">
                <Edit2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
