import React from 'react';
import { Sun } from 'lucide-react';

const FacebookIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>;
const TwitterIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>;
const InstagramIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;

const Footer = () => (
  <footer id="kontak" className="bg-[#155b8a] text-white py-6">
    {/* PERBAIKAN: Mengubah max-w-[1600px] menjadi max-w-400 */}
    <div className="max-w-400 mx-auto px-6 md:px-10 lg:px-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-8">
      
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 mb-1">
          <div className="bg-[#7ac142] p-1 rounded-full">
            <Sun size={18} className="text-white" />
          </div>
          <span className="font-bold text-lg tracking-wide">SuryaTech</span>
        </div>
        <p className="text-xs text-blue-200 max-w-sm">
          Solusi digital untuk monitoring dan efisiensi energi surya.
        </p>
      </div>

      <div className="flex flex-col gap-1 text-xs text-blue-100">
        <h4 className="font-bold text-white mb-1">Kontak</h4>
        <p>Email: info@suryatech.com</p>
        <p>Telepon: 0812-3456-7890</p>
      </div>

      <div className="flex gap-4">
        <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors">
          <FacebookIcon />
        </a>
        <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors">
          <TwitterIcon />
        </a>
        <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors">
          <InstagramIcon />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;