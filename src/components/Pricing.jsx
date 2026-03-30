import React, { useState } from 'react';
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

// --- DATA PAKET ---
const packagesData = [
  {
    id: "01",
    title: "Basic",
    subtitle: "Tanpa alat tambahan", 
    description: "Tanpa alat tambahan", 
    price: "350K",
    billing: "Bayar sekali · akses langsung",
    imageSrc: "ux.png", 
    isHighlighted: false,
    themeColor: '#7ac142',
    btnHoverColor: '#68a738',
    features: [
      "Akses dashboard monitoring berbasis web",
      "Estimasi produksi & konsumsi listrik",
      "Analisis efisiensi & penghematan biaya",
      "Maintenance & support berkala"
    ],
    // Data Khusus untuk Popup Rincian Checkout
    checkoutBadge: "PAKET 01 · BASIC",
    checkoutBadgeColor: "bg-gray-100 text-gray-600",
    checkoutTitle: "Paket Basic",
    checkoutSubtitle: "Tanpa alat tambahan",
    costDetails: [
      { label: "Akses aplikasi & server", amount: "Rp 200.000" },
      { label: "Maintenance & support", amount: "Rp 150.000" }
    ],
    totalPrice: "Rp 350.000",
    totalBgColor: "bg-gray-50 text-gray-800"
  },
  {
    id: "02",
    title: "Smart",
    subtitle: "IoT Basic — Sensor Real-time",
    description: "IoT Basic — Sensor Real-time",
    price: "900K",
    billing: "Termasuk perangkat IoT lengkap",
    imageSrc: "radar.png", 
    isHighlighted: true, 
    themeColor: '#0082c6',
    btnHoverColor: '#006bb3',
    features: [
      "Semua fitur Paket Basic",
      "Mikrokontroler ESP32 terpasang",
      "Sensor arus & tegangan (CT/PZEM)",
      "Data energi real-time ke dashboard",
      "Instalasi & konfigurasi oleh teknisi"
    ],
    // Data Khusus untuk Popup Rincian Checkout
    checkoutBadge: "PAKET 02 · SMART",
    checkoutBadgeColor: "bg-blue-50 text-[#0082c6]",
    checkoutTitle: "Paket Smart (IoT Basic)",
    checkoutSubtitle: "Sensor energi real-time",
    costDetails: [
      { label: "Mikrokontroler ESP32", amount: "Rp 150.000" },
      { label: "Sensor energi (CT/PZEM)", amount: "Rp 300.000" },
      { label: "Instalasi & konfigurasi", amount: "Rp 250.000" },
      { label: "Akses aplikasi & server", amount: "Rp 200.000" }
    ],
    totalPrice: "Rp 900.000",
    totalBgColor: "bg-[#e1f0fa] text-[#0082c6]"
  },
  {
    id: "03",
    title: "Advanced",
    subtitle: "Smart Energy System Lengkap",
    description: "Smart Energy System Lengkap",
    price: "1,5 Jt",
    billing: "Sistem monitoring paling komprehensif",
    imageSrc: "lightning-bolt-.png", 
    isHighlighted: false,
    themeColor: '#7ac142',
    btnHoverColor: '#68a738',
    features: [
      "Semua fitur Paket Smart",
      "Sensor energi lengkap multi-channel",
      "ESP32 + modul tambahan (WiFi/GPRS)",
      "Integrasi langsung ke inverter PLTS",
      "Laporan & visualisasi data otomatis"
    ],
    // Data Khusus untuk Popup Rincian Checkout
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

// --- KOMPONEN KARTU PAKET (Luar) ---
const PricingCard = ({ pkg, onOpen }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div className={`bg-white rounded-2xl shadow-md border ${pkg.isHighlighted ? 'border-[#0082c6] transform md:-translate-y-4' : 'border-gray-200'} overflow-hidden flex flex-col`}>
      <div className="py-4 text-center text-white font-bold tracking-wide" style={{ backgroundColor: pkg.themeColor }}>
        Paket {pkg.title}
      </div>
      <div className="p-8 grow flex flex-col justify-between items-center bg-[#f8fbff]">
        <p className="text-gray-600 mb-8 font-medium text-center">{pkg.subtitle}</p>
        <button 
          // Menambahkan efek hover melayang dan scale saat diklik (active:scale-95)
          className="text-white font-medium py-2.5 px-8 rounded-lg shadow-sm transition-all duration-300 w-full sm:w-auto hover:-translate-y-1 hover:shadow-lg active:scale-95"
          style={{ backgroundColor: isHovered ? pkg.btnHoverColor : pkg.themeColor }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={() => onOpen(pkg)} 
        >
          Selengkapnya
        </button>
      </div>
    </div>
  );
};

// --- KOMPONEN UTAMA PRICING ---
const Pricing = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [checkoutPackage, setCheckoutPackage] = useState(null);
  const [isCopied, setIsCopied] = useState(false);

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
    <section id="paket-monitoring" className="py-20 px-8 md:px-16 bg-white text-center">
      <h2 className="text-3xl font-extrabold text-gray-800 mb-12">Paket Monitoring</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
        {packagesData.map((pkg, index) => (
          <PricingCard key={index} pkg={pkg} onOpen={setSelectedPackage} />
        ))}
      </div>

      {/* =======================================================
          POP-UP MODAL 1 : FITUR & INFO AWAL
          ======================================================= */}
      {selectedPackage && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-100 flex items-center justify-center p-4 transition-opacity duration-300"
          onClick={closeAllModals}
        >
          {/* Tombol Close Popup 1 - Diperbarui dengan efek putar */}
          <button 
            onClick={closeAllModals} 
            className="absolute top-4 right-4 md:top-6 md:right-6 bg-white/10 hover:bg-red-500/80 text-white p-2.5 rounded-full backdrop-blur-md transition-all duration-300 hover:rotate-90 active:scale-95 z-50 shadow-lg"
          >
            <X size={24} />
          </button>

          <div 
            className={`bg-white rounded-3xl p-6 md:p-8 max-w-105 w-full relative shadow-2xl text-left transform transition-transform duration-300 max-h-[90vh] overflow-y-auto custom-scrollbar ${selectedPackage.isHighlighted ? 'border-2 border-[#0082c6]' : ''}`}
            onClick={(e) => e.stopPropagation()} 
          >
            {selectedPackage.isHighlighted && (
              <div className="absolute top-0 right-0 bg-[#0082c6] text-white text-xs font-bold py-2 px-3 rounded-tr-[22px] rounded-bl-xl flex items-center gap-1 shadow-sm">
                <Star size={12} fill="currentColor" /> Paling Populer
              </div>
            )}

            <div className="mb-4 bg-blue-50/50 w-14 h-14 rounded-2xl flex items-center justify-center">
              <img 
                src={selectedPackage.imageSrc} 
                alt="Ikon" 
                className="w-8 h-8 object-contain"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>

            <p className="text-[#0082c6] text-[10px] font-bold tracking-widest uppercase mb-1">
              PAKET {selectedPackage.id}
            </p>
            <h3 className="text-2xl font-semibold text-gray-900 mb-1">
              {selectedPackage.title}
            </h3>
            <p className="text-sm text-gray-500 mb-5">
              {selectedPackage.description}
            </p>

            <div className="flex items-baseline gap-1 mb-1">
              <span className="text-gray-500 font-bold text-sm">Rp</span>
              <span className="text-4xl font-extrabold text-[#0f172a] tracking-tight">
                {selectedPackage.price}
              </span>
            </div>
            <p className="text-xs text-gray-400 mb-5 pb-5 border-b border-gray-100">
              {selectedPackage.billing}
            </p>

            <p className="text-gray-400 text-[10px] font-bold tracking-widest uppercase mb-3">
              Apa Yang Didapat
            </p>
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

            <button 
              onClick={() => {
                setCheckoutPackage(selectedPackage);
                setSelectedPackage(null); 
              }}
              className="w-full bg-[#2a2a2a] hover:bg-black text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1 active:scale-95"
            >
              Pesan Sekarang <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* =======================================================
          POP-UP MODAL 2 : RINCIAN BIAYA & CHECKOUT
          ======================================================= */}
      {checkoutPackage && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-100 flex items-center justify-center p-4 transition-opacity duration-300"
          onClick={closeAllModals}
        >
          <div 
            className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full relative shadow-2xl text-left max-h-[95vh] overflow-y-auto custom-scrollbar"
            onClick={(e) => e.stopPropagation()} 
          >
            {/* Tombol Close Popup 2 - Dibuat Bulat, Bersih, dan Interaktif */}
            <button 
              onClick={closeAllModals} 
              className="absolute top-4 right-4 md:top-6 md:right-6 bg-gray-50 hover:bg-red-50 text-gray-400 hover:text-red-500 p-2 rounded-full transition-all duration-300 hover:rotate-90 active:scale-95 shadow-sm"
            >
              <X size={18} />
            </button>

            {/* Header: Menggunakan tracking-widest agar peringatan kuning hilang */}
            <div className={`inline-block px-3 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4 ${checkoutPackage.checkoutBadgeColor}`}>
              {checkoutPackage.checkoutBadge}
            </div>

            <div className="flex items-center gap-3 mb-1">
              <img 
                src={checkoutPackage.imageSrc} 
                alt="Ikon" 
                className="w-6 h-6 object-contain"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              <h3 className="text-xl font-semibold text-gray-900">
                {checkoutPackage.checkoutTitle}
              </h3>
            </div>
            <p className="text-xs text-gray-400 mb-6">{checkoutPackage.checkoutSubtitle}</p>

            {/* Rincian Biaya */}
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

            {/* Pembayaran Via Transfer */}
            <div className="flex items-center gap-2 mb-3">
              <CreditCard size={14} className="text-[#0082c6]" />
              <h4 className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mt-0.5">Pembayaran Via Transfer</h4>
            </div>

            {/* Menggunakan rounded-2xl agar peringatan kuning hilang */}
            <div className="border border-gray-100 rounded-2xl p-4 mb-6">
              <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-1">BCA</p>
              <p className="text-xl font-bold text-gray-900 mb-1 tracking-wider">1234567890</p>
              <p className="text-xs text-gray-500 mb-4">a.n. SuryaTech Indonesia</p>
              
              <button 
                onClick={handleCopyRekening}
                className="border border-gray-100 bg-white hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600 rounded-lg px-3 py-2 flex items-center gap-2 text-sm font-semibold text-gray-700 transition-all duration-300 shadow-sm hover:shadow-md active:scale-95"
              >
                <Copy size={14} className={isCopied ? "text-green-500" : "text-orange-400"} />
                {isCopied ? <span className="text-green-600">Berhasil Disalin!</span> : 'Salin Nomor Rekening'}
              </button>
            </div>

            {/* Hubungi Kami */}
            <div className="flex items-center gap-2 mb-3">
              <Smartphone size={14} className="text-indigo-500" />
              <h4 className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mt-0.5">Hubungi Kami</h4>
            </div>

            <button 
              onClick={() => handleWhatsApp(checkoutPackage.checkoutTitle)}
              className="w-full bg-[#1da851] hover:bg-[#168c41] text-white text-sm font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-green-500/30 hover:-translate-y-1 active:scale-95"
            >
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