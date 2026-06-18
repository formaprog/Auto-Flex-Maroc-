import React, { createContext, useContext, useState, useEffect } from "react";

export type Language = "fr" | "ar";

const fr = {
  appTitle: "Auto Flex Maroc",
  enter: "Entrer dans l'application",
  welcome: "Bienvenue sur Auto Flex",
  heroSubtitle:
    "Des tarifs transparents, un large choix de véhicules et une réservation en ligne en 2 minutes.",
  luxePrestige: "Luxe & Prestige",
  proSpace: "Espace Pro",
  clientSpace: "Espace Client",
  dashboard: "Tableau de bord",
  agencies: "Réseau d'agences",
  fleet: "Flotte Globale",
  tracking: "Suivi (Premium)",
  switchToPro: "Passer en Espace Pro",
  switchToClient: "Passer en Espace Client",
  searchBtn: "Rechercher",
  departure: "Départ",
  return: "Retour",
  locationPlaceholder: "Ville ou Agence de retrait (ex: Casa Aéroport)",
  howItWorks: "Comment ça marche ?",
  step1: "Recherche",
  step1Desc:
    "Trouvez le véhicule qui correspond à vos besoins et à votre budget.",
  step2: "Réservation",
  step2Desc: "Sélectionnez vos dates et options, puis réservez en ligne.",
  step3: "En route",
  step3Desc: "Récupérez votre véhicule en agence et profitez de votre trajet.",
  reserve: "Réserver",
  reserveNow: "Réserver maintenant",
  unavailable: "Indisponible",
  available: "Disponible",
  inRent: "En location",
  maintenance: "Maintenance",
  overview: "Aperçu en temps réel de votre flotte et de vos revenus.",
  allAgencies: "Toutes les agences",
  exportCsv: "Export CSV",
  weeklyRev: "Revenu Hebdomadaire",
  activeRentals: "Locations Actives",
  bookingRate: "Taux de Réservation",
  connectedAgencies: "Agences Connectées",
  revenueStats: "Statistiques des Revenus",
  latestReservations: "Dernières Réservations",
  client: "Client",
  vehicle: "Véhicule",
  dates: "Dates",
  amount: "Montant",
  status: "Statut",
  network: "Réseau d'Agences",
  networkDesc:
    "Gérez vos différentes agences, franchisés ou points de retrait.",
  newAgency: "Ajouter une Agence",
  manageFleet: "Gérer la flotte",
  newVehicle: "Nouveau Véhicule",
  fleetDesc: "Gérez l'ensemble des véhicules de votre parc automobile.",
  searchVehicle: "Rechercher un véhicule (mots-clés, plaque...)",
  filters: "Filtres",
  allCategories: "Toutes catégories",
  allStatuses: "Tous les statuts",
  category: "Catégorie",
  agencyLoc: "Agence / Localisation",
  pricePerDay: "Tarif",
  actions: "Actions",
  edit: "Modifier",
  delete: "Supprimer",
  features: "Caractéristiques",
  seats: "Places",
  gearbox: "Boîte",
  year: "Année",
  fuelType: "Carburant",
  priceMax: "Prix max / jour",
  fillCriteria: "Veuillez remplir les critères",
  fillCriteriaDesc: "Le lieu et les dates de location sont requis.",
  invalidDates: "Dates invalides",
  invalidDatesDesc:
    "La date de retour doit être postérieure à la date de départ.",
  searchSuccess: "Recherche effectuée",
  searchSuccessDesc: "Les véhicules disponibles ont été mis à jour.",
  bookSuccess: "Réservation confirmée",
  bookSuccessDesc: "Votre réservation est validée.",
  availableVehicles: "Véhicules Disponibles",
  availableVehiclesDesc:
    "Sélectionnez la voiture qui correspond à vos besoins.",
  advancedFilters: "Filtres avancés",
  vehicleType: "Type de véhicule",
  maxPricePerDay: "Prix maximum par jour",
  noVehicleFound: "Aucun véhicule trouvé",
  noVehicleFoundDesc:
    "Modifiez vos filtres ou critères de recherche pour voir plus de résultats.",
  resetFilters: "Réinitialiser les filtres",
  perDay: "/jour",
  catAll: "Tous",
  catEconomic: "Économique",
  catSedan: "Berline",
  catSUV: "SUV",
  catLuxury: "Luxe",
  catUtility: "Utilitaire",
  premiumDashboard: "Tableau de Bord Premium",
  apiIntegrations: "API & Intégrations",
  weeklyRevenueTitle: "Revenus de la Semaine",
  weeklyRevenueDesc: "Performance des agences principales",
  recentActivity: "Activité Récente",
  seeAll: "Voir tout",
  justNow: "À l'instant",
  exportSuccess: "Exportation réussie",
  exportSuccessDesc: "Le rapport des réservations a été généré en CSV.",
  Terminée: "Terminée",
  Annulée: "Annulée",
  essence: "Essence",
  diesel: "Diesel",
  hybride: "Hybride",
  electrique: "Électrique",
  Automatique: "Automatique",
  Manuelle: "Manuelle",
  fullName: "Nom complet",
  whatsappNumber: "Numéro WhatsApp",
  confirmReservationWhatsapp: "Confirmer via WhatsApp",
  namePlaceholder: "Ex: Karim Ali",
  whatsappPlaceholder: "+212 6 XX XX XX XX",
  whatsappNotifications: "Notifications WhatsApp",
  whatsappNotificationsDesc: "Gérez les envois automatiques et manuels de messages WhatsApp aux clients.",
  sendPickupReminder: "Rappel de Prise en charge",
  sendPickupReminderDesc: "Envoyer un rappel pour la récupération du véhicule aujourd'hui.",
  sendReturnReminder: "Rappel de Retour",
  sendReturnReminderDesc: "Envoyer un rappel pour restituer le véhicule demain.",
  simulateCancellation: "Simuler Annulation",
  simulateCancellationDesc: "Déclenche une alerte d'annulation (Admin & Client).",
  sendNow: "Envoyer maintenant",
  cancelReservation: "Annuler réservation",
  whatsappSent: "Message WhatsApp envoyé !",
};

