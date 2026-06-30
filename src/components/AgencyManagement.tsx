import { useState, useEffect } from 'react';
import { Building2, Save, MapPin, Phone, MessageCircle, Mail, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { useLanguage } from '../LanguageContext';
import { useAuth } from '../AuthContext';
import { doc, getDoc, updateDoc, writeBatch, collection } from 'firebase/firestore';
import { db } from '../firebase';

export default function AgencyManagement() {
  const { t, dir } = useLanguage();
  const { user, agencyProfile } = useAuth();
  
  const [loading, setLoading] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    whatsapp: '',
    address: '',
    city: ''
  });

  useEffect(() => {
    const fetchProfile = async () => {
      if (user) {
        const docRef = doc(db, 'agencies', user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setFormData({
            name: data.name || '',
            email: data.email || user.email || '',
            phone: data.phone || '',
            whatsapp: data.whatsapp || '',
            address: data.address || '',
            city: data.city || ''
          });
        }
      }
    };
    fetchProfile();
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setLoading(true);
    try {
      const docRef = doc(db, 'agencies', user.uid);
      await updateDoc(docRef, {
        name: formData.name,
        phone: formData.phone,
        whatsapp: formData.whatsapp,
        address: formData.address,
        city: formData.city
      });
      toast.success(t('authSuccess'));
    } catch (err: any) {
      console.error(err);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const generateDemoData = async () => {
    if (!user) return;
    setSeeding(true);
    try {
      const batch = writeBatch(db);
      
      const demoAgencies = [
        { name: 'Auto Flex - Casa Aéroport', city: 'Casablanca', address: 'Aéroport Mohammed V', phone: '+212 522 00 00 01' },
        { name: 'Auto Flex - Casa Centre', city: 'Casablanca', address: 'Bd d\'Anfa, Centre-ville', phone: '+212 522 00 00 02' },
        { name: 'Auto Flex - Kech Menara', city: 'Marrakech', address: 'Aéroport Menara', phone: '+212 524 00 00 01' },
        { name: 'Auto Flex - Rabat Agdal', city: 'Rabat', address: 'Avenue de France, Agdal', phone: '+212 537 00 00 01' },
        { name: 'Auto Flex - Tanger Ville', city: 'Tanger', address: 'Place des Nations Unies', phone: '+212 539 00 00 01' },
        { name: 'Premium Cars Fès', city: 'Fès', address: 'Avenue Hassan II', phone: '+212 535 00 00 01' },
        { name: 'Agadir Drive', city: 'Agadir', address: 'Marina d\'Agadir', phone: '+212 528 00 00 01' },
        { name: 'Oujda Rent', city: 'Oujda', address: 'Boulevard Mohammed V', phone: '+212 536 00 00 01' },
        { name: 'Dakhla Motors', city: 'Dakhla', address: 'Centre ville', phone: '+212 528 00 00 02' },
        { name: 'Essaouira Loc', city: 'Essaouira', address: 'Bab Marrakech', phone: '+212 524 00 00 02' },
      ];

      const carModels = [
        { brand: 'Dacia', model: 'Logan', category: 'Économique', pricePerDay: 250, image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400' },
        { brand: 'Renault', model: 'Clio', category: 'Économique', pricePerDay: 300, image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400' },
        { brand: 'Peugeot', model: '208', category: 'Économique', pricePerDay: 320, image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400' },
        { brand: 'Volkswagen', model: 'Golf', category: 'Berline', pricePerDay: 450, image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400' },
        { brand: 'Hyundai', model: 'Tucson', category: 'SUV', pricePerDay: 600, image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400' },
        { brand: 'Mercedes-Benz', model: 'Classe C', category: 'Luxe', pricePerDay: 1200, image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400' },
        { brand: 'Range Rover', model: 'Evoque', category: 'Luxe', pricePerDay: 1500, image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400' },
        { brand: 'Jeep', model: 'Renegade', category: 'SUV', pricePerDay: 550, image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400' },
      ];

      for (let i = 0; i < demoAgencies.length; i++) {
        const agencyData = demoAgencies[i];
        const agencyId = `demo-agency-${i}`;
        const agencyRef = doc(db, 'agencies', agencyId);
        
        batch.set(agencyRef, {
          ...agencyData,
          email: `contact${i}@${agencyData.name.toLowerCase().replace(/[^a-z]/g, '')}.com`,
          createdAt: new Date().toISOString(),
          isDemo: true
        });

        // Add 5 cars per agency
        for (let j = 0; j < 5; j++) {
          const carRef = doc(collection(db, 'agencies', agencyId, 'cars'));
          const randomModel = carModels[Math.floor(Math.random() * carModels.length)];
          
          batch.set(carRef, {
            ...randomModel,
            year: 2022 + Math.floor(Math.random() * 3),
            seats: 5,
            transmission: Math.random() > 0.5 ? 'Manuelle' : 'Automatique',
            fuelType: Math.random() > 0.5 ? 'Essence' : 'Diesel',
            status: 'Disponible',
            location: agencyData.city
          });
        }
      }
      
      await batch.commit();
      toast.success("10 agences fictives et leurs véhicules ont été générés pour la démo.");
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="space-y-6 pb-10 max-w-3xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">{t('network')}</h1>
          <p className="text-slate-500">{t('networkDesc')}</p>
        </div>
        <button 
          onClick={generateDemoData}
          disabled={seeding}
          className="bg-indigo-50 text-indigo-600 px-4 py-2 rounded-lg font-bold hover:bg-indigo-100 transition-colors flex items-center gap-2">
          <Plus className="w-5 h-5" />
          {seeding ? 'Génération...' : 'Générer Agences Démo'}
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{t('agencyName')}</label>
              <div className="relative">
                <div className={`absolute inset-y-0 ${dir === 'rtl' ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                  <Building2 className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className={`block w-full ${dir === 'rtl' ? 'pr-10' : 'pl-10'} py-2.5 border border-slate-200 rounded-xl focus:ring-brand-500 focus:border-brand-500`}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{t('email')}</label>
              <div className="relative">
                <div className={`absolute inset-y-0 ${dir === 'rtl' ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                  <Mail className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="email"
                  disabled
                  value={formData.email}
                  className={`block w-full ${dir === 'rtl' ? 'pr-10' : 'pl-10'} py-2.5 border border-slate-200 rounded-xl bg-slate-50 text-slate-500`}
                  dir="ltr"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Téléphone</label>
              <div className="relative">
                <div className={`absolute inset-y-0 ${dir === 'rtl' ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                  <Phone className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className={`block w-full ${dir === 'rtl' ? 'pr-10' : 'pl-10'} py-2.5 border border-slate-200 rounded-xl focus:ring-brand-500 focus:border-brand-500`}
                  dir="ltr"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{t('whatsappNumber')}</label>
              <div className="relative">
                <div className={`absolute inset-y-0 ${dir === 'rtl' ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                  <MessageCircle className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
                  placeholder={t('whatsappPlaceholder')}
                  className={`block w-full ${dir === 'rtl' ? 'pr-10' : 'pl-10'} py-2.5 border border-slate-200 rounded-xl focus:ring-brand-500 focus:border-brand-500`}
                  dir="ltr"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Ville</label>
              <div className="relative">
                <div className={`absolute inset-y-0 ${dir === 'rtl' ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                  <MapPin className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                  className={`block w-full ${dir === 'rtl' ? 'pr-10' : 'pl-10'} py-2.5 border border-slate-200 rounded-xl focus:ring-brand-500 focus:border-brand-500`}
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Adresse complète</label>
              <textarea
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                rows={3}
                className="block w-full p-3 border border-slate-200 rounded-xl focus:ring-brand-500 focus:border-brand-500"
              />
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button 
              type="submit"
              disabled={loading}
              className="bg-brand-500 text-brand-900 px-6 py-2.5 rounded-xl font-bold hover:bg-brand-600 shadow-md shadow-brand-500/20 transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <Save className="w-5 h-5" />
              {loading ? '...' : t('newAgency')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
