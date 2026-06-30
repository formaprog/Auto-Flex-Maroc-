import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Car } from '../types.ts';
import { useLanguage } from '../LanguageContext';

interface CarModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (car: Partial<Car>) => void;
  car?: Car | null;
}

export default function CarModal({ isOpen, onClose, onSave, car }: CarModalProps) {
  const { t, dir } = useLanguage();
  
  const [formData, setFormData] = useState<Partial<Car>>({
    brand: '',
    model: '',
    category: 'Économique',
    year: new Date().getFullYear(),
    seats: 5,
    transmission: 'Manuelle',
    fuelType: 'Essence',
    pricePerDay: 300,
    status: 'Disponible',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400',
    location: ''
  });

  useEffect(() => {
    if (car) {
      setFormData(car);
    } else {
      setFormData({
        brand: '',
        model: '',
        category: 'Économique',
        year: new Date().getFullYear(),
        seats: 5,
        transmission: 'Manuelle',
        fuelType: 'Essence',
        pricePerDay: 300,
        status: 'Disponible',
        image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400',
        location: ''
      });
    }
  }, [car, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden relative max-h-[90vh] overflow-y-auto">
        <div className={`p-6 border-b border-slate-100 flex justify-between items-center ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
          <h2 className="text-xl font-bold text-slate-900">
            {car ? t('edit') || 'Modifier' : t('newVehicle')}
          </h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Marque</label>
              <input type="text" required value={formData.brand} onChange={(e) => setFormData({...formData, brand: e.target.value})} className="block w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-brand-500 focus:border-brand-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Modèle</label>
              <input type="text" required value={formData.model} onChange={(e) => setFormData({...formData, model: e.target.value})} className="block w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-brand-500 focus:border-brand-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Catégorie</label>
              <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="block w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-brand-500 focus:border-brand-500">
                <option value="Économique">Économique</option>
                <option value="Berline">Berline</option>
                <option value="SUV">SUV</option>
                <option value="Luxe">Luxe</option>
                <option value="Utilitaires">Utilitaires</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Année</label>
              <input type="number" required value={formData.year} onChange={(e) => setFormData({...formData, year: parseInt(e.target.value)})} className="block w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-brand-500 focus:border-brand-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Prix par jour (DH)</label>
              <input type="number" required value={formData.pricePerDay} onChange={(e) => setFormData({...formData, pricePerDay: parseInt(e.target.value)})} className="block w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-brand-500 focus:border-brand-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Statut</label>
              <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value as any})} className="block w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-brand-500 focus:border-brand-500">
                <option value="Disponible">Disponible</option>
                <option value="En location">En location</option>
                <option value="En maintenance">En maintenance</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Image URL</label>
              <input type="url" required value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} className="block w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-brand-500 focus:border-brand-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Localisation (Agence)</label>
              <input type="text" required value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} className="block w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-brand-500 focus:border-brand-500" />
            </div>
          </div>
          <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
            <button type="button" onClick={onClose} className="px-6 py-2 text-slate-600 font-medium hover:bg-slate-50 rounded-xl transition-colors">Annuler</button>
            <button type="submit" className="px-6 py-2 bg-brand-500 text-brand-900 font-bold rounded-xl hover:bg-brand-600 transition-colors shadow-md shadow-brand-500/20">Enregistrer</button>
          </div>
        </form>
      </div>
    </div>
  );
}
