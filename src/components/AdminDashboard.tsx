import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import { Reservation, Car } from '../types.ts';
import { mockCars } from '../data.ts';
import { formatCurrency, downloadCSV } from '../utils.ts';
import { TrendingUp, Users, Car as CarIcon, CheckCircle, Clock, AlertTriangle, ArrowUpRight, Download, Building2, ChevronDown, MessageCircle, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { useLanguage } from '../LanguageContext';
import { collection, query, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../AuthContext';

const revenueData = [
  { name: 'Lun', revenue: 12000 },
  { name: 'Mar', revenue: 19000 },
  { name: 'Mer', revenue: 15000 },
  { name: 'Jeu', revenue: 22000 },
  { name: 'Ven', revenue: 35000 },
  { name: 'Sam', revenue: 42000 },
  { name: 'Dim', revenue: 38000 },
];

const monthlyData = [
  { month: 'jan', reservations: 145, revenue: 320000 },
  { month: 'feb', reservations: 162, revenue: 350000 },
  { month: 'mar', reservations: 180, revenue: 410000 },
  { month: 'apr', reservations: 155, revenue: 380000 },
  { month: 'may', reservations: 210, revenue: 480000 },
  { month: 'jun', reservations: 250, revenue: 580000 },
];

const occupancyData = [
  { name: 'Occupé', value: 78, color: '#f59e0b' },
  { name: 'Libre', value: 22, color: '#f1f5f9' },
];

export default function AdminDashboard() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const { t, dir } = useLanguage();
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, 'agencies', user.uid, 'reservations'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const resData: Reservation[] = [];
      snapshot.forEach(doc => {
        resData.push({ id: doc.id, ...doc.data() } as Reservation);
      });
      setReservations(resData);
    });
    return () => unsubscribe();
  }, [user]);

  const activeRentals = reservations.filter(r => r.status === 'En cours').length;
  
  const stats = [
    { title: t('weeklyRev'), value: formatCurrency(183000), icon: <TrendingUp className="text-brand-500" />, trend: "+12.5%" },
    { title: t('activeRentals'), value: activeRentals.toString(), icon: <CarIcon className="text-brand-500" />, trend: "+2" },
    { title: t('bookingRate'), value: "78%", icon: <CheckCircle className="text-brand-500" />, trend: "+5%" },
    { title: "Nouveaux Clients", value: "24", icon: <Users className="text-blue-500" />, trend: "+4" },
  ];

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">{t('premiumDashboard')}</h1>
          <p className="text-slate-500">{t('overview')}</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => {
              downloadCSV(reservations, 'reservations_export');
              toast.success(t('exportSuccess'), { description: t('exportSuccessDesc') });
            }}
            className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg font-medium hover:bg-slate-50 transition-colors flex items-center gap-2">
            <Download className="w-4 h-4 text-slate-400" /> <span className="hidden sm:inline">{t('exportCsv')}</span>
          </button>
          <button className="bg-slate-900 text-white px-4 py-2 rounded-lg font-medium hover:bg-slate-800 transition-colors flex items-center gap-2">
            {t('apiIntegrations')}
          </button>
        </div>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            key={i} 
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-brand-50 rounded-xl">{stat.icon}</div>
              <span className={`text-sm font-medium flex items-center ${stat.trend.startsWith('+') ? 'text-green-600' : 'text-orange-600'}`}>
                {stat.trend} <ArrowUpRight className="w-3 h-3 ml-1" />
              </span>
            </div>
            <h3 className="text-slate-500 text-sm font-medium">{stat.title}</h3>
            <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className={`flex items-center justify-between mb-6 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
            <div>
              <h2 className={`text-lg font-bold text-slate-900 ${dir === 'rtl' ? 'text-right' : ''}`}>{t('weeklyRevenueTitle')}</h2>
              <p className={`text-slate-500 text-sm ${dir === 'rtl' ? 'text-right' : ''}`}>{t('weeklyRevenueDesc')}</p>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} tickFormatter={(v) => `${v} dh`} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '0.5rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="revenue" fill="#d4af37" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col">
          <div className={`flex items-center justify-between mb-6 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
            <h2 className="text-lg font-bold text-slate-900">{t('recentActivity')}</h2>
            <button className="text-brand-600 text-sm font-medium hover:underline">{t('seeAll')}</button>
          </div>
          <div className="flex-1 overflow-y-auto pr-2 space-y-4">
            {reservations.map(res => {
              // we don't have all cars fetched here unless we fetch them, just use name for now
              return (
                <div key={res.id} className={`flex items-start gap-4 p-3 hover:bg-slate-50 rounded-xl transition-colors ${dir === 'rtl' ? 'flex-row-reverse text-right' : ''}`}>
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5 text-slate-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">{res.clientName}</p>
                    <p className="text-xs text-slate-500 truncate">
                      {res.status === 'En cours' ? t('inRent') : t(res.status as any)}
                    </p>
                  </div>
                  <div className={`shrink-0 ${dir === 'rtl' ? 'text-left' : 'text-right'}`}>
                    <p className="text-sm font-bold text-slate-900">{formatCurrency(res.totalPrice)}</p>
                    <p className="text-xs text-slate-400">{new Date(res.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              );
            })}
            {reservations.length === 0 && (
              <p className="text-sm text-slate-500 text-center py-4">Aucune réservation récente</p>
            )}
          </div>
        </div>
      </div>

      {/* Statistiques de Réservation Panel */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col">
        <div className={`flex items-center justify-between mb-6 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
          <div>
            <h2 className="text-lg font-bold text-slate-900">{t('reservationStatsTitle')}</h2>
            <p className="text-slate-500 text-sm mt-1">{t('reservationStatsDesc')}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 border border-slate-100 rounded-xl bg-slate-50">
            <h3 className="font-bold text-slate-900 mb-4 text-sm">{t('totalReservations')}</h3>
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyData}>
                  <defs>
                    <linearGradient id="colorRes" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="month" tickFormatter={(m) => t(m as any)} axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{borderRadius: '0.5rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                  />
                  <Area type="monotone" dataKey="reservations" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRes)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="p-4 border border-slate-100 rounded-xl bg-slate-50">
            <h3 className="font-bold text-slate-900 mb-4 text-sm">{t('monthlyRevenue')}</h3>
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="month" tickFormatter={(m) => t(m as any)} axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(v) => `${v/1000}k`} />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{borderRadius: '0.5rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                  />
                  <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="p-4 border border-slate-100 rounded-xl bg-slate-50 flex flex-col justify-between">
            <h3 className="font-bold text-slate-900 mb-4 text-sm">{t('fleetOccupancyRate')}</h3>
            <div className="h-[150px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={occupancyData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                  >
                    {occupancyData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{borderRadius: '0.5rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                    formatter={(value: number, name: string) => [value + '%', name === 'Occupé' ? t('occupied') : t('free')]}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none flex-col">
                <span className="text-2xl font-black text-brand-500">78%</span>
              </div>
            </div>
            <div className="mt-4 flex justify-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-brand-500"></div>
                <span className="text-sm font-medium text-slate-700">{t('occupied')}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                <span className="text-sm font-medium text-slate-700">{t('free')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Notifications Panel */}
      <div className="bg-white border border-[#25D366]/20 rounded-2xl p-6 shadow-sm flex flex-col">
          <div className={`flex items-center justify-between mb-6 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-[#25D366]" /> 
                {t('whatsappNotifications')}
              </h2>
              <p className="text-slate-500 text-sm mt-1">{t('whatsappNotificationsDesc')}</p>
            </div>
            <span className="px-3 py-1 bg-[#25D366]/10 text-[#25D366] text-xs font-bold rounded-full">Automated & Manual</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 border border-slate-100 rounded-xl bg-slate-50">
              <h3 className="font-bold text-slate-900 mb-2 text-sm">{t('sendPickupReminder')}</h3>
              <p className="text-xs text-slate-500 mb-4">{t('sendPickupReminderDesc')}</p>
              <button 
                onClick={async () => {
                  try {
                    await fetch('/api/notify/pickup', {
                      method: 'POST',
                      headers: {'Content-Type': 'application/json'},
                      body: JSON.stringify({ whatsapp: '+212600000000', name: 'Client Demo', carBrand: 'Renault', carModel: 'Clio' })
                    });
                    toast.success(t('whatsappSent'));
                  } catch (e) { toast.error("Error"); }
                }}
                className="w-full flex items-center justify-center gap-2 bg-white border border-slate-200 hover:border-[#25D366] text-slate-700 hover:text-[#25D366] px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                <Send className="w-4 h-4" /> {t('sendNow')}
              </button>
            </div>

            <div className="p-4 border border-slate-100 rounded-xl bg-slate-50">
              <h3 className="font-bold text-slate-900 mb-2 text-sm">{t('sendReturnReminder')}</h3>
              <p className="text-xs text-slate-500 mb-4">{t('sendReturnReminderDesc')}</p>
              <button 
                onClick={async () => {
                  try {
                    await fetch('/api/notify/return', {
                      method: 'POST',
                      headers: {'Content-Type': 'application/json'},
                      body: JSON.stringify({ whatsapp: '+212600000000', name: 'Client Demo', carBrand: 'Renault', carModel: 'Clio' })
                    });
                    toast.success(t('whatsappSent'));
                  } catch (e) { toast.error("Error"); }
                }}
                className="w-full flex items-center justify-center gap-2 bg-white border border-slate-200 hover:border-[#25D366] text-slate-700 hover:text-[#25D366] px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                <Send className="w-4 h-4" /> {t('sendNow')}
              </button>
            </div>

            <div className="p-4 border border-slate-100 rounded-xl bg-slate-50">
              <h3 className="font-bold text-slate-900 mb-2 text-sm">{t('simulateCancellation')}</h3>
              <p className="text-xs text-slate-500 mb-4">{t('simulateCancellationDesc')}</p>
              <button 
                onClick={async () => {
                  try {
                    await fetch('/api/reservations/test-123/cancel', {
                      method: 'POST',
                    });
                    toast.success(t('whatsappSent'));
                  } catch (e) { toast.error("Error"); }
                }}
                className="w-full flex items-center justify-center gap-2 bg-white border border-slate-200 hover:border-red-500 text-slate-700 hover:text-red-500 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                <AlertTriangle className="w-4 h-4" /> {t('cancelReservation')}
              </button>
            </div>
          </div>
      </div>
    </div>
  );
}
