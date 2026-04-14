import React, { useState, useEffect } from 'react';
import { 
  Check, 
  ArrowRight, 
  Star, 
  X, 
  Receipt, 
  CreditCard, 
  Copy, 
  Smartphone, 
  MessageCircle
} from 'lucide-react';

// Konfigurasi Firebase (Ditambahkan untuk mengecek status login)
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, onAuthStateChanged } from 'firebase/auth';

const firebaseConfig = typeof __firebase_config !== 'undefined' 
  ? JSON.parse(__firebase_config) 
  : {
      apiKey: "AIzaSyD1tpfxKnsM0RgHMNRMojyrnpQE7VC8xQw",
  authDomain: "suryatech-web.firebaseapp.com",
  projectId: "suryatech-web",
  storageBucket: "suryatech-web.firebasestorage.app",
  messagingSenderId: "1002175937558",
  appId: "1:1002175937558:web:2d394a2df248510ff10937",
  measurementId: "G-RY2Y59790C"
    };

// Mencegah inisialisasi ganda Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

const packagesData = [
  {
    id: "01",
    frontTitle: "BASIC",
    priceDisplay: "Free",
    priceUnit: "",
    frontFeatures: [
      { text: "Manual Data Entry", included: true },
      { text: "Daily Summary", included: true },
      { text: "No Real-time IoT", included: false }
    ],
    btnText: "Daftar Sekarang",
    btnAction: "login", // Penanda untuk aksi tombol
    
    title: "Paket Basic",
    subtitle: "Tanpa alat tambahan", 
    description: "Tanpa alat tambahan", 
    price: "0",
    billing: "Akses web gratis selamanya",
    imageSrc: "icon-paket-basic.png", 
    isHighlighted: false,
    themeColor: '#7ac142',
    features: [
      "Akses dashboard monitoring berbasis web",
      "Estimasi produksi & konsumsi manual",
      "Maintenance & support standar"
    ],
    checkoutBadge: "PAKET 01 · BASIC",
    checkoutBadgeColor: "bg-gray-100 text-gray-600",
    checkoutTitle: "Paket Basic",
    checkoutSubtitle: "Tanpa alat tambahan",
    costDetails: [
      { label: "Akses aplikasi & server", amount: "Gratis" }
    ],
    totalPrice: "Rp 0",
    totalBgColor: "bg-gray-50 text-gray-800"
  },
  {
    id: "02",
    frontTitle: "SMART (IoT)",
    // --- PERBAIKAN: Harga disesuaikan menjadi Rp 900rb ---
    priceDisplay: "Rp 900rb",
    priceUnit: "/ paket",
    badge: "POPULER",
    frontFeatures: [
      { text: "Real-time IoT Monitoring", included: true },
      { text: "Power Outage Alerts", included: true },
      { text: "Mobile App Access", included: true }
    ],
    btnText: "Beli Perangkat",
    btnAction: "modal",

    title: "Paket Smart",
    subtitle: "IoT Basic — Sensor Real-time",
    description: "IoT Basic — Sensor Real-time",
    price: "900 Rb", // Diubah
    billing: "Termasuk perangkat IoT lengkap",
    imageSrc: "radar.png", 
    isHighlighted: true, 
    themeColor: '#004f9f', 
    features: [
      "Semua fitur Paket Basic",
      "Mikrokontroler ESP32 terpasang",
      "Sensor arus & tegangan (CT/PZEM)",
      "Data energi real-time ke dashboard",
      "Instalasi & konfigurasi oleh teknisi"
    ],
    checkoutBadge: "PAKET 02 · SMART",
    checkoutBadgeColor: "bg-blue-50 text-[#004f9f]",
    checkoutTitle: "Paket Smart (IoT Basic)",
    checkoutSubtitle: "Sensor energi real-time",
    // --- PERBAIKAN: Rincian biaya disesuaikan dengan tabel Excel ---
    costDetails: [
      { label: "Mikrokontroler ESP32", amount: "Rp 150.000" },
      { label: "Sensor energi (CT / PZEM)", amount: "Rp 300.000" },
      { label: "Instalasi & konfigurasi", amount: "Rp 250.000" },
      { label: "Akses aplikasi & server", amount: "Rp 200.000" }
    ],
    totalPrice: "Rp 900.000",
    totalBgColor: "bg-[#e1f0fa] text-[#004f9f]"
  },
  {
    id: "03",
    frontTitle: "ADVANCED",
    priceDisplay: "Rp 1.5jt",
    priceUnit: "/ paket",
    frontFeatures: [
      { text: "Multi-Inverter Support", included: true },
      { text: "Predictive Analytics", included: true },
      { text: "Enterprise Dashboard", included: true }
    ],
    btnText: "Beli Paket",
    btnAction: "modal",

    title: "Paket Advanced",
    subtitle: "Smart Energy System Lengkap",
    description: "Smart Energy System Lengkap",
    price: "1.5 Jt", 
    billing: "Sistem monitoring paling komprehensif",
    imageSrc: "lightning-bolt-.png", 
    isHighlighted: false,
    themeColor: '#7ac142',
    features: [
      "Semua fitur Paket Smart",
      "Sensor energi lengkap multi-channel",
      "ESP32 + modul tambahan (WiFi/GPRS)",
      "Integrasi langsung ke inverter PLTS",
      "Laporan & visualisasi data otomatis"
    ],
    checkoutBadge: "PAKET 03 · ADVANCED",
    checkoutBadgeColor: "bg-blue-100 text-[#0082c6]",
    checkoutTitle: "Paket Advanced (Smart Energy)",
    checkoutSubtitle: "Sistem monitoring paling lengkap",
    costDetails: [
      { label: "Sensor energi lengkap", amount: "Rp 400.000" },
      { label: "ESP32 & modul tambahan", amount: "Rp 200.000" },
      { label: "Integrasi inverter", amount: "Rp 350.000" },
      { label: "Instalasi & konfigurasi", amount: "Rp 300.000" },
      { label: "Akses aplikasi & server", amount: "Rp 250.000" }
    ],
    totalPrice: "Rp 1.500.000",
    totalBgColor: "bg-[#dbeafe] text-[#2563eb]"
  }
];