const ar: typeof fr = {
  appTitle: "أوتو فليكس المغرب",
  enter: "الدخول للتطبيق",
  welcome: "مرحبا بكم في أوتو فليكس",
  heroSubtitle:
    "أسعار شفافة، مجموعة واسعة من السيارات وحجز عبر الإنترنت في دقيقتين.",
  luxePrestige: "فخامة وهيبة",
  proSpace: "فضاء المحترفين",
  clientSpace: "فضاء الزبائن",
  dashboard: "لوحة القيادة",
  agencies: "شبكة الوكالات",
  fleet: "أسطول السيارات",
  tracking: "التتبع (بريميوم)",
  switchToPro: "الانتقال لفضاء المحترفين",
  switchToClient: "الانتقال لفضاء الزبائن",
  searchBtn: "بحث",
  departure: "المغادرة",
  return: "العودة",
  locationPlaceholder: "مدينة أو وكالة الاستلام (مثال: مطار الدار البيضاء)",
  howItWorks: "كيف يعمل النظام؟",
  step1: "البحث",
  step1Desc: "ابحث عن السيارة التي تناسب احتياجاتك وميزانيتك.",
  step2: "الحجز",
  step2Desc: "حدد التواريخ والخيارات، ثم احجز عبر الإنترنت.",
  step3: "على الطريق",
  step3Desc: "استلم سيارتك من الوكالة واستمتع برحلتك.",
  reserve: "حجز",
  reserveNow: "احجز الآن",
  unavailable: "غير متوفر",
  available: "متاح",
  inRent: "مؤجر",
  maintenance: "صيانة",
  overview: "نظرة عامة في الوقت الفعلي على أسطولك وإيراداتك.",
  allAgencies: "جميع الوكالات",
  exportCsv: "تصدير CSV",
  weeklyRev: "الدخل الأسبوعي",
  activeRentals: "الإيجارات النشطة",
  bookingRate: "معدل الحجز",
  connectedAgencies: "الوكالات المتصلة",
  revenueStats: "إحصائيات الإيرادات",
  latestReservations: "أحدث الحجوزات",
  client: "الزبون",
  vehicle: "السيارة",
  dates: "التواريخ",
  amount: "المبلغ",
  status: "الحالة",
  network: "شبكة الوكالات",
  networkDesc: "إدارة وكالاتك ورخص الامتياز أو نقاط الاستلام.",
  newAgency: "إضافة وكالة",
  manageFleet: "إدارة الأسطول",
  newVehicle: "سيارة جديدة",
  fleetDesc: "إدارة جميع مركبات أسطولك.",
  searchVehicle: "البحث عن سيارة (كلمات رئيسية، لوحة...)",
  filters: "عوامل التصفية",
  allCategories: "جميع الفئات",
  allStatuses: "جميع الحالات",
  category: "الفئة",
  agencyLoc: "الوكالة / الموقع",
  pricePerDay: "السعر",
  actions: "إجراءات",
  edit: "تعديل",
  delete: "حذف",
  features: "المميزات",
  seats: "مقاعد",
  gearbox: "ناقل الحركة",
  year: "سنة",
  fuelType: "وقود",
  priceMax: "السعر الأقصى / يوم",
  fillCriteria: "يرجى ملء المعايير",
  fillCriteriaDesc: "المكان وتواريخ الإيجار مطلوبة.",
  invalidDates: "تواريخ غير صالحة",
  invalidDatesDesc: "يجب أن يكون تاريخ العودة بعد تاريخ المغادرة.",
  searchSuccess: "تم البحث",
  searchSuccessDesc: "تم تحديث السيارات المتاحة.",
  bookSuccess: "تأكيد الحجز",
  bookSuccessDesc: "تم تأكيد حجزك.",
  availableVehicles: "السيارات المتاحة",
  availableVehiclesDesc: "اختر السيارة التي تناسب احتياجاتك.",
  advancedFilters: "عوامل تصفية متقدمة",
  vehicleType: "نوع السيارة",
  maxPricePerDay: "السعر الأقصى في اليوم",
  noVehicleFound: "لم يتم العثور على سيارات",
  noVehicleFoundDesc:
    "قم بتعديل عوامل التصفية أو معايير البحث لرؤية المزيد من النتائج.",
  resetFilters: "إعادة ضبط عوامل التصفية",
  perDay: "/يوم",
  catAll: "الكل",
  catEconomic: "اقتصادية",
  catSedan: "سيدان",
  catSUV: "دفع رباعي",
  catLuxury: "فاخرة",
  catUtility: "نفعية",
  premiumDashboard: "لوحة القيادة بريميوم",
  apiIntegrations: "واجهات وتكامل (API)",
  weeklyRevenueTitle: "إيرادات الأسبوع",
  weeklyRevenueDesc: "أداء الوكالات الرئيسية",
  recentActivity: "النشاط الأخير",
  seeAll: "عرض الكل",
  justNow: "الآن",
  exportSuccess: "تم التصدير بنجاح",
  exportSuccessDesc: "تم إنشاء تقرير الحجوزات بصيغة CSV.",
  Terminée: "مكتملة",
  Annulée: "ملغاة",
  essence: "بنزين",
  diesel: "ديزل",
  hybride: "هجين",
  electrique: "كهربائية",
  Automatique: "أوتوماتيك",
  Manuelle: "يدوي",
  fullName: "الاسم الكامل",
  whatsappNumber: "رقم الواتساب",
  confirmReservationWhatsapp: "تأكيد عبر الواتساب",
  namePlaceholder: "مثال: كريم علي",
  whatsappPlaceholder: "+212 6 XX XX XX XX",
  whatsappNotifications: "إشعارات الواتساب",
  whatsappNotificationsDesc: "إدارة الإرسال التلقائي واليدوي لرسائل الواتساب للزبائن.",
  sendPickupReminder: "تذكير بالاستلام",
  sendPickupReminderDesc: "أرسل تذكيرًا لاستلام السيارة اليوم.",
  sendReturnReminder: "تذكير بالعودة",
  sendReturnReminderDesc: "أرسل تذكيرًا لإعادة السيارة غدًا.",
  simulateCancellation: "محاكاة الإلغاء",
  simulateCancellationDesc: "إصدار تنبيه إلغاء (للمسؤول والزبون).",
  sendNow: "أرسل الآن",
  cancelReservation: "إلغاء الحجز",
  whatsappSent: "تم إرسال رسالة الواتساب!",
};

const dictionaries = { fr, ar };

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: keyof typeof fr) => string;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguage] = useState<Language>("fr");

  useEffect(() => {
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "fr" ? "ar" : "fr"));
  };

  const t = (key: keyof typeof fr): string => {
    return dictionaries[language][key] || key;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        toggleLanguage,
        t,
        dir: language === "ar" ? "rtl" : "ltr",
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context)
    throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
};
