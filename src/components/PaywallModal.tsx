import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Lock, Shield, Banknote, CreditCard, Wallet, AlertCircle } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useState } from 'react';

interface PaywallModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function PaywallModal({ isOpen, onClose, onSuccess }: PaywallModalProps) {
  const { t, dir } = useLanguage();
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('monthly');
  const [showPayment, setShowPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'cmi' | 'virement' | 'especes' | 'wafacash' | 'cashplus'>('cmi');

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          onClick={onClose}
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className={`relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden ${dir === 'rtl' ? 'text-right' : 'text-left'}`}
        >
          <button
            onClick={onClose}
            className={`absolute top-4 ${dir === 'rtl' ? 'left-4' : 'right-4'} p-2 text-slate-400 hover:text-slate-600 bg-slate-100 rounded-full z-10 transition-colors`}
          >
            <X className="w-5 h-5" />
          </button>

          {!showPayment ? (
            <div className={`p-8 md:p-10 flex flex-col md:flex-row gap-8 ${dir === 'rtl' ? 'md:flex-row-reverse' : ''}`}>
              <div className="flex-1 space-y-6">
                <div>
                  <div className={`inline-flex items-center gap-1.5 px-3 py-1 bg-brand-100 text-brand-700 font-bold text-xs rounded-full mb-4 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
                    <Lock className="w-3.5 h-3.5" /> {t('proSpaceLocked')}
                  </div>
                  <h2 className="text-3xl font-display font-bold text-slate-900 mb-2">{t('upgradeToPro')}</h2>
                  <p className="text-slate-500">{t('upgradeToProDesc')}</p>
                </div>

                <ul className="space-y-3">
                  {[t('proFeature1'), t('proFeature2'), t('proFeature3'), t('proFeature4')].map((feature, idx) => (
                    <li key={idx} className={`flex items-start gap-3 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
                      <div className="flex-shrink-0 mt-0.5 w-5 h-5 rounded bg-green-100 text-green-600 flex items-center justify-center">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-sm font-medium text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="w-full md:w-64 space-y-4">
                <div 
                  onClick={() => setSelectedPlan('monthly')}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${selectedPlan === 'monthly' ? 'border-brand-500 bg-brand-50' : 'border-slate-100 bg-white hover:border-brand-200'}`}
                >
                  <div className="text-sm font-bold text-slate-500 mb-1">{t('monthlyPlan')}</div>
                  <div className="text-3xl font-display font-black text-slate-900">499 <span className="text-sm font-medium text-slate-500">MAD</span></div>
                </div>

                <div 
                  onClick={() => setSelectedPlan('yearly')}
                  className={`relative p-4 rounded-2xl border-2 cursor-pointer transition-all ${selectedPlan === 'yearly' ? 'border-brand-500 bg-brand-50' : 'border-slate-100 bg-white hover:border-brand-200'}`}
                >
                  <div className={`absolute -top-3 ${dir === 'rtl' ? 'left-4' : 'right-4'} px-2 py-0.5 bg-green-500 text-white text-[10px] font-bold rounded-full uppercase tracking-wider`}>
                    {t('save20')}
                  </div>
                  <div className="text-sm font-bold text-slate-500 mb-1">{t('yearlyPlan')}</div>
                  <div className="text-3xl font-display font-black text-slate-900">4790 <span className="text-sm font-medium text-slate-500">MAD</span></div>
                </div>

                <button 
                  onClick={() => setShowPayment(true)}
                  className="w-full py-4 mt-2 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-xl shadow-slate-900/10 flex items-center justify-center gap-2"
                >
                  <Shield className="w-4 h-4 text-brand-400" />
                  {t('continueToPayment')}
                </button>
              </div>
            </div>
          ) : (
            <div className="p-8 md:p-10">
              <h2 className="text-2xl font-display font-bold text-slate-900 mb-6">{t('selectPaymentMethod')}</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <button 
                  onClick={() => setPaymentMethod('cmi')}
                  className={`flex flex-col items-center justify-center p-4 border-2 rounded-xl gap-2 transition-all ${paymentMethod === 'cmi' ? 'border-brand-500 bg-brand-50' : 'border-slate-100 hover:border-brand-200'}`}
                >
                  <CreditCard className={`w-8 h-8 ${paymentMethod === 'cmi' ? 'text-brand-600' : 'text-slate-400'}`} />
                  <span className="font-bold text-slate-700">Carte Bancaire (CMI)</span>
                </button>
                
                <button 
                  onClick={() => setPaymentMethod('virement')}
                  className={`flex flex-col items-center justify-center p-4 border-2 rounded-xl gap-2 transition-all ${paymentMethod === 'virement' ? 'border-brand-500 bg-brand-50' : 'border-slate-100 hover:border-brand-200'}`}
                >
                  <Banknote className={`w-8 h-8 ${paymentMethod === 'virement' ? 'text-brand-600' : 'text-slate-400'}`} />
                  <span className="font-bold text-slate-700">Virement Bancaire</span>
                </button>
                
                <button 
                  onClick={() => setPaymentMethod('especes')}
                  className={`flex flex-col items-center justify-center p-4 border-2 rounded-xl gap-2 transition-all ${paymentMethod === 'especes' ? 'border-brand-500 bg-brand-50' : 'border-slate-100 hover:border-brand-200'}`}
                >
                  <Wallet className={`w-8 h-8 ${paymentMethod === 'especes' ? 'text-brand-600' : 'text-slate-400'}`} />
                  <span className="font-bold text-slate-700">Espèces (Agence)</span>
                </button>
                
                <button 
                  onClick={() => setPaymentMethod('wafacash')}
                  className={`flex flex-col items-center justify-center p-4 border-2 rounded-xl gap-2 transition-all ${paymentMethod === 'wafacash' ? 'border-brand-500 bg-brand-50' : 'border-slate-100 hover:border-brand-200'}`}
                >
                  <div className="font-display font-black text-xl text-yellow-500">Wafacash</div>
                  <span className="font-bold text-slate-700">Transfert</span>
                </button>
                
                <button 
                  onClick={() => setPaymentMethod('cashplus')}
                  className={`flex flex-col items-center justify-center p-4 border-2 rounded-xl gap-2 transition-all ${paymentMethod === 'cashplus' ? 'border-brand-500 bg-brand-50' : 'border-slate-100 hover:border-brand-200'}`}
                >
                  <div className="font-display font-black text-xl text-orange-500">Cash Plus</div>
                  <span className="font-bold text-slate-700">Transfert</span>
                </button>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setShowPayment(false)}
                  className="flex-1 py-4 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-colors"
                >
                  {t('back')}
                </button>
                <button 
                  onClick={() => {
                    // Simulate successful payment / subscription upgrade
                    onSuccess();
                  }}
                  className="flex-1 py-4 bg-brand-500 text-brand-900 rounded-xl font-bold hover:bg-brand-600 transition-colors shadow-xl shadow-brand-500/20"
                >
                  {t('confirmPayment')}
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
