import { useState, useMemo, useEffect } from "react";
import { Car, CarCategory } from "../types.ts";
import { formatCurrency } from "../utils.ts";
import {
  Calendar,
  MapPin,
  Search,
  Users,
  Car as CarIcon,
  Settings2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  X,
  Info,
  Building2,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { useLanguage } from "../LanguageContext";
import { collectionGroup, onSnapshot, query } from "firebase/firestore";
import { db } from "../firebase";

const CATEGORIES = [
  "Tous",
  "Économique",
  "Berline",
  "SUV",
  "Luxe",
  "Utilitaire",
];

const MOROCCAN_CITIES = [
  "Casablanca", "Rabat", "Marrakech", "Fès", "Tanger", 
  "Agadir", "Meknès", "Oujda", "Kénitra", "Tétouan", 
  "Safi", "Mohammédia", "Khouribga", "El Jadida", "Béni Mellal", 
  "Nador", "Taza", "Settat", "Al Hoceïma", "Ouarzazate"
];

export default function ClientView() {
  const [allCars, setAllCars] = useState<Car[]>([]);
  const [location, setLocation] = useState("");
  const [selectedAgency, setSelectedAgency] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("Tous");
  const [maxPrice, setMaxPrice] = useState<number>(3000);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  const { t, dir } = useLanguage();

  useEffect(() => {
    const q = query(collectionGroup(db, 'cars'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedCars: Car[] = [];
      snapshot.forEach(doc => {
        const agencyId = doc.ref.parent.parent?.id || '';
        fetchedCars.push({ id: doc.id, agencyId, ...doc.data() } as Car);
      });
      setAllCars(fetchedCars);
    });
    return () => unsubscribe();
  }, []);

  const handleLocationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLocation(e.target.value);
    setSelectedAgency("");
  };

  const agencyMapNodes = useMemo(() => {
    if (!location) return [];
    
    // Agencies that actually have cars first
    const realAgencies = allCars
      .filter(car => car.location && car.location.toLowerCase().includes(location.toLowerCase()))
      .map(car => car.location)
      .filter((value, index, self) => self.indexOf(value) === index);

    // If no real agencies, generate some fake ones to fulfill the "placeholder agency locations"
    const agenciesToShow = realAgencies.length > 0 ? realAgencies : [
      `${location} - Centre Ville`,
      `${location} - Gare Centrale`,
      `${location} - Aéroport`
    ];

    return agenciesToShow.map((agencyName, i) => {
        const seed = agencyName.length + i * 13;
        return {
           name: agencyName,
           // keep it within safe bounds (15% to 85% top, 15% to 85% left)
           top: (15 + (seed * 11) % 70) + '%', 
           left: (15 + (seed * 17) % 70) + '%'
        }
    });
  }, [location]);

  const filteredCars = useMemo(() => {
    return allCars.filter((car) => {
      // Disponibilité de base
      if (car.status !== "Disponible" && car.status !== "En location")
        return false;

      // Filtre de recherche par localisation (barre principale)
      if (
        location &&
        !car.location.toLowerCase().includes(location.toLowerCase())
      ) {
        return false;
      }

      // Filtre par agence sélectionnée sur la carte
      if (selectedAgency && car.location !== selectedAgency) {
        return false;
      }

      // Filtre catégorie
      if (selectedCategory !== "Tous" && car.category !== selectedCategory) {
        return false;
      }

      // Filtre prix maximum
      if (car.pricePerDay > maxPrice) {
        return false;
      }

      return true;
    });
  }, [location, selectedCategory, maxPrice]);

  return (
    <div className="flex flex-col gap-8 pb-10">
      {/* Hero Search Section */}
      <section className="relative w-full rounded-3xl overflow-hidden bg-slate-900 text-white p-8 md:p-12 lg:p-16">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=2000"
            alt="Cars"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-display font-bold">
              {t("appTitle")}
            </h1>
            <p className="text-lg text-slate-300">{t("heroSubtitle")}</p>
          </div>

          <div
            className={`bg-white rounded-2xl p-4 flex flex-col md:flex-row gap-4 shadow-xl ${dir === "rtl" ? "md:flex-row-reverse" : ""}`}
          >
            <div
              className={`flex-[1.5] flex items-center px-4 border-b md:border-b-0 ${dir === "rtl" ? "md:border-l" : "md:border-r"} border-slate-200`}
            >
              <MapPin className="text-slate-400 mx-2 shrink-0 w-5 h-5" />
              <select
                className={`w-full text-slate-900 bg-transparent outline-none py-2 text-sm ${dir === "rtl" ? "text-right" : "text-left"}`}
                value={location}
                onChange={handleLocationChange}
              >
                <option value="">{t("locationPlaceholder")}</option>
                {MOROCCAN_CITIES.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
            <div
              className={`flex-[1.5] flex flex-col sm:flex-row items-center border-b md:border-b-0 ${dir === "rtl" ? "md:border-l" : "md:border-r"} border-slate-200 divide-y sm:divide-y-0 sm:divide-x divide-slate-100`}
            >
              <div className="flex-1 flex items-center w-full px-4 py-2 sm:py-0">
                <Calendar className="text-slate-400 mx-2 shrink-0 w-4 h-4" />
                <div className="flex flex-col w-full text-slate-900">
                  <span
                    className={`text-[10px] uppercase font-bold text-slate-400 tracking-wider ${dir === "rtl" ? "text-right" : "text-left"}`}
                  >
                    {t("departure")}
                  </span>
                  <input
                    type="date"
                    className={`w-full text-sm outline-none bg-transparent ${dir === "rtl" ? "text-right" : "text-left"}`}
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex-1 flex items-center w-full px-4 py-2 sm:py-0">
                <Calendar className="text-slate-400 mx-2 shrink-0 w-4 h-4" />
                <div className="flex flex-col w-full text-slate-900">
                  <span
                    className={`text-[10px] uppercase font-bold text-slate-400 tracking-wider ${dir === "rtl" ? "text-right" : "text-left"}`}
                  >
                    {t("return")}
                  </span>
                  <input
                    type="date"
                    className={`w-full text-sm outline-none bg-transparent ${dir === "rtl" ? "text-right" : "text-left"}`}
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <button
              onClick={() => {
                if (!location || !startDate || !endDate) {
                  toast.error(t("fillCriteria"), {
                    description: t("fillCriteriaDesc"),
                  });
                } else if (new Date(startDate) > new Date(endDate)) {
                  toast.error(t("invalidDates"), {
                    description: t("invalidDatesDesc"),
                  });
                } else {
                  toast.success(t("searchSuccess"), {
                    description: t("searchSuccessDesc"),
                  });
                  document.getElementById('vehicles-section')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-brand-500 hover:bg-brand-600 text-brand-900 shadow-lg shadow-brand-500/20 px-8 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
            >
              <Search className="w-5 h-5 shrink-0" />
              <span className="hidden lg:inline">{t("searchBtn")}</span>
            </button>
          </div>
          
          {/* Agency Map Section */}
          <AnimatePresence>
            {location && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                className="w-full relative z-20 overflow-hidden"
              >
                <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 md:p-6 shadow-xl border border-slate-100 relative">
                   <h3 className={`text-lg font-display font-bold text-slate-900 mb-4 ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>
                     {t('selectAgencyIn')} {location}
                   </h3>
                   <div className="w-full h-64 md:h-80 bg-slate-100 rounded-xl relative overflow-hidden border border-slate-200">
                     {/* Generic Map Background */}
                     <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200" alt="Map outline" className="w-full h-full object-cover opacity-30 grayscale pointer-events-none" />
                     
                     {/* Map Points */}
                     {agencyMapNodes.map(agency => (
                        <button 
                          key={agency.name}
                          onClick={() => setSelectedAgency(selectedAgency === agency.name ? "" : agency.name)}
                          className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer z-10"
                          style={{ top: agency.top, left: agency.left }}
                        >
                           <div className={`p-2.5 rounded-full ${selectedAgency === agency.name ? 'bg-brand-500 shadow-lg shadow-brand-500/50 scale-110' : 'bg-slate-800 hover:bg-slate-700 shadow-md'} text-white transition-all`}>
                             <Building2 className="w-5 h-5" />
                           </div>
                           <div className={`mt-2 px-3 py-1.5 bg-white text-slate-900 text-xs font-bold rounded-lg shadow-lg whitespace-nowrap transition-all ${selectedAgency === agency.name ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'} border border-slate-100`}>
                              {agency.name}
                           </div>
                        </button>
                     ))}
                   </div>
                   {selectedAgency && (
                     <div className={`mt-4 text-sm font-medium text-brand-700 bg-brand-50 inline-block px-3 py-1.5 rounded-lg ${dir === 'rtl' ? 'float-right' : 'float-left'}`}>
                       <MapPin className="w-4 h-4 inline-block mr-1" />
                       {selectedAgency}
                     </div>
                   )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

      {/* Featured Cars & Filters */}
      <section id="vehicles-section" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-display font-bold text-slate-900">
              {t("availableVehicles")}
            </h2>
            <p className="text-slate-500 mt-1">{t("availableVehiclesDesc")}</p>
          </div>
          <button
            onClick={() => setIsFiltersOpen(!isFiltersOpen)}
            className={`font-medium flex items-center gap-1 transition-colors ${isFiltersOpen ? "text-brand-700" : "text-brand-600 hover:text-brand-700"}`}
          >
            <Settings2 className="w-4 h-4" />
            {t("advancedFilters")}
            {isFiltersOpen ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
        </div>

        <AnimatePresence>
          {isFiltersOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                {/* Catégorie Filter */}
                <div className="space-y-3">
                  <label
                    className={`text-sm font-bold text-slate-900 ${dir === "rtl" ? "text-right block" : "text-left block"}`}
                  >
                    {t("vehicleType")}
                  </label>
                  <div
                    className={`flex flex-wrap gap-2 ${dir === "rtl" ? "flex-row-reverse" : ""}`}
                  >
                    {CATEGORIES.map((cat) => {
                      const getCatKey = (c: string) => {
                        if (c === "Tous") return "catAll";
                        if (c === "Économique") return "catEconomic";
                        if (c === "Berline") return "catSedan";
                        if (c === "SUV") return "catSUV";
                        if (c === "Luxe") return "catLuxury";
                        return "catUtility";
                      };
                      return (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                            selectedCategory === cat
                              ? "bg-slate-900 text-white"
                              : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                          }`}
                        >
                          {t(getCatKey(cat) as any)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Prix Filter */}
                <div className="space-y-3">
                  <div
                    className={`flex items-center justify-between ${dir === "rtl" ? "flex-row-reverse" : ""}`}
                  >
                    <label className="text-sm font-bold text-slate-900">
                      {t("maxPricePerDay")}
                    </label>
                    <span className="text-brand-600 font-bold">
                      {formatCurrency(maxPrice)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="300"
                    max="5000"
                    step="100"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                    className="w-full accent-brand-600"
                  />
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>300 dh</span>
                    <span>5000 dh</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {filteredCars.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
            <CarIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900">
              {t("noVehicleFound")}
            </h3>
            <p className="text-slate-500 mt-1">{t("noVehicleFoundDesc")}</p>
            <button
              onClick={() => {
                setLocation("");
                setSelectedCategory("Tous");
                setMaxPrice(3000);
              }}
              className="mt-4 text-brand-600 font-medium hover:underline"
            >
              {t("resetFilters")}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCars.map((car, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                key={car.id}
                onClick={() => setSelectedCar(car)}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-brand-500 hover:shadow-lg transition-all group flex flex-col cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={car.image}
                    alt={`${car.brand} ${car.model}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-slate-900 shadow-sm">
                      {t(
                        (car.category === "Économique"
                          ? "catEconomic"
                          : car.category === "Berline"
                            ? "catSedan"
                            : car.category === "SUV"
                              ? "catSUV"
                              : car.category === "Luxe"
                                ? "catLuxury"
                                : "catUtility") as any,
                      )}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        {car.brand}{" "}
                        <span className="font-normal">{car.model}</span>
                      </h3>
                      <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                        <Building2 className="w-3 h-3" /> {car.location}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 p-2 rounded-lg">
                      <Users className="w-4 h-4 text-slate-400" /> {car.seats}{" "}
                      places
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 p-2 rounded-lg">
                      <CarIcon className="w-4 h-4 text-slate-400" />{" "}
                      {t(car.transmission as any) || car.transmission}
                    </div>
                  </div>

                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-brand-600">
                        {formatCurrency(car.pricePerDay)}
                      </span>
                      <span className="text-slate-500 text-sm">
                        {t("perDay")}
                      </span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCar(car);
                      }}
                      disabled={car.status !== "Disponible"}
                      className={`px-4 py-2 rounded-lg font-bold transition-colors ${car.status === "Disponible" ? "bg-brand-900 text-brand-500 hover:bg-black shadow-md shadow-brand-900/10" : "bg-slate-100 text-slate-400 cursor-not-allowed"}`}
                    >
                      {car.status === "Disponible"
                        ? t("reserve")
                        : t("unavailable")}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Car Details Modal */}
      <AnimatePresence>
        {selectedCar && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCar(null)}
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl z-50 flex flex-col max-h-[90vh]"
            >
              <div className="relative h-64 shrink-0 bg-slate-100">
                <img
                  src={selectedCar.image}
                  alt={selectedCar.model}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedCar(null)}
                  className="absolute top-4 right-4 bg-white/50 hover:bg-white backdrop-blur-md p-2 rounded-full text-slate-900 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 md:p-8 flex-1 overflow-y-auto">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-brand-100 text-brand-700 px-3 py-1 rounded-full text-xs font-semibold">
                        {t(
                          (selectedCar.category === "Économique"
                            ? "catEconomic"
                            : selectedCar.category === "Berline"
                              ? "catSedan"
                              : selectedCar.category === "SUV"
                                ? "catSUV"
                                : selectedCar.category === "Luxe"
                                  ? "catLuxury"
                                  : "catUtility") as any,
                        )}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${selectedCar.status === "Disponible" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"}`}
                      >
                        {selectedCar.status === "Disponible"
                          ? t("available")
                          : selectedCar.status === "En location"
                            ? t("inRent")
                            : t("maintenance")}
                      </span>
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900">
                      {selectedCar.brand}{" "}
                      <span className="font-normal">{selectedCar.model}</span>
                    </h2>
                    <p className="text-slate-500 flex items-center gap-1 mt-2 text-sm">
                      <MapPin className="w-4 h-4" /> {selectedCar.location}
                    </p>
                  </div>
                  <div
                    className={`text-left md:text-right ${dir === "rtl" ? "md:text-left" : ""}`}
                  >
                    <span className="text-3xl font-bold text-brand-600">
                      {formatCurrency(selectedCar.pricePerDay)}
                    </span>
                    <span className="text-slate-500 text-sm block">
                      {t("perDay")}
                    </span>
                  </div>
                </div>

                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Info className="w-5 h-5 text-brand-600" /> {t("features")}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                  <div className="bg-slate-50 p-4 rounded-xl text-center">
                    <Users className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                    <span className="block text-sm font-medium text-slate-900">
                      {selectedCar.seats}
                    </span>
                    <span className="text-xs text-slate-500">{t("seats")}</span>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl text-center">
                    <CarIcon className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                    <span className="block text-sm font-medium text-slate-900">
                      {t(selectedCar.transmission as any) ||
                        selectedCar.transmission}
                    </span>
                    <span className="text-xs text-slate-500">
                      {t("gearbox")}
                    </span>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl text-center">
                    <Calendar className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                    <span className="block text-sm font-medium text-slate-900">
                      {selectedCar.year}
                    </span>
                    <span className="text-xs text-slate-500">{t("year")}</span>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl text-center">
                    <CheckCircle2 className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                    <span className="block text-sm font-medium text-slate-900">
                      {t(selectedCar.fuelType.toLowerCase() as any) ||
                        selectedCar.fuelType}
                    </span>
                    <span className="text-xs text-slate-500">
                      {t("fuelType")}
                    </span>
                  </div>
                </div>

                {selectedCar.status === "Disponible" ? (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const formData = new FormData(e.currentTarget);
                      const name = formData.get("name");
                      const whatsapp = formData.get("whatsapp");
                      
                      try {
                        const response = await fetch('/api/reservations', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({
                            name,
                            whatsapp,
                            carId: selectedCar.id,
                            agencyId: selectedCar.agencyId,
                            carBrand: selectedCar.brand,
                            carModel: selectedCar.model,
                            pricePerDay: selectedCar.pricePerDay
                          })
                        });
                        
                        if (response.ok) {
                          toast.success(t("bookSuccess"), {
                            description: t("bookSuccessDesc"),
                          });
                          setSelectedCar(null);
                        } else {
                          const errorData = await response.json().catch(() => ({}));
                          toast.error(`Erreur de réservation: ${errorData.error || response.status}`);
                        }
                      } catch (error: any) {
                        toast.error(`Erreur de connexion: ${error.message}`);
                      }
                    }}
                    className="space-y-4 border-t border-slate-100 pt-6 mt-2"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                      <div>
                        <label
                          className={`block text-sm font-medium text-slate-700 mb-1 ${dir === "rtl" ? "text-right" : "text-left"}`}
                        >
                          {t("fullName")}
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          className={`w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500 ${dir === "rtl" ? "text-right" : "text-left"}`}
                          placeholder={t("namePlaceholder")}
                        />
                      </div>
                      <div>
                        <label
                          className={`block text-sm font-medium text-slate-700 mb-1 ${dir === "rtl" ? "text-right" : "text-left"}`}
                        >
                          {t("whatsappNumber")}
                        </label>
                        <input
                          type="tel"
                          name="whatsapp"
                          required
                          defaultValue="+212"
                          className={`w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500 ${dir === "rtl" ? "text-right" : "text-left"}`}
                          placeholder="+212600000000"
                          dir="ltr"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl font-bold border-2 border-[#25D366] text-white bg-[#25D366] hover:bg-[#128C7E] hover:border-[#128C7E] transition-colors shadow-lg shadow-[#25D366]/20 text-lg"
                    >
                      {t("confirmReservationWhatsapp")}
                    </button>
                  </form>
                ) : (
                  <button
                    disabled
                    className="w-full py-4 mt-2 rounded-xl font-bold text-lg transition-colors bg-slate-100 text-slate-400 cursor-not-allowed"
                  >
                    {t("unavailable")}
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* How it works */}
      <section className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 mt-4 text-center">
        <h2 className="text-2xl font-display font-bold text-slate-900 mb-10">
          {t("howItWorks")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: t("step1"), desc: t("step1Desc") },
            { title: t("step2"), desc: t("step2Desc") },
            { title: t("step3"), desc: t("step3Desc") },
          ].map((step, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold text-xl mb-4">
                {i + 1}
              </div>
              <h3 className="font-bold text-lg mb-2">{step.title}</h3>
              <p className="text-slate-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
