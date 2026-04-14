import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import DashboardMockup from './components/DashboardMockup';
import Footer from './components/Footer';

export default function App() {
  
  useEffect(() => {
    (function(){
      if(!window.chatbase || window.chatbase("getState") !== "initialized"){
        window.chatbase = (...args) => {
          if(!window.chatbase.q){ window.chatbase.q = [] }
          window.chatbase.q.push(args);
        };
        window.chatbase = new Proxy(window.chatbase, {
          get(target, prop){
            if(prop === "q"){ return target.q }
            return (...args) => target(prop, ...args);
          }
        });
      }
      const onLoad = function() {
        if(!document.getElementById("S5_84wdoYR7AWOgLk_wVH")) {
          const script = document.createElement("script");
          script.src = "https://www.chatbase.co/embed.min.js";
          script.id = "S5_84wdoYR7AWOgLk_wVH";
          script.domain = "www.chatbase.co";
          document.body.appendChild(script);
        }
      };
      
      if (document.readyState === "complete") {
        onLoad();
      } else {
        window.addEventListener("load", onLoad);
      }
    })();
  }, []);

  return (
    <div className="font-sans text-gray-800 bg-white min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Pricing />
      <DashboardMockup />
      <Footer />
    </div>
  );
}