const PricingCard = ({ pkg, onOpen, isLoggedIn }) => {
  const isDark = pkg.isHighlighted;

  const handleBtnClick = () => {
    if (pkg.btnAction === 'login') {
      if (isLoggedIn) {
        // Jika sudah login, scroll ke area simulasi
        const element = document.getElementById('simulasi');
        if (element) {
          const navbarHeight = 85; // Menyesuaikan tinggi navbar
          const elementPosition = element.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({
            top: elementPosition - navbarHeight,
            behavior: 'smooth'
          });
        }
      } else {
        // Jika belum login, buka modal autentikasi
        window.dispatchEvent(new Event('openAuthModal'));
      }
    } else {
      // Membuka modal rincian harga untuk paket lain
      onOpen(pkg);
    }
  };

  // Mengubah teks secara dinamis jika tombol jenis login dan user sudah login
  const displayBtnText = (pkg.btnAction === 'login' && isLoggedIn) ? "Coba Simulasi" : pkg.btnText;
  
  return (
    <div 
      className={`rounded-4xl p-8 md:p-10 flex flex-col relative transition-all duration-300 ${
        isDark 
          ? 'bg-[#004a8c] text-white shadow-[0_15px_50px_rgba(0,74,140,0.3)] md:scale-105 z-10' 
          : 'bg-gray-50 text-gray-800 shadow-sm border border-gray-200 hover:shadow-md hover:border-gray-300'
      }`}
    >
      {pkg.badge && (
        <span className="absolute top-8 right-8 bg-[#b87d00] text-white text-[10px] font-extrabold px-3 py-1.5 rounded-full tracking-widest uppercase shadow-sm">
          {pkg.badge}
        </span>
      )}
      <h3 className={`text-xs font-bold tracking-widest uppercase mb-6 ${isDark ? 'text-blue-200' : 'text-gray-500'}`}>
        {pkg.frontTitle}
      </h3>
      <div className="flex items-baseline gap-1.5 mb-10">
        <span className="text-5xl font-extrabold tracking-tight">{pkg.priceDisplay}</span>
        {pkg.priceUnit && <span className={`text-base font-semibold ${isDark ? 'text-blue-200' : 'text-gray-500'}`}>{pkg.priceUnit}</span>}
      </div>
      <ul className="flex flex-col gap-4 mb-10 grow">
        {pkg.frontFeatures.map((feat, idx) => (
          <li key={idx} className="flex items-center gap-3">
            {feat.included ? (
              <div className={`rounded-full p-1 ${isDark ? 'bg-white text-[#004a8c]' : 'bg-[#18b843] text-white'}`}>
                <Check size={14} strokeWidth={4} />
              </div>
            ) : (
              <div className={`rounded-full p-1 ${isDark ? 'bg-white/20 text-blue-200' : 'bg-gray-200 text-gray-400'}`}>
                <X size={14} strokeWidth={4} />
              </div>
            )}
            <span className={`text-sm ${!feat.included ? 'text-gray-400 opacity-80' : ''} ${isDark ? 'font-medium' : 'font-bold text-gray-700'}`}>
              {feat.text}
            </span>
          </li>
        ))}
      </ul>
      <button 
        onClick={handleBtnClick} 
        className={`w-full py-4 rounded-xl font-bold text-[15px] transition-all duration-300 active:scale-95 ${
          isDark 
            ? 'bg-white text-[#004a8c] hover:bg-blue-50 shadow-md hover:shadow-lg' 
            : 'bg-white border-2 border-gray-200 text-gray-800 hover:border-[#18b843] hover:text-[#18b843] shadow-sm hover:shadow'
        }`}
      >
        {displayBtnText}
      </button>
    </div>
  );
};

