import { useState } from 'react';
import { Car } from '../types.ts';
import { mockCars } from '../data.ts';
import { formatCurrency, downloadCSV } from '../utils.ts';
import { Plus, Search, Filter, Edit2, Trash2, Download } from 'lucide-react';
import { toast } from 'sonner';

import { useLanguage } from '../LanguageContext';

export default function FleetManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const { t, dir } = useLanguage();

  return (
    <div className="space-y-6 pb-10">
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-4 ${dir === 'rtl' ? 'flex-row-reverse text-right' : ''}`}>
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">{t('manageFleet')}</h1>
          <p className="text-slate-500">{t('fleetDesc')}</p>
        </div>
        <div className={`flex gap-3 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
          <button 
            onClick={() => {
              downloadCSV(mockCars, 'flotte_vehicules');
              toast.success(t('exportSuccess'), { description: t('exportSuccessDesc') });
            }}
            className={`bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg font-medium hover:bg-slate-50 transition-colors flex items-center gap-2 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
            <Download className="w-4 h-4" /> {t('exportCsv')}
          </button>
          <button 
            onClick={() => toast.success(t('searchSuccess'), { description: "Le véhicule a bien été enregistré dans le parc." })}
            className={`bg-brand-500 text-brand-900 px-4 py-2 rounded-lg font-bold hover:bg-brand-600 shadow-md shadow-brand-500/10 transition-colors flex items-center gap-2 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
            <Plus className="w-5 h-5" />
            {t('newVehicle')}
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className={`p-4 border-b border-slate-200 flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-50 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
          <div className="relative w-full sm:w-96">
            <Search className={`absolute top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 ${dir === 'rtl' ? 'right-3' : 'left-3'}`} />
            <input 
              type="text" 
              placeholder={t('searchVehicle')} 
              className={`w-full py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-shadow ${dir === 'rtl' ? 'pr-10 pl-4 text-right' : 'pl-10 pr-4 text-left'}`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className={`flex items-center gap-2 text-slate-600 hover:text-slate-900 px-4 py-2 bg-white border border-slate-200 rounded-xl ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
            <Filter className="w-4 h-4" /> {t('filters')}
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className={`w-full text-sm whitespace-nowrap ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>
            <thead className="bg-white border-b border-slate-200 text-slate-500">
              <tr>
                <th className="font-medium p-4">{t('vehicle')}</th>
                <th className="font-medium p-4">{t('category')}</th>
                <th className="font-medium p-4">{t('agencyLoc')}</th>
                <th className="font-medium p-4">{t('priceMax')}</th>
                <th className="font-medium p-4">{t('status')}</th>
                <th className={`font-medium p-4 ${dir === 'rtl' ? 'text-left' : 'text-right'}`}>{t('actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mockCars.filter(c => c.brand.toLowerCase().includes(searchTerm.toLowerCase()) || c.model.toLowerCase().includes(searchTerm.toLowerCase())).map(car => (
                <tr key={car.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4">
                    <div className={`flex items-center gap-3 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
                      <div className="w-12 h-8 rounded bg-slate-100 overflow-hidden shrink-0">
                        <img src={car.image} alt={car.model} className="w-full h-full object-cover" />
                      </div>
                      <div className={dir === 'rtl' ? 'text-right' : ''}>
                        <p className="font-bold text-slate-900">{car.brand} {car.model}</p>
                        <p className="text-xs text-slate-500">{car.year} • {t(car.fuelType.toLowerCase() as any) || car.fuelType}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-slate-600">
                    {t((car.category === 'Économique' ? 'catEconomic' : 
                        car.category === 'Berline' ? 'catSedan' : 
                        car.category === 'SUV' ? 'catSUV' : 
                        car.category === 'Luxe' ? 'catLuxury' : 
                        'catUtility') as any) || car.category}
                  </td>
                  <td className="p-4 text-slate-600">{car.location}</td>
                  <td className="p-4 text-slate-900 font-medium">{formatCurrency(car.pricePerDay)}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium 
                      ${car.status === 'Disponible' ? 'bg-green-100 text-green-700' : 
                        car.status === 'En location' ? 'bg-blue-100 text-blue-700' : 
                        'bg-orange-100 text-orange-700'}`}>
                      {car.status === 'Disponible' ? t('available') : car.status === 'En location' ? t('inRent') : t('maintenance')}
                    </span>
                  </td>
                  <td className={`p-4 ${dir === 'rtl' ? 'text-left' : 'text-right'}`}>
                    <div className={`flex items-center gap-2 ${dir === 'rtl' ? 'justify-start' : 'justify-end'}`}>
                      <button 
                        onClick={() => toast.success("Mise à jour réussie", { description: `Les détails de la ${car.brand} ${car.model} ont été modifiés.` })}
                        className="p-2 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => toast.info("Véhicule retiré", { description: `La ${car.brand} ${car.model} a été retirée de la flotte.` })}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
