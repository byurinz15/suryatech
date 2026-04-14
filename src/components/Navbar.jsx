import React, { useState, useEffect } from 'react';
import { Sun, Menu, X, LogIn, LogOut, User } from 'lucide-react';

// Konfigurasi Firebase
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, signOut } from 'firebase/auth';
import { getFirestore, doc, getDoc } from 'firebase/firestore';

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

// Mencegah inisialisasi ganda Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');

  // Pantau Status Login
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setIsLoggedIn(true);
        if (user.displayName) {
          setUserName(user.displayName);
        } else {
          try {
            const userDoc = await getDoc(doc(db, "users", user.uid));
            if (userDoc.exists()) setUserName(userDoc.data().name);
          } catch (error) {
            console.error(error);
          }
        }
      } else {
        setIsLoggedIn(false);
        setUserName('');
      }
    });
    return () => unsubscribe();
  }, []);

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

  // PERBAIKAN: Menghilangkan fungsi Scroll dan Delay Timeout
  const handleLoginClick = () => {
    setIsMobileMenuOpen(false);
    // Langsung memunculkan modal login di posisi layar saat ini juga
    window.dispatchEvent(new Event('openAuthModal'));
  };

  const handleLogout = () => {
    signOut(auth);
    setIsMobileMenuOpen(false);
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
    <nav className="bg-[#0082c6]/90 backdrop-blur-md text-white sticky top-0 z-50 shadow-md transition-all duration-300">
      <div className="max-w-400 mx-auto flex justify-between items-center py-5 px-6 md:px-10 lg:px-12">
        
        {/* LOGO */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => handleScroll('beranda')}>
          <div className="bg-[#7ac142] p-1.5 rounded-full group-hover:rotate-45 transition-transform duration-500 ease-in-out shadow-sm">
            <Sun size={26} className="text-white" />
          </div>
          <span className="font-extrabold text-2xl tracking-wide">SuryaTech</span>
        </div>

        {/* MENU DESKTOP */}
        <div className="hidden lg:flex items-center">
          <ul className="flex items-center gap-2 text-base font-semibold">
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

          {/* AREA LOGIN / LOGOUT DESKTOP */}
          <div className="flex items-center ml-4 pl-6 border-l border-white/20">
            {isLoggedIn ? (
              <div className="flex items-center gap-5">
                <span className="text-sm font-bold flex items-center gap-2 text-blue-50">
                  <User size={18} /> Halo, {userName || 'Pengguna'}
                </span>
                <button 
                  onClick={handleLogout}
                  className="bg-white/10 hover:bg-red-500 hover:text-white px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 flex items-center gap-2"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            ) : (
              <button 
                onClick={handleLoginClick}
                className="bg-white text-[#0082c6] hover:bg-gray-100 px-6 py-2 rounded-full text-sm font-extrabold transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 flex items-center gap-2"
              >
                <LogIn size={18} strokeWidth={2.5} /> Login
              </button>
            )}
          </div>
        </div>

        {/* TOMBOL MENU MOBILE */}
        <div className="lg:hidden flex items-center">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white focus:outline-none p-2 rounded-md hover:bg-white/20 transition-colors"
          >
            {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>

      </div>

      {/* DROPDOWN MENU MOBILE */}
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

          {/* AREA LOGIN / LOGOUT MOBILE */}
          <div className="border-t border-white/10 pt-4 px-8 pb-8">
            {isLoggedIn ? (
              <div className="flex flex-col gap-4">
                <span className="text-base font-bold flex items-center gap-2 text-blue-100">
                  <User size={20} /> Halo, {userName || 'Pengguna'}
                </span>
                <button 
                  onClick={handleLogout}
                  className="w-full bg-red-500 hover:bg-red-600 text-white px-4 py-3.5 rounded-xl text-base font-bold transition-all duration-300 flex items-center justify-center gap-2 shadow-md"
                >
                  <LogOut size={20} /> Logout
                </button>
              </div>
            ) : (
              <button 
                onClick={handleLoginClick}
                className="w-full bg-white text-[#0082c6] hover:bg-gray-100 px-4 py-3.5 rounded-xl text-base font-extrabold transition-all duration-300 flex items-center justify-center gap-2 shadow-md active:scale-95"
              >
                <LogIn size={20} strokeWidth={2.5} /> Login / Daftar
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;