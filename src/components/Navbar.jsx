import React, { useState } from 'react';
import { Sun, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleScroll = (id) => {
    setIsMobileMenuOpen(false); 
    const element = document.getElementById(id);
    if (element) {
      const navbarHeight = 85; 
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - navbarHeight,
        behavior: 'smooth'
      });
    }
  };

  const menuItems = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'fitur', label: 'Fitur' },
    { id: 'cara-kerja', label: 'Cara Kerja' },
    { id: 'paket-monitoring', label: 'Paket Monitoring' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'kontak', label: 'Kontak' }
  ];

  return (
    <nav className="bg-[#0082c6]/70 backdrop-blur-md text-white sticky top-0 z-50 shadow-md transition-all duration-300">
      <div className="max-w-400 mx-auto flex justify-between items-center py-5 px-6 md:px-10 lg:px-12">
        
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => handleScroll('beranda')}>
          <div className="bg-[#7ac142] p-1.5 rounded-full group-hover:rotate-180 transition-transform duration-500 ease-in-out shadow-sm">
            <Sun size={26} className="text-white" />
          </div>
          <span className="font-extrabold text-2xl tracking-wide">SuryaTech</span>
        </div>

        <ul className="hidden lg:flex items-center gap-2 text-base font-semibold">
          {menuItems.map((item) => (
            <li 
              key={item.id}
              onClick={() => handleScroll(item.id)} 
              className="cursor-pointer px-4 py-2 rounded-full hover:bg-white/20 transition-all duration-300 active:scale-95"
            >
              {item.label}
            </li>
          ))}
        </ul>

        <div className="lg:hidden flex items-center">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white focus:outline-none p-2 rounded-md hover:bg-white/20 transition-colors"
          >
            {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>

      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#155b8a]/95 backdrop-blur-md shadow-xl border-t border-blue-400/30">
          <ul className="flex flex-col py-6 px-8 gap-2 text-lg font-medium">
            {menuItems.map((item) => (
              <li 
                key={item.id}
                onClick={() => handleScroll(item.id)} 
                className="cursor-pointer px-4 py-3 rounded-lg hover:bg-white/10 hover:text-[#7ac142] transition-all duration-300"
              >
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;