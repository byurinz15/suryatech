import React from 'react';

const FeatureCard = ({ imageSrc, title, description }) => (
  <div className="group bg-blue-50/40 rounded-2xl p-6 shadow-sm border border-blue-50 flex flex-col items-center text-center hover:shadow-xl hover:bg-blue-50/80 hover:-translate-y-2 hover:border-blue-200 transition-all duration-300 ease-out cursor-pointer">
    <div className="mb-6 w-full flex justify-center">
      <img 
        src={imageSrc} 
        alt={title} 
        className="w-32 h-32 object-contain group-hover:scale-110 transition-transform duration-300 drop-shadow-sm" 
      />
    </div>
    <h3 className="font-bold text-gray-800 mb-3 text-base">{title}</h3>
    <p className="text-sm text-gray-500 leading-relaxed px-2">{description}</p>
  </div>
);

const Features = () => {
  const featuresData = [
    { imageSrc: "2.png", title: "Estimasi Produksi Energi", description: "Input data kapasitas panel, durasi sinar matahari, dan estimasi energi." },
    { imageSrc: "1.png", title: "Analisis Konsumsi Listrik", description: "Analisis konsumsi listrik peralatan rumah tangga, estimasi energi." },
    { imageSrc: "3.png", title: "Efisiensi Energi", description: "Efisiensi energi pada saat menghemat tagihan rumah tangga." },
    { imageSrc: "4.png", title: "Penghematan Biaya", description: "Pemantauan data energi di atas awan secara real-time." },
    { imageSrc: "5.png", title: "Visualisasi Data Energi", description: "Melihat tren harian pengeluaran energi dengan mudah." },
  ];

  return (
    // Background PUTIH
    <section id="fitur" className="py-20 bg-white">
      <div className="max-w-360 mx-auto px-8 md:px-16 lg:px-20">
        
        <div className="text-center md:text-left mb-12">
          <h2 className="text-3xl md:text-3xl font-extrabold text-[#0f172a] mb-4">Fitur SuryaTech</h2>
          <p className="text-gray-500 text-base md:text-lg font-medium">Berbagai keunggulan untuk mempermudah pemantauan energi Anda.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {featuresData.map((feature, idx) => (
            <FeatureCard key={idx} {...feature} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;