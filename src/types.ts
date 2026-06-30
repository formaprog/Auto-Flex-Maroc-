export type CarCategory = 'Économique' | 'Berline' | 'SUV' | 'Luxe' | 'Utilitaire';
export type CarStatus = 'Disponible' | 'En location' | 'Maintenance';

export interface Car {
  id: string;
  agencyId?: string;
  brand: string;
  model: string;
  category: CarCategory;
  year: number;
  seats: number;
  transmission: 'Manuelle' | 'Automatique';
  fuelType: 'Essence' | 'Diesel' | 'Électrique' | 'Hybride';
  pricePerDay: number;
  status: CarStatus;
  image: string;
  location: string;
}

export type ReservationStatus = 'En attente' | 'Confirmée' | 'En cours' | 'Terminée' | 'Annulée';

export interface Reservation {
  id: string;
  carId: string;
  userId: string;
  clientName: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: ReservationStatus;
  createdAt: string;
}

export type UserRole = 'client' | 'admin';
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isPremium: boolean;
}