const Pricing = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [checkoutPackage, setCheckoutPackage] = useState(null);
  const [isCopied, setIsCopied] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Pantau Status Login secara Real-time dari Firebase
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const closeAllModals = () => {
    setSelectedPackage(null);
    setCheckoutPackage(null);
  };

  const handleCopyRekening = () => {
    const textArea = document.createElement("textarea");
    textArea.value = "1234567890";
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000); 
    } catch (err) {
      console.error('Gagal menyalin', err);
    }
    document.body.removeChild(textArea);
  };

  const handleWhatsApp = (pkgTitle) => {
    const message = encodeURIComponent(`Halo Admin SuryaTech, saya tertarik untuk memesan ${pkgTitle}. Boleh minta info lebih lanjut?`);
    window.open(`https://wa.me/6281234567890?text=${message}`, '_blank');
  };

  return (
    <section id="paket-monitoring" className="py-24 px-8 md:px-16 bg-white">
      <div className="max-w-360 mx-auto">
        <div className="text-center mb-14 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f172a] mb-3 md:mb-4 tracking-tight">Pilih Paket Monitoring Anda</h2>
          <p className="text-gray-500 text-sm md:text-base font-medium max-w-2xl mx-auto">
            Solusi fleksibel untuk kebutuhan residensial hingga komersial.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto items-center">
          {packagesData.map((pkg, index) => (
            <PricingCard key={index} pkg={pkg} onOpen={setSelectedPackage} isLoggedIn={isLoggedIn} />
          ))}
        </div>
      </div>

      {selectedPackage && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-100 flex items-center justify-center p-4 transition-opacity duration-300" onClick={closeAllModals}>
          <button onClick={closeAllModals} className="absolute top-4 right-4 md:top-6 md:right-6 bg-white/10 hover:bg-red-500/80 text-white p-2.5 rounded-full backdrop-blur-md transition-all duration-300 hover:rotate-90 active:scale-95 z-50 shadow-lg">
            <X size={24} />
          </button>
          <div className={`bg-white rounded-3xl p-6 md:p-8 max-w-md w-full relative shadow-2xl text-left transform transition-transform duration-300 max-h-[90vh] overflow-y-auto custom-scrollbar ${selectedPackage.isHighlighted ? 'border-2 border-[#0082c6]' : ''}`} onClick={(e) => e.stopPropagation()}>
            {selectedPackage.isHighlighted && (
              <div className="absolute top-0 right-0 bg-[#0082c6] text-white text-xs font-bold py-2 px-3 rounded-tr-[22px] rounded-bl-xl flex items-center gap-1 shadow-sm">
                <Star size={12} fill="currentColor" /> Paling Populer
              </div>
            )}
            <div className="mb-4 bg-blue-50/50 w-14 h-14 rounded-2xl flex items-center justify-center">
              <img src={selectedPackage.imageSrc} alt="Ikon" className="w-8 h-8 object-contain" onError={(e) => { e.target.style.display = 'none'; }} />
            </div>
            <p className="text-[#0082c6] text-[10px] font-bold tracking-widest uppercase mb-1">PAKET {selectedPackage.id}</p>
            <h3 className="text-2xl font-semibold text-gray-900 mb-1">{selectedPackage.title}</h3>
            <p className="text-sm text-gray-500 mb-5">{selectedPackage.description}</p>
            <div className="flex items-baseline gap-1 mb-1">
              <span className="text-gray-500 font-bold text-sm">Rp</span>
              <span className="text-4xl font-extrabold text-[#0f172a] tracking-tight">{selectedPackage.price}</span>
            </div>
            <p className="text-xs text-gray-400 mb-5 pb-5 border-b border-gray-100">{selectedPackage.billing}</p>
            <p className="text-gray-400 text-[10px] font-bold tracking-widest uppercase mb-3">Apa Yang Didapat</p>
            <ul className="flex flex-col gap-2.5 mb-6">
              {selectedPackage.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <div className="shrink-0 bg-blue-50 rounded-full p-1 mt-0.5">
                    <Check size={10} strokeWidth={3} className="text-[#0082c6]" />
                  </div>
                  <span className="text-sm text-gray-600 leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
            <button onClick={() => { setCheckoutPackage(selectedPackage); setSelectedPackage(null); }} className="w-full bg-[#2a2a2a] hover:bg-black text-white text-sm font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1 active:scale-95">
              Pesan Sekarang <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {checkoutPackage && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-100 flex items-center justify-center p-4 transition-opacity duration-300" onClick={closeAllModals}>
          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full relative shadow-2xl text-left max-h-[95vh] overflow-y-auto custom-scrollbar" onClick={(e) => e.stopPropagation()}>
            <button onClick={closeAllModals} className="absolute top-4 right-4 md:top-6 md:right-6 bg-gray-50 hover:bg-red-50 text-gray-400 hover:text-red-500 p-2 rounded-full transition-all duration-300 hover:rotate-90 active:scale-95 shadow-sm">
              <X size={18} />
            </button>
            <div className={`inline-block px-3 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4 ${checkoutPackage.checkoutBadgeColor}`}>
              {checkoutPackage.checkoutBadge}
            </div>
            <div className="flex items-center gap-3 mb-1">
              <img src={checkoutPackage.imageSrc} alt="Ikon" className="w-6 h-6 object-contain" onError={(e) => { e.target.style.display = 'none'; }} />
              <h3 className="text-xl font-semibold text-gray-900">{checkoutPackage.checkoutTitle}</h3>
            </div>
            <p className="text-xs text-gray-400 mb-6">{checkoutPackage.checkoutSubtitle}</p>
            <div className="flex items-center gap-2 mb-3">
              <Receipt size={14} className="text-gray-400" />
              <h4 className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mt-0.5">Rincian Biaya</h4>
            </div>
            <div className="flex flex-col gap-2.5 mb-4">
              {checkoutPackage.costDetails.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-sm">
                  <span className="text-gray-500">{item.label}</span>
                  <span className="font-bold text-gray-900">{item.amount}</span>
                </div>
              ))}
            </div>
            <div className={`flex justify-between items-center px-4 py-3 rounded-xl font-bold mb-6 ${checkoutPackage.totalBgColor}`}>
              <span className="text-sm">Total Pembayaran</span>
              <span className="text-base md:text-lg">{checkoutPackage.totalPrice}</span>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <CreditCard size={14} className="text-[#0082c6]" />
              <h4 className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mt-0.5">Pembayaran Via Transfer</h4>
            </div>
            <div className="border border-gray-100 rounded-2xl p-4 mb-6">
              <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-1">BCA</p>
              <p className="text-xl font-bold text-gray-900 mb-1 tracking-wider">1234567890</p>
              <p className="text-xs text-gray-500 mb-4">a.n. SuryaTech Indonesia</p>
              <button onClick={handleCopyRekening} className="border border-gray-100 bg-white hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600 rounded-lg px-3 py-2 flex items-center gap-2 text-sm font-semibold text-gray-700 transition-all duration-300 shadow-sm hover:shadow-md active:scale-95">
                <Copy size={14} className={isCopied ? "text-green-500" : "text-orange-400"} />
                {isCopied ? <span className="text-green-600">Berhasil Disalin!</span> : 'Salin Nomor Rekening'}
              </button>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <Smartphone size={14} className="text-indigo-500" />
              <h4 className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mt-0.5">Hubungi Kami</h4>
            </div>
            <button onClick={() => handleWhatsApp(checkoutPackage.checkoutTitle)} className="w-full bg-[#1da851] hover:bg-[#168c41] text-white text-sm font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-green-500/30 hover:-translate-y-1 active:scale-95">
              <MessageCircle size={18} className="fill-white" /> 
              Chat WhatsApp Admin
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Pricing;