import React from 'react';

const colors = {
  primaryGreen: '#7ac142',
  darkBlue: '#155b8a'
};

const StatCard = ({ imageSrc, title, value, unit }) => (
  <div className="bg-white border border-gray-200/60 rounded-2xl px-4 py-3 flex items-center gap-3 shadow-[0_2px_8px_rgb(0,0,0,0.04)] hover:shadow-md transition-all duration-300 h-19">
    <div className="w-11 h-11 shrink-0 flex items-center justify-center">
      <img 
        src={imageSrc} 
        alt={title} 
        className="w-full h-full object-contain drop-shadow-sm"
        onError={(e) => { e.target.style.display = 'none'; }}
      />
    </div>
    <div className="flex flex-col justify-center">
      <h4 className="text-[11px] font-bold text-gray-800 tracking-wide mb-0.5">{title}</h4>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-extrabold text-[#0f172a] leading-none tracking-tight">{value}</span>
        <span className="text-xs font-semibold text-gray-500 leading-none">{unit}</span>
      </div>
    </div>
  </div>
);

const ChartMockup = () => {
  // Data koordinat disesuaikan persis dengan gambar referensi Anda
  const pointsData = [
    { x: 0, y: 250 },
    { x: 90, y: 150 },
    { x: 181, y: 83 },
    { x: 272, y: 41 },
    { x: 363, y: 50 },
    { x: 454, y: 116 },
    { x: 545, y: 133 },
    { x: 636, y: 75 },
    { x: 727, y: 100 },
    { x: 818, y: 91 },
    { x: 909, y: 66 },
    { x: 1000, y: 116 }
  ];
  
  const pointsString = pointsData.map(p => `${p.x},${p.y}`).join(' ');
  const areaPath = `M0,250 L${pointsString} L1000,250 Z`;

  return (
    <div className="bg-white border border-gray-200/60 rounded-2xl p-6 md:p-8 shadow-[0_2px_10px_rgb(0,0,0,0.03)] mt-6">
      <h3 className="font-bold text-lg md:text-xl text-[#0f172a] mb-8 px-2">Grafik Produksi Energi</h3>
      
      {/* Tinggi kontainer diperbesar (h-72 md:h-80) agar grafik tidak pipih */}
      <div className="w-full h-72 md:h-80 relative">
        
        {/* Sumbu Y */}
        <div className="absolute left-0 top-0 bottom-8 w-8 flex flex-col justify-between text-[10px] md:text-xs text-gray-400 text-right pr-3 font-medium">
          <span>30</span><span>25</span><span>20</span><span>15</span><span>10</span><span>0</span>
        </div>
        
        <div className="absolute left-10 right-0 top-0 bottom-8">
          
          <svg viewBox="0 0 1000 250" className="w-full h-full overflow-visible" preserveAspectRatio="none">
            {/* Garis Horizontal */}
            {[0, 50, 100, 150, 200, 250].map(y => (
              <line key={y} x1="0" y1={y} x2="1000" y2={y} stroke="#f1f5f9" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            ))}
            
            {/* Area & Garis Grafik */}
            <path d={areaPath} fill={`${colors.primaryGreen}20`} />
            <polyline 
              points={pointsString} 
              fill="none" 
              stroke={colors.primaryGreen} 
              strokeWidth="3" 
              vectorEffect="non-scaling-stroke" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
            />
          </svg>

          {/* Trik DOM Overlays: Menggambar titik menggunakan <div> HTML terpisah agar bulat sempurna! */}
          {pointsData.map((pt, i) => (
            <div
              key={i}
              className="absolute bg-white rounded-full shadow-sm hover:scale-125 transition-transform cursor-pointer"
              style={{
                left: `${(pt.x / 1000) * 100}%`,
                top: `${(pt.y / 250) * 100}%`,
                width: '14px',
                height: '14px',
                border: `3px solid ${colors.primaryGreen}`,
                transform: 'translate(-50%, -50%)',
                zIndex: 10
              }}
            />
          ))}
        </div>

        {/* Sumbu X */}
        <div className="absolute left-10 right-0 bottom-0 h-8 flex justify-between items-end text-[10px] md:text-xs text-gray-400 px-2 font-medium">
          <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>Mei</span><span>Jun</span><span>Jul</span><span>Ags</span><span>Sep</span><span>Okt</span><span>Nov</span><span>Des</span>
        </div>
      </div>
    </div>
  );
};

const DashboardMockup = () => (
  <section id="dashboard" className="py-20 bg-[#f8fbff]">
    <div className="max-w-400 mx-auto px-6 md:px-10 lg:px-12">
      
      <div className="mb-6 md:mb-8 text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f172a] mb-2">Dashboard Energi</h2>
        <p className="text-gray-500 font-medium text-base md:text-lg">Pemantauan data kelistrikan rumah Anda secara real-time.</p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 mb-2">
        <StatCard imageSrc="11.png" title="Tegangan" value="230" unit="V" />
        <StatCard imageSrc="9.png" title="Arus" value="5.2" unit="A" />
        <StatCard imageSrc="8.png" title="Daya" value="1.250" unit="W" />
        <StatCard imageSrc="7.png" title="Energi Hari Ini" value="5.8" unit="kWh" />

        <div className="relative flex items-center justify-center h-19 min-w-0 col-span-2 md:col-span-3 lg:col-span-1">
           <img 
              src="10.png" 
              alt="Sistem Surya" 
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[75%] max-w-55 h-auto object-contain mix-blend-multiply drop-shadow-sm"
              onError={(e) => { e.target.style.display = 'none'; }}
           />
        </div>
      </div>

      <ChartMockup />
      
    </div>
  </section>
);

export default DashboardMockup;