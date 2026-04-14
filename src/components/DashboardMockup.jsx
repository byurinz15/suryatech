import React, { useState, useEffect } from 'react';
import { 
  Zap, LineChart, CircleDollarSign, Battery, Sun, Home, Lightbulb, Lock, X 
} from 'lucide-react';

import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, 
  onAuthStateChanged, updateProfile 
} from 'firebase/auth';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

const firebaseConfig = typeof __firebase_config !== 'undefined' 
  ? JSON.parse(__firebase_config) 
  : {
      apiKey: "AIzaSyD1tpfxKnsM0RgHMNRMojyrnpQE7VC8xQw",
      authDomain: "suryatech-web.firebaseapp.com",
      projectId: "suryatech-web",
      storageBucket: "suryatech-web.firebasestorage.app",
      messagingSenderId: "1002175937558",
      appId: "1:1002175937558:web:2d394a2df248510ff10937",
    };

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

const colors = { primaryGreen: '#7ac142', darkBlue: '#155b8a', primaryBlue: '#0082c6' };

// =========================================================================
// 1. KOMPONEN SIMULATOR (INTERAKTIF DENGAN SISTEM LOGIN)
// =========================================================================

const InputItem = ({ label, value, onChange, unit, colSpan, disabled }) => (
  <div className={`flex flex-col gap-1 ${colSpan || ''}`}>
    <label className="text-xs font-bold text-gray-700">{label}</label>
    <div className={`flex items-center border rounded-lg px-3 py-2 transition-all shadow-sm ${disabled ? 'bg-gray-100 border-gray-100 opacity-70' : 'bg-gray-50 border-gray-200 focus-within:border-[#0082c6] focus-within:ring-1 focus-within:ring-[#0082c6] focus-within:bg-white'}`}>
      <input 
        type="number" 
        value={value} 
        onChange={onChange} 
        disabled={disabled}
        className="grow bg-transparent outline-none font-bold text-gray-900 text-base w-full disabled:cursor-not-allowed"
      />
      {unit && <span className="text-gray-500 text-xs font-medium ml-2 border-l border-gray-200 pl-2">{unit}</span>}
    </div>
  </div>
);

const SimResultCard = ({ title, value, unit, icon: Icon, iconColor, iconBg, isCurrency, showProgress, progressValue }) => (
  <div className="border border-gray-100 rounded-2xl p-4 md:p-5 shadow-sm flex flex-col justify-center bg-white hover:border-blue-100 transition-all hover:shadow-md">
    <div className="flex items-center gap-2 mb-3">
      <div className={`p-2 rounded-full ${iconBg} ${iconColor}`}>
        <Icon size={18} strokeWidth={2.5} />
      </div>
      <span className="text-xs md:text-sm font-bold text-gray-700">{title}</span>
    </div>
    <div className="flex items-baseline gap-1.5">
      {isCurrency && <span className="text-base font-bold text-gray-500">Rp</span>}
      <span className="text-2xl lg:text-3xl font-extrabold text-[#0f172a] tracking-tight">{value}</span>
      {unit && <span className="text-xs font-semibold text-gray-500 ml-1">{unit}</span>}
    </div>
    {showProgress && (
      <div className="w-full bg-gray-100 h-2 rounded-full mt-3 overflow-hidden">
        <div className="bg-[#7ac142] h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${Math.min(progressValue, 100)}%` }}></div>
      </div>
    )}
  </div>
);

const SimulatorSection = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('register');
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [authError, setAuthError] = useState('');
  const [isLoadingAuth, setIsLoadingAuth] = useState(false);

  const [inputs, setInputs] = useState({
    pPanel: 1000, tPanel: 5, etaPanel: 80, 
    pAlat: 250, tAlat: 10, jmlAlat: 4, tarif: 1500
  });

  const [results, setResults] = useState({
    produksi: 0, konsumsi: 0, efisiensi: 0, hemat: 0
  });

  // Menerima sinyal dari tombol Navbar untuk membuka Modal Auth
  useEffect(() => {
    const handleOpenModal = () => {
      setShowAuthModal(true);
      setAuthMode('login');
    };
    window.addEventListener('openAuthModal', handleOpenModal);
    return () => window.removeEventListener('openAuthModal', handleOpenModal);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsLoggedIn(true);
        setShowAuthModal(false);
        setIsLoadingAuth(false);
        setEmail(''); setPassword(''); setName('');
      } else {
        setIsLoggedIn(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleChange = (field, val) => {
    setInputs(prev => ({ ...prev, [field]: Number(val) || 0 }));
  };

  const handleCalculate = () => {
    const eProduksiBulan = (inputs.pPanel / 1000) * inputs.tPanel * (inputs.etaPanel / 100) * 30;
    const eKonsumsiBulan = (inputs.pAlat / 1000) * inputs.tAlat * inputs.jmlAlat * 30;
    const efisiensi = eKonsumsiBulan > 0 ? Math.min((eProduksiBulan / eKonsumsiBulan) * 100, 100) : 0;
    const penghematanBulan = eProduksiBulan * inputs.tarif;

    setResults({
      produksi: eProduksiBulan, konsumsi: eKonsumsiBulan,
      efisiensi: efisiensi, hemat: penghematanBulan
    });
  };

  useEffect(() => { handleCalculate(); }, []);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setIsLoadingAuth(true);

    try {
      if (authMode === 'register') {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        await updateProfile(user, { displayName: name });
        setDoc(doc(db, "users", user.uid), {
          name: name,
          email: email,
          createdAt: new Date().toISOString()
        }).catch(err => console.log(err));
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (error) {
      setIsLoadingAuth(false);
      if (error.code === 'auth/email-already-in-use') setAuthError('Email ini sudah terdaftar.');
      else if (error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') setAuthError('Email atau Password salah.');
      else if (error.code === 'auth/user-not-found') setAuthError('Akun tidak ditemukan.');
      else if (error.code === 'auth/weak-password') setAuthError('Password minimal 6 karakter.');
      else setAuthError(error.message);
    }
  };

  return (
    <section id="simulasi" className="py-10 md:py-12 px-8 md:px-16 bg-gray-50 relative">
      
      <div className="text-center mb-6 relative z-10">
        <h2 className="text-3xl md:text-3xl font-bold text-gray-800 mb-2">Simulasi Penghematan Energi</h2>
        <p className="text-gray-500 text-xs md:text-sm max-w-2xl mx-auto font-medium">
          Masukkan data teknis Anda untuk melihat perhitungan Produksi, Konsumsi, Efisiensi, dan Estimasi Penghematan.
        </p>
      </div>

      <div className="max-w-6xl mx-auto relative">
        
        {!isLoggedIn && (
          <div className="absolute inset-0 z-20 backdrop-blur-md bg-white/40 rounded-3xl flex flex-col items-center justify-center border border-gray-100/50 shadow-inner p-4">
            <div className="bg-white p-8 rounded-4xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] text-center max-w-sm border border-blue-50 transform transition-all hover:scale-105 duration-300">
              <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-5 text-[#0082c6] shadow-inner">
                <Lock size={36} strokeWidth={2} />
              </div>
              <h3 className="text-2xl font-extrabold text-gray-900 mb-3 tracking-tight">Fitur Eksklusif</h3>
              <p className="text-gray-500 text-sm mb-8 leading-relaxed">
                Silakan buat akun atau masuk terlebih dahulu untuk mengakses Kalkulator Simulasi Cerdas kami secara gratis.
              </p>
              <button 
                onClick={() => { setShowAuthModal(true); setAuthMode('register'); }} 
                className="w-full bg-[#0082c6] hover:bg-[#006bb3] text-white font-extrabold py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg hover:shadow-blue-500/30 active:scale-95 flex items-center justify-center gap-2"
              >
                Buat Akun Sekarang
              </button>
            </div>
          </div>
        )}

        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-6 transition-all duration-500 ${!isLoggedIn ? 'opacity-30 pointer-events-none select-none blur-[2px]' : ''}`}>
          <div className="lg:col-span-5 bg-white rounded-2xl shadow-sm p-5 md:p-6 border border-gray-100">
            <h3 className="font-extrabold text-gray-800 text-base mb-4 border-b border-gray-100 pb-3">Input Data</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
               <InputItem label="Kapasitas Panel" value={inputs.pPanel} onChange={e=>handleChange('pPanel', e.target.value)} unit="Wp" colSpan="sm:col-span-2" disabled={!isLoggedIn} />
               <InputItem label="Durasi Matahari" value={inputs.tPanel} onChange={e=>handleChange('tPanel', e.target.value)} unit="Jam/Hari" disabled={!isLoggedIn} />
               <InputItem label="Efisiensi Sistem" value={inputs.etaPanel} onChange={e=>handleChange('etaPanel', e.target.value)} unit="%" disabled={!isLoggedIn} />
               <InputItem label="Daya Perangkat" value={inputs.pAlat} onChange={e=>handleChange('pAlat', e.target.value)} unit="Watt" disabled={!isLoggedIn} />
               <InputItem label="Lama Pemakaian" value={inputs.tAlat} onChange={e=>handleChange('tAlat', e.target.value)} unit="Jam/Hari" disabled={!isLoggedIn} />
               <InputItem label="Jumlah Perangkat" value={inputs.jmlAlat} onChange={e=>handleChange('jmlAlat', e.target.value)} unit="Unit" disabled={!isLoggedIn} />
               <InputItem label="Tarif Listrik" value={inputs.tarif} onChange={e=>handleChange('tarif', e.target.value)} unit="Rp/kWh" disabled={!isLoggedIn} />
            </div>
            <button onClick={handleCalculate} disabled={!isLoggedIn} className={`mt-6 w-full font-bold py-2.5 rounded-xl shadow-md transition-all duration-300 transform text-sm tracking-wide ${!isLoggedIn ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-[#7ac142] hover:bg-[#68a738] text-white hover:shadow-lg active:scale-95'}`}>
              Hitung Simulasi
            </button>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl shadow-sm p-5 md:p-6 flex flex-col border border-gray-100">
             <h3 className="font-extrabold text-gray-800 text-base mb-4 border-b border-gray-100 pb-3">Hasil Simulasi</h3>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 grow">
                <SimResultCard title="Produksi Energi" value={results.produksi.toLocaleString('id-ID', { maximumFractionDigits: 1 })} unit="kWh / bulan" icon={Zap} iconColor="text-[#7ac142]" iconBg="bg-green-50" />
                <SimResultCard title="Konsumsi Listrik" value={results.konsumsi.toLocaleString('id-ID', { maximumFractionDigits: 1 })} unit="kWh / bulan" icon={Home} iconColor="text-[#0082c6]" iconBg="bg-blue-50" />
                <SimResultCard title="Efisiensi Sistem" value={results.efisiensi.toFixed(0)} unit="%" icon={LineChart} iconColor="text-[#0082c6]" iconBg="bg-blue-50" showProgress={true} progressValue={results.efisiensi} />
                <SimResultCard title="Penghematan Biaya" value={results.hemat.toLocaleString('id-ID')} unit="/ bulan" icon={CircleDollarSign} iconColor="text-[#7ac142]" iconBg="bg-green-50" isCurrency={true} />
             </div>
             <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl p-3 flex items-center gap-3">
               <div className="p-2 bg-white rounded-full shrink-0 shadow-sm border border-blue-100">
                 <Lightbulb className="text-[#0082c6]" size={18} />
               </div>
               <p className="text-xs md:text-sm text-gray-600 font-medium">
                 Anda bisa menghemat hingga <strong className="text-gray-900 text-sm md:text-base">{results.efisiensi.toFixed(0)}%</strong> dari tagihan listrik bulanan.
               </p>
             </div>
          </div>
        </div>
      </div>

      {showAuthModal && (
        <div className="fixed inset-0 z-100 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity">
          <div className="bg-white rounded-3xl w-full max-w-md p-8 relative shadow-2xl">
            <button onClick={() => { setShowAuthModal(false); setAuthError(''); setIsLoadingAuth(false); }} className="absolute top-6 right-6 text-gray-400 hover:text-red-500 bg-gray-50 hover:bg-red-50 p-2 rounded-full transition-all duration-200">
              <X size={20} />
            </button>
            <div className="text-center mb-8">
              <div className="w-12 h-12 bg-blue-100 text-[#0082c6] rounded-xl flex items-center justify-center mx-auto mb-4">
                <Sun size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight">
                {authMode === 'login' ? 'Selamat Datang Kembali' : 'Buat Akun Baru'}
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                {authMode === 'login' ? 'Masuk untuk mengakses simulator & dashboard Anda.' : 'Daftar sekarang untuk mulai memantau dan menghemat energi.'}
              </p>
            </div>
            <div className="flex bg-gray-100/80 p-1 rounded-xl mb-6">
              <button onClick={() => {setAuthMode('login'); setAuthError('');}} className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all duration-300 ${authMode === 'login' ? 'bg-white shadow-sm text-[#0082c6]' : 'text-gray-500 hover:text-gray-700'}`}>Login</button>
              <button onClick={() => {setAuthMode('register'); setAuthError('');}} className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all duration-300 ${authMode === 'register' ? 'bg-white shadow-sm text-[#0082c6]' : 'text-gray-500 hover:text-gray-700'}`}>Daftar</button>
            </div>
            {authError && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-xs font-bold text-center mb-4 border border-red-100">{authError}</div>
            )}
            <form onSubmit={handleAuthSubmit} className="flex flex-col gap-4">
              {authMode === 'register' && (
                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest pl-1 mb-1 block">Nama Lengkap</label>
                  <input type="text" required value={name} onChange={e=>setName(e.target.value)} placeholder="Masukkan nama Anda" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold text-gray-800 bg-gray-50 focus:bg-white focus:outline-none focus:border-[#0082c6] focus:ring-1 focus:ring-[#0082c6] transition-colors" />
                </div>
              )}
              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest pl-1 mb-1 block">Email</label>
                <input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="nama@email.com" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold text-gray-800 bg-gray-50 focus:bg-white focus:outline-none focus:border-[#0082c6] focus:ring-1 focus:ring-[#0082c6] transition-colors" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest pl-1 mb-1 block">Kata Sandi</label>
                <input type="password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold text-gray-800 bg-gray-50 focus:bg-white focus:outline-none focus:border-[#0082c6] focus:ring-1 focus:ring-[#0082c6] transition-colors" />
              </div>
              <button type="submit" disabled={isLoadingAuth} className={`mt-4 w-full bg-[#0082c6] hover:bg-[#006bb3] text-white font-extrabold py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform active:scale-95 text-sm tracking-wide flex items-center justify-center gap-2 ${isLoadingAuth ? 'opacity-70 cursor-not-allowed' : ''}`}>
                {isLoadingAuth ? 'Memproses...' : (authMode === 'login' ? 'Masuk ke Dashboard' : 'Buat Akun & Lanjutkan')}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

// =========================================================================
// 2. KOMPONEN DASHBOARD (STATIS/MOCKUP)
// =========================================================================

const StatCardMockup = ({ imageSrc, title, value, unit }) => (
  <div className="bg-white border border-gray-200/60 rounded-xl px-4 py-3 flex items-center gap-4 shadow-sm hover:shadow-md transition-all duration-300">
    <div className="w-12 h-12 shrink-0 flex items-center justify-center">
      <img src={imageSrc} alt={title} className="w-full h-full object-contain drop-shadow-sm" onError={(e) => { e.target.style.display = 'none'; }} />
    </div>
    <div className="flex flex-col justify-center">
      <h4 className="text-xs font-bold text-gray-500 tracking-wide mb-1 uppercase">{title}</h4>
      <div className="flex items-baseline gap-1">
        <span className="text-xl md:text-2xl font-extrabold text-[#0f172a] leading-none tracking-tight">{value}</span>
        <span className="text-xs font-semibold text-gray-500 leading-none">{unit}</span>
      </div>
    </div>
  </div>
);

const ChartMockupStatic = () => {
  const pointsData = [
    { x: 0, y: 250 }, { x: 90, y: 150 }, { x: 181, y: 83 },
    { x: 272, y: 41 }, { x: 363, y: 50 }, { x: 454, y: 116 },
    { x: 545, y: 133 }, { x: 636, y: 75 }, { x: 727, y: 100 },
    { x: 818, y: 91 }, { x: 909, y: 66 }, { x: 1000, y: 116 }
  ];
  const pointsString = pointsData.map(p => `${p.x},${p.y}`).join(' ');
  const areaPath = `M0,250 L${pointsString} L1000,250 Z`;

  return (
    <div className="bg-white border border-gray-200/60 rounded-2xl p-6 md:p-8 shadow-sm mt-6">
      <h3 className="font-bold text-lg text-gray-700 mb-8 px-2">Grafik Produksi Energi</h3>
      <div className="w-full h-64 md:h-72 relative">
        <div className="absolute left-0 top-0 bottom-8 w-10 flex flex-col justify-between text-[10px] text-gray-400 text-right pr-4 font-medium">
          <span>30</span><span>25</span><span>20</span><span>15</span><span>10</span><span>0</span>
        </div>
        <div className="absolute left-12 right-0 top-0 bottom-8">
          <svg viewBox="0 0 1000 250" className="w-full h-full overflow-visible" preserveAspectRatio="none">
            {[0, 50, 100, 150, 200, 250].map(y => (
              <line key={y} x1="0" y1={y} x2="1000" y2={y} stroke="#f1f5f9" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            ))}
            <path d={areaPath} fill={`${colors.primaryGreen}20`} />
            <polyline points={pointsString} fill="none" stroke={colors.primaryGreen} strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {pointsData.map((pt, i) => (
            <div key={i} className="absolute bg-white rounded-full shadow-sm hover:scale-125 transition-transform cursor-pointer"
              style={{ left: `${(pt.x / 1000) * 100}%`, top: `${(pt.y / 250) * 100}%`, width: '12px', height: '12px', border: `3px solid ${colors.primaryGreen}`, transform: 'translate(-50%, -50%)', zIndex: 10 }} />
          ))}
        </div>
        <div className="absolute left-12 right-0 bottom-0 h-8 flex justify-between items-end text-[10px] text-gray-400 px-2 font-medium">
          <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>Mei</span><span>Jun</span><span>Jul</span><span>Ags</span><span>Sep</span><span>Okt</span><span>Nov</span><span>Des</span>
        </div>
      </div>
    </div>
  );
};

const StaticDashboardSection = () => (
  <section id="dashboard" className="py-16 px-8 md:px-16 bg-white border-t border-gray-100">
    <div className="max-w-360 mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-8">Dashboard Energi</h2>
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 mb-6">
        <StatCardMockup imageSrc="7.png" title="Tegangan" value="230"  unit="V" />
        <StatCardMockup imageSrc="9.png" title="Arus" value="5.2" unit="A" />
        <StatCardMockup imageSrc="8.png" title="Daya" value="1.250" unit="W" />
        <StatCardMockup imageSrc="11.png" title="Energi Hari Ini" value="5.8" unit="kWh" />

        <div className="relative flex items-center justify-center min-w-0 col-span-2 lg:col-span-1 border border-gray-100 rounded-xl bg-[#e6f3fb] p-4 text-[#0082c6]">
           <Home size={36} className="mb-2 opacity-80" />
           <span className="text-xs font-semibold text-center ml-3">Rumah Anda<br/>(Terhubung)</span>
        </div>
      </div>
      <ChartMockupStatic />
    </div>
  </section>
);

const DashboardMockup = () => {
  return (
    <>
      <SimulatorSection />
      <StaticDashboardSection />
    </>
  );
};

export default DashboardMockup;