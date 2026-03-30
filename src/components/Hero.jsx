import React from 'react';

const Hero = () => {
  const bgImageUrl = encodeURI("background.png");

  return (
    <section 
      id="beranda" 
      className="relative text-white py-20 flex flex-col justify-center bg-cover bg-center overflow-hidden min-h-[calc(100vh-85px)]"
      style={{ backgroundImage: `url("${bgImageUrl}")` }}
    >
      <div className="absolute inset-0 bg-black/25 z-0"></div>
      <div className="absolute inset-0 bg-linear-to-r from-[#0082c6]/90 via-[#0082c6]/40 to-transparent z-0"></div>

      {/* Standar Container: Jauh Lebih Lebar (1600px) dengan margin tipis */}
      <div className="max-w-400 mx-auto w-full px-8 md:px-16 lg:px-24 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6 drop-shadow-2xl">
            Monitoring & Efisiensi <br className="hidden md:block" />
            <span className="text-[#7ac142]">Energi Surya</span> dalam Genggaman
          </h1>
        
          <p className="text-lg md:text-xl mb-10 font-medium text-blue-50/90 max-w-2xl drop-shadow-md leading-relaxed">
            Solusi cerdas untuk memantau, menganalisis, dan mengoptimalkan kinerja sistem tenaga surya Anda secara real-time.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => {
                const element = document.getElementById('dashboard');
                if (element) {
                  const elementPosition = element.getBoundingClientRect().top + window.scrollY;
                  window.scrollTo({ top: elementPosition - 85, behavior: 'smooth' });
                }
              }}
              className="bg-[#7ac142] hover:bg-[#68a738] text-white font-bold py-3.5 px-8 rounded-xl shadow-2xl transition-all duration-300 transform hover:-translate-y-1 active:scale-95 text-lg"
            >
              Mulai Monitoring
            </button>
            
            <button 
              onClick={() => {
                const element = document.getElementById('fitur');
                if (element) {
                  const elementPosition = element.getBoundingClientRect().top + window.scrollY;
                  window.scrollTo({ top: elementPosition - 85, behavior: 'smooth' });
                }
              }}
              className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white font-bold py-3.5 px-8 rounded-xl transition-all duration-300 text-lg"
            >
              Pelajari Fitur
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;