
import React, { useState, useEffect, useMemo } from 'react';
import { Role, Order, OrderStatus, Language } from './types';
import { t } from './translations';
import CustomerApp from './apps/CustomerApp';
import MerchantApp from './apps/MerchantApp';
import AdminPanel from './apps/AdminPanel';
import DeliveryApp from './apps/DeliveryApp';
import { ShoppingBag, Store, ShieldCheck, ArrowRight, Truck, User, Zap, CheckCircle, Loader2, Languages } from 'lucide-react';

const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-101',
    customerName: 'Anand Kumar',
    items: [{ name: 'Full Cream Milk', quantity: 2, price: 45 }],
    total: 90,
    status: OrderStatus.PENDING,
    timestamp: '10 mins ago',
    address: 'Anna Nagar West, Flat 4B',
    type: 'STORE'
  }
];

const App: React.FC = () => {
  const [currentRole, setCurrentRole] = useState<Role | null>(null);
  const [language, setLanguage] = useState<Language>(Language.TAMIL);
  const [viewState, setViewState] = useState<'splash' | 'languageSelection' | 'login' | 'roleSelection' | 'app'>('splash');
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);

  // Generate Unique Stars + Kutty Sparkles
  const { bigStars, kuttySparkles } = useMemo(() => {
    const big = Array.from({ length: 50 }).map((_, i) => ({
      id: `big-${i}`,
      x: (Math.random() - 0.5) * 1200,
      y: (Math.random() - 0.5) * 1200,
      duration: 3 + Math.random() * 4,
      delay: Math.random() * 8,
      size: 1.5 + Math.random() * 3,
      color: Math.random() > 0.8 ? '#facc15' : '#ffffff',
      blur: Math.random() > 0.5 ? '2px' : '0px'
    }));

    const kutty = Array.from({ length: 120 }).map((_, i) => ({
      id: `kutty-${i}`,
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: 1 + Math.random() * 2.5,
      delay: Math.random() * 5,
      size: 0.5 + Math.random() * 1.5,
      color: Math.random() > 0.6 ? '#ffffff' : '#fef08a'
    }));

    return { bigStars: big, kuttySparkles: kutty };
  }, []);

  const handleExit = () => {
    setCurrentRole(null);
    setViewState('roleSelection');
  };

  const handleStart = () => {
    setViewState('languageSelection');
  };

  const handleLanguageSelect = (lang: Language) => {
    setLanguage(lang);
    setViewState('login');
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userName && userPhone.length >= 10) {
      setViewState('roleSelection');
    } else {
      alert("Please enter valid Name and Phone Number!");
    }
  };

  const handleRoleSelect = (role: Role) => {
    setCurrentRole(role);
    setViewState('app');
  };

  const addOrder = (newOrder: Order) => {
    setOrders(prev => [newOrder, ...prev]);
  };

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
  };

  if (viewState === 'splash') {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-950 via-indigo-900 to-black flex flex-col items-center justify-center text-white z-50 text-center overflow-hidden">
        {/* All Stars Background */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Kutty Sparkles Layer */}
          {kuttySparkles.map((sparkle) => (
            <div
              key={sparkle.id}
              className="absolute animate-sparkle"
              style={{
                left: `${sparkle.left}%`,
                top: `${sparkle.top}%`,
                backgroundColor: sparkle.color,
                width: `${sparkle.size}px`,
                height: `${sparkle.size}px`,
                borderRadius: '50%',
                '--sparkle-duration': `${sparkle.duration}s`,
                animationDelay: `${sparkle.delay}s`,
                boxShadow: `0 0 8px ${sparkle.color}`,
              } as React.CSSProperties}
            />
          ))}

          {/* Unique Big Stars Layer */}
          {bigStars.map((star) => (
            <div
              key={star.id}
              className="absolute left-1/2 top-1/2 rounded-full animate-star opacity-0"
              style={{
                backgroundColor: star.color,
                width: `${star.size}px`,
                height: `${star.size}px`,
                '--tw-translate-x': `${star.x}px`,
                '--tw-translate-y': `${star.y}px`,
                '--star-duration': `${star.duration}s`,
                animationDelay: `${star.delay}s`,
                boxShadow: `0 0 15px ${star.color}`,
                filter: `blur(${star.blur})`
              } as React.CSSProperties}
            />
          ))}
        </div>

        <div className="relative z-10 flex flex-col items-center animate-in fade-in zoom-in duration-1000 px-6">
          <div className="w-32 h-32 bg-white rounded-[3rem] flex items-center justify-center mb-10 animate-box transition-all">
            <ShoppingBag className="w-16 h-16 text-indigo-600" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 uppercase leading-tight glow-text">
            NAMMA OORU<br/>
            <span className="text-yellow-400">NAMMA DELIVERY</span>
          </h1>
          <p className="text-indigo-200 text-xs font-black uppercase tracking-[0.4em] mb-12 opacity-60">
            Premium Hyperlocal Ecosystem
          </p>
          <button onClick={handleStart} className="bg-white text-indigo-900 px-12 py-5 rounded-full font-black text-xl shadow-2xl hover:bg-yellow-400 hover:scale-105 transition-all active:scale-95 flex items-center gap-4 uppercase tracking-tighter">
            {t('get_started', language)} <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    );
  }

  if (viewState === 'languageSelection') {
    const languageOptions = [
      { id: Language.TAMIL, label: 'தமிழ்', sub: 'Tamil' },
      { id: Language.ENGLISH, label: 'English', sub: 'English' },
      { id: Language.TELUGU, label: 'తెలుగు', sub: 'Telugu' },
      { id: Language.KANNADA, label: 'ಕನ್ನಡ', sub: 'Kannada' },
      { id: Language.MALAYALAM, label: 'മലയാളം', sub: 'Malayalam' },
    ];

    return (
      <div className="min-h-screen bg-indigo-950 flex flex-col items-center justify-center p-6 text-white">
        <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mb-8">
           <Languages className="w-10 h-10 text-yellow-400" />
        </div>
        <h2 className="text-3xl font-black uppercase tracking-tighter mb-10 text-center">
           {t('select_language', language)}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-xl">
           {languageOptions.map((opt) => (
             <button
               key={opt.id}
               onClick={() => handleLanguageSelect(opt.id)}
               className={`p-6 rounded-3xl border-2 transition-all flex items-center justify-between group active:scale-95 ${
                 language === opt.id ? 'border-yellow-400 bg-white/10' : 'border-white/10 hover:border-white/30'
               }`}
             >
               <div className="text-left">
                  <p className="text-xl font-black tracking-tight leading-none mb-1">{opt.label}</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">{opt.sub}</p>
               </div>
               <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                 language === opt.id ? 'bg-yellow-400 border-yellow-400 text-indigo-900' : 'border-white/20 text-transparent'
               }`}>
                  <CheckCircle className="w-5 h-5" />
               </div>
             </button>
           ))}
        </div>
      </div>
    );
  }

  if (viewState === 'login') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-[3rem] p-10 shadow-2xl border">
           <div className="flex flex-col items-center mb-10">
             <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-xl shadow-indigo-100">
               <User className="w-8 h-8" />
             </div>
             <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter">{t('login', language)}</h2>
             <p className="text-gray-400 font-bold text-[10px] uppercase tracking-widest mt-2 text-center">Enter name and phone to continue</p>
           </div>
           <form onSubmit={handleLoginSubmit} className="space-y-6">
              <input required type="text" value={userName} onChange={e => setUserName(e.target.value)} placeholder="Full Name" className="w-full bg-gray-50 border-0 rounded-2xl p-5 text-sm font-bold focus:ring-2 focus:ring-indigo-600 shadow-inner" />
              <input required type="tel" value={userPhone} onChange={e => setUserPhone(e.target.value)} placeholder="Phone Number" className="w-full bg-gray-50 border-0 rounded-2xl p-5 text-sm font-bold focus:ring-2 focus:ring-indigo-600 shadow-inner" />
              <button type="submit" className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl active:scale-95 transition-all">{t('login', language)}</button>
           </form>
           <button onClick={() => setViewState('languageSelection')} className="w-full mt-6 flex items-center justify-center gap-2 text-gray-400 font-bold text-[10px] uppercase tracking-widest hover:text-indigo-600 transition-all">
              <Languages className="w-4 h-4" /> Change Language
           </button>
        </div>
      </div>
    );
  }

  if (viewState === 'roleSelection') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <div className="max-w-2xl w-full text-center mb-16">
          <h1 className="text-5xl font-black text-gray-900 mb-6 tracking-tight uppercase">{t('welcome', language)}, <span className="text-indigo-600">{userName}</span></h1>
          <p className="text-xl text-gray-500 font-medium italic">{t('choose_portal', language)}.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl w-full">
          <RoleCard role={Role.CUSTOMER} title={t('customer', language)} desc="Order items & track delivery." icon={<ShoppingBag className="w-8 h-8 text-blue-600" />} bgColor="bg-blue-100" onClick={() => handleRoleSelect(Role.CUSTOMER)} />
          <RoleCard role={Role.DELIVERY} title={t('delivery', language)} desc="Deliver orders & earn." icon={<Truck className="w-8 h-8 text-green-600" />} bgColor="bg-green-100" onClick={() => handleRoleSelect(Role.DELIVERY)} />
          <RoleCard role={Role.MERCHANT} title={t('merchant', language)} desc="Manage store & stock." icon={<Store className="w-8 h-8 text-orange-600" />} bgColor="bg-orange-100" onClick={() => handleRoleSelect(Role.MERCHANT)} />
          <RoleCard role={Role.ADMIN} title={t('admin', language)} desc="Full control & analytics." icon={<ShieldCheck className="w-8 h-8 text-purple-600" />} bgColor="bg-purple-100" onClick={() => handleRoleSelect(Role.ADMIN)} />
        </div>
        <button onClick={() => setViewState('languageSelection')} className="mt-8 flex items-center gap-2 text-gray-400 font-bold text-[10px] uppercase tracking-widest hover:text-indigo-600 transition-all">
           <Languages className="w-4 h-4" /> Change Language
        </button>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      {currentRole === Role.CUSTOMER && (
        <CustomerApp 
          onExit={handleExit} 
          orders={orders} 
          onPlaceOrder={addOrder} 
          customerName={userName}
          language={language}
        />
      )}
      {currentRole === Role.MERCHANT && <MerchantApp onExit={handleExit} orders={orders} onUpdateStatus={updateOrderStatus} merchantName={userName} language={language} />}
      {currentRole === Role.ADMIN && <AdminPanel onExit={handleExit} orders={orders} language={language} />}
      {currentRole === Role.DELIVERY && <DeliveryApp onExit={handleExit} orders={orders} onUpdateStatus={updateOrderStatus} language={language} />}
    </div>
  );
};

const RoleCard = ({ title, desc, icon, bgColor, onClick }: any) => (
  <button onClick={onClick} className="bg-white p-8 rounded-[2.5rem] shadow-xl border-2 border-transparent hover:border-indigo-500 transition-all group text-left relative overflow-hidden">
    <div className={`w-16 h-16 ${bgColor} rounded-[1.2rem] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-sm`}>{icon}</div>
    <h3 className="text-xl font-black mb-2 text-gray-900 uppercase tracking-tighter">{title}</h3>
    <p className="text-gray-500 text-sm font-medium mb-4">{desc}</p>
    <div className="flex items-center text-gray-900 font-black text-xs uppercase tracking-widest">Enter <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" /></div>
  </button>
);

export default App;
