import React from 'react';

const StepCard = ({ imageSrc, title, description, titleColor }) => (
  <div className="group relative overflow-hidden flex-1 bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-50 flex flex-col sm:flex-row items-center sm:items-start gap-6 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
    <div className="absolute bottom-0 left-0 w-full h-1/2 bg-linear-to-t from-blue-100/40 to-transparent opacity-50"></div>
    <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-blue-100/60 rounded-full blur-3xl opacity-50"></div>

    <div className="relative z-10 shrink-0 mt-1">
      <img 
        src={imageSrc} 
        alt={title} 
        className="w-20 h-20 md:w-24 md:h-24 object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-500" 
      />
    </div>

    <div className="relative z-10 text-center sm:text-left flex-1">
      <h3 className={`font-bold text-lg md:text-xl mb-2 ${titleColor}`}>{title}</h3>
      <p className="text-sm md:text-base text-gray-500 leading-relaxed">{description}</p>
    </div>
  </div>
);

const HowItWorks = () => {
  const stepsData = [
    {
      imageSrc: "clip.png",
      title: "Tahap MVP",
      description: "Input data kapasitas panel, durasi sinar matahari, dan estimasi energi dengan sangat mudah dan akurat.",
      titleColor: "text-[#0082c6]"
    },
    {
      imageSrc: "box.png",
      title: "Tahap IoT",
      description: "Sensor pintar untuk monitoring dan optimasi data energi secara real-time langsung ke dashboard Anda.",
      titleColor: "text-[#7ac142]"
    }
  ];

  return (
    <section id="cara-kerja" className="py-20 bg-gray-50">
      <div className="max-w-400 mx-auto px-6 md:px-10 lg:px-12">
        
        <div className="p-0.5 rounded-4xl bg-linear-to-r from-blue-400 via-white to-green-400 shadow-xl transition-all duration-300 w-full">
          <div className="bg-linear-to-br from-blue-100/50 via-white to-green-100/50 rounded-[30px] p-8 md:p-14 h-full w-full">
            
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f172a] mb-4">
                Cara Kerja SuryaTech
              </h2>
              <p className="text-gray-500 text-base md:text-lg font-medium">
                Proses pemantauan yang dirancang canggih namun tetap praktis untuk membantu Anda mengoptimalkan energi surya di rumah.
              </p>
            </div>

            <div className="flex flex-col lg:flex-row items-stretch justify-center gap-6 lg:gap-8 relative">
              <StepCard {...stepsData[0]} />
              <div className="hidden lg:flex items-center justify-center shrink-0 text-gray-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6"/>
                </svg>
              </div>
              <StepCard {...stepsData[1]} />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;