import { Car, Reservation } from './types.ts';

export const mockCars: Car[] = [
  {
    id: 'c1',
    brand: 'Renault',
    model: 'Clio',
    category: 'Économique',
    year: 2023,
    seats: 5,
    transmission: 'Manuelle',
    fuelType: 'Essence',
    pricePerDay: 350,
    status: 'Disponible',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400',
    location: 'Casablanca - Aéroport Mohammed V'
  },
  {
    id: 'c2',
    brand: 'Tesla',
    model: 'Model 3',
    category: 'Berline',
    year: 2024,
    seats: 5,
    transmission: 'Automatique',
    fuelType: 'Électrique',
    pricePerDay: 1200,
    status: 'En location',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=400',
    location: 'Casablanca - Centre'
  },
  {
    id: 'c3',
    brand: 'Peugeot',
    model: '3008',
    category: 'SUV',
    year: 2023,
    seats: 5,
    transmission: 'Automatique',
    fuelType: 'Hybride',
    pricePerDay: 700,
    status: 'Disponible',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=400',
    location: 'Marrakech - Aéroport Menara'
  },
  {
    id: 'c4',
    brand: 'Mercedes',
    model: 'Classe S',
    category: 'Luxe',
    year: 2024,
    seats: 5,
    transmission: 'Automatique',
    fuelType: 'Hybride',
    pricePerDay: 2500,
    status: 'Disponible',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=400',
    location: 'Rabat - Agdal'
  },
  {
    id: 'c5',
    brand: 'Fiat',
    model: 'Ducato',
    category: 'Utilitaire',
    year: 2022,
    seats: 3,
    transmission: 'Manuelle',
    fuelType: 'Diesel',
    pricePerDay: 500,
    status: 'Maintenance',
    image: 'https://images.unsplash.com/photo-1563720760447-fdcd43f8a0b0?auto=format&fit=crop&q=80&w=400',
    location: 'Tanger - Ville'
  }
];

export const mockReservations: Reservation[] = [
  {
    id: 'r1',
    carId: 'c2',
    userId: 'u1',
    clientName: 'Jean Dupont',
    startDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    totalPrice: 6000,
    status: 'En cours',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'r2',
    carId: 'c1',
    userId: 'u2',
    clientName: 'Marie Martin',
    startDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    totalPrice: 1750,
    status: 'Confirmée',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  }
];
