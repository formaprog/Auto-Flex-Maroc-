import { useState, useEffect } from 'react';
import ClientView from './components/ClientView.tsx';
import AdminDashboard from './components/AdminDashboard.tsx';
import FleetManagement from './components/FleetManagement.tsx';
import LiveTracking from './components/LiveTracking.tsx';
import AgencyManagement from './components/AgencyManagement.tsx';
import AuthModal from './components/AuthModal.tsx';
import { CarFront, LayoutDashboard, Car, Map, Settings, Menu, X, ArrowRightLeft, Building2, Globe, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from './LanguageContext';
import { playCarEngineSound } from './audio';
import redCarFront from './assets/images/red_clio_car_1781762646971.jpg';
import { useAuth } from './AuthContext';

type ViewType = 'client' | 'admin_dashboard' | 'admin_agencies' | 'admin_fleet' | 'admin_tracking';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('client');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const { language, setLanguage, t, dir } = useLanguage();
  const { user, agencyProfile, logout } = useAuth();

  useEffect(() => {
    const img = new Image();
    img.src = redCarFront;
    img.onload = () => setImageLoaded(true);
  }, []);

  useEffect(() => {
    if (user && isAdminMode) {
      setCurrentView('admin_dashboard');
    }
    if (!user && isAdminMode) {
      setIsAdminMode(false);
      setCurrentView('client');
    }
  }, [user]);

  const handleEnter = () => {
    playCarEngineSound();
    setHasEntered(true);
  };

  const toggleAdminMode = () => {
    if (!isAdminMode) {
      if (user) {
        setIsAdminMode(true);
        setCurrentView('admin_dashboard');
      } else {
        setShowAuthModal(true);
      }
      setIsMobileMenuOpen(false);
    } else {
      setIsAdminMode(false);
      setCurrentView('client');
      setIsMobileMenuOpen(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setIsAdminMode(false);
    setCurrentView('client');
  };

  const navItems = isAdminMode ? [
    { id: 'admin_dashboard', label: t('dashboard'), icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'admin_agencies', label: t('agencies'), icon: <Building2 className="w-5 h-5" /> },
    { id: 'admin_fleet', label: t('fleet'), icon: <Car className="w-5 h-5" /> },
    { id: 'admin_tracking', label: t('tracking'), icon: <Map className="w-5 h-5" /> },
  ] : [
    { id: 'client', label: t('findVehicle'), icon: <SearchIcon className="w-5 h-5" /> },
  ];

  return (
    <>
      <AnimatePresence>
        {!hasEntered && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-50 bg-brand-900 flex flex-col items-center justify-center p-4 text-center overflow-hidden"
          >
            {/* Entry Screen Language Buttons */}
            <div className={`absolute top-4 ${dir === 'rtl' ? 'left-4' : 'right-4'} z-20 flex bg-white/10 backdrop-blur-md rounded-full p-1`}>
              <button onClick={() => setLanguage('fr')} className={`w-10 h-10 rounded-full font-black text-sm flex items-center justify-center transition-all ${language === 'fr' ? 'bg-brand-500 text-brand-900 shadow-lg' : 'text-white hover:bg-white/20'}`}>FR</button>
              <button onClick={() => setLanguage('ar')} className={`w-10 h-10 rounded-full font-black text-sm flex items-center justify-center transition-all ${language === 'ar' ? 'bg-brand-500 text-brand-900 shadow-lg' : 'text-white hover:bg-white/20'}`}>AR</button>
              <button onClick={() => setLanguage('en')} className={`w-10 h-10 rounded-full font-black text-sm flex items-center justify-center transition-all ${language === 'en' ? 'bg-brand-500 text-brand-900 shadow-lg' : 'text-white hover:bg-white/20'}`}>EN</button>
            </div>
            
            <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80')] bg-cover bg-center"></div>
            {imageLoaded ? (
              <>
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="relative z-10 bg-white rounded-full mb-8 shadow-2xl shadow-brand-500/20 overflow-hidden w-56 h-56 md:w-72 md:h-72 flex items-center justify-center border-4 border-white"
                >
                  <img 
                    src={redCarFront}
                    alt="Voiture rouge" 
                    className="w-full h-full object-cover scale-[1.25] object-center" 
                  />
                </motion.div>
                <motion.h1 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="relative z-10 text-4xl md:text-5xl font-display font-bold text-brand-500 mb-2"
                >
                  {t('welcome')}
                </motion.h1>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="relative z-10 text-brand-100/70 mb-12 text-lg"
                >
                  {t('luxePrestige')}
                </motion.p>
                <motion.button
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  onClick={handleEnter}
                  className="relative z-10 bg-brand-500 hover:bg-brand-600 text-brand-900 px-10 py-5 rounded-full font-bold text-xl shadow-lg shadow-brand-500/30 transition-all hover:scale-105 active:scale-95"
                >
                  {t('enter')}
                </motion.button>
              </>
            ) : (
              <div className="relative z-10 flex items-center justify-center h-64">
                <div className="w-10 h-10 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => {
          setShowAuthModal(false);
          if (user) {
            setIsAdminMode(true);
            setCurrentView('admin_dashboard');
          }
        }} 
      />

      <div className={`min-h-screen bg-slate-50 flex font-sans ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
        {/* Desktop Sidebar */}
        <aside className={`hidden md:flex flex-col w-64 bg-white ${dir === 'rtl' ? 'border-l left-auto right-0' : 'border-r'} border-slate-200 fixed h-full z-20`}>
          <div className="p-6 flex items-center gap-3">
            <div className="bg-brand-900 text-brand-500 p-2 rounded-xl">
              <CarFront className="w-6 h-6" />
            </div>
            <span className="text-xl font-display font-bold tracking-tight text-slate-900">{t('appTitle')}</span>
          </div>
          
          <nav className="flex-1 px-4 space-y-2 mt-4">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-4 text-left">
              {isAdminMode ? t('proSpace') : t('clientSpace')}
            </div>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id as ViewType)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  currentView === item.id 
                    ? 'bg-brand-900 text-brand-500 shadow-md shadow-brand-900/10' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-200 space-y-2">
            {user && isAdminMode && (
              <div className="px-4 py-2 mb-2 bg-slate-50 rounded-xl">
                <p className="text-xs text-slate-500 font-medium">Connecté en tant que</p>
                <p className="text-sm font-bold text-slate-900 truncate">{agencyProfile?.name || user.email}</p>
              </div>
            )}
            <button 
              onClick={toggleAdminMode}
              className="w-full flex items-center justify-between px-4 py-3 bg-brand-500 text-brand-900 rounded-xl text-sm font-bold hover:bg-brand-600 transition-colors"
            >
              <span className="flex items-center gap-2">
                <ArrowRightLeft className="w-4 h-4" />
                {isAdminMode ? t('switchToClient') : t('switchToPro')}
              </span>
            </button>
            {user && isAdminMode && (
              <button 
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-50 text-red-600 rounded-xl text-sm font-bold hover:bg-red-100 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Déconnexion
              </button>
            )}
          </div>
        </aside>

        {/* Mobile Header */}
        <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 z-40">
          <div className="flex items-center gap-2">
            <div className="bg-brand-900 text-brand-500 p-1.5 rounded-lg">
              <CarFront className="w-5 h-5" />
            </div>
            <span className="text-lg font-display font-bold text-slate-900 truncate max-w-[140px]">{t('appTitle')}</span>
          </div>
          <div className="flex items-center gap-1">
            <div className={`flex items-center bg-slate-100 rounded-full p-1 mx-1 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
               <button 
                onClick={() => setLanguage('fr')}
                className={`flex items-center justify-center w-8 h-8 rounded-full transition-colors font-black text-xs ${language === 'fr' ? 'bg-white shadow-sm text-brand-900' : 'text-slate-500 hover:text-slate-900'}`}
              >
                FR
              </button>
              <button 
                onClick={() => setLanguage('ar')}
                className={`flex items-center justify-center w-8 h-8 rounded-full transition-colors font-black text-xs ${language === 'ar' ? 'bg-white shadow-sm text-brand-900' : 'text-slate-500 hover:text-slate-900'}`}
              >
                AR
              </button>
              <button 
                onClick={() => setLanguage('en')}
                className={`flex items-center justify-center w-8 h-8 rounded-full transition-colors font-black text-xs ${language === 'en' ? 'bg-white shadow-sm text-brand-900' : 'text-slate-500 hover:text-slate-900'}`}
              >
                EN
              </button>
            </div>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-600">
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden fixed top-16 left-0 right-0 bg-white border-b border-slate-200 p-4 z-30 shadow-lg"
            >
              <nav className="space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentView(item.id as ViewType);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${
                      currentView === item.id ? 'bg-brand-900 text-brand-500' : 'text-slate-600'
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                ))}
              </nav>
              <div className="mt-4 pt-4 border-t border-slate-200 space-y-2">
                <button 
                  onClick={toggleAdminMode}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-brand-500 text-brand-900 rounded-xl text-sm font-bold"
                >
                  <ArrowRightLeft className="w-4 h-4" />
                  {isAdminMode ? t('switchToClient') : t('switchToPro')}
                </button>
                {user && isAdminMode && (
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-50 text-red-600 rounded-xl text-sm font-bold"
                  >
                    <LogOut className="w-4 h-4" />
                    Déconnexion
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

          {/* Main Content Area */}
        <main className={`flex-1 ${dir === 'rtl' ? 'md:mr-64 md:ml-0' : 'md:ml-64'} pt-20 md:pt-6 px-4 md:px-8 max-w-7xl mx-auto w-full relative`}>
          {/* Language Toggle Buttons (Desktop Only) */}
          <div className={`hidden md:flex fixed top-4 ${dir === 'rtl' ? 'left-4' : 'right-4'} md:absolute md:top-6 z-40 items-center bg-white shadow-xl shadow-slate-200/50 border border-slate-100 rounded-full p-1`}>
            <button 
              onClick={() => setLanguage('fr')}
              className={`flex items-center justify-center w-10 h-10 rounded-full transition-all font-black text-sm ${language === 'fr' ? 'bg-brand-50 text-brand-900 shadow-sm' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'}`}
            >
              FR
            </button>
            <button 
              onClick={() => setLanguage('ar')}
              className={`flex items-center justify-center w-10 h-10 rounded-full transition-all font-black text-sm ${language === 'ar' ? 'bg-brand-50 text-brand-900 shadow-sm' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'}`}
            >
              AR
            </button>
            <button 
              onClick={() => setLanguage('en')}
              className={`flex items-center justify-center w-10 h-10 rounded-full transition-all font-black text-sm ${language === 'en' ? 'bg-brand-50 text-brand-900 shadow-sm' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'}`}
            >
              EN
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {currentView === 'client' && <ClientView />}
              {currentView === 'admin_dashboard' && <AdminDashboard />}
              {currentView === 'admin_agencies' && <AgencyManagement />}
              {currentView === 'admin_fleet' && <FleetManagement />}
              {currentView === 'admin_tracking' && <LiveTracking />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </>
  );
}

function SearchIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
    </svg>
  );
}
