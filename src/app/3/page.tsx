"use client";
import { useState } from "react";

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#0a0a12] text-[#00ff9f] font-mono overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none opacity-30" style={{
        backgroundImage: `
          linear-gradient(rgba(0, 255, 159, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 255, 159, 0.03) 1px, transparent 1px)
        `,
        backgroundSize: '50px 50px'
      }}></div>
      
      <nav className="p-4 md:p-8 flex justify-between items-center relative z-10">
        <div className="flex items-center gap-3 md:gap-4">
          <div className="w-2 md:w-3 h-2 md:h-3 bg-[#00ff9f] rounded-full animate-pulse"></div>
          <span className="text-lg md:text-xl tracking-[0.3em] uppercase">Neon Labs</span>
        </div>
        <button 
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="space-y-1.5">
            <span className={`block w-6 h-0.5 bg-[#00ff9f] transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-[#00ff9f] ${menuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-[#00ff9f] transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </div>
        </button>
        <div className={`fixed md:static inset-0 bg-[#0a0a12]/95 md:bg-transparent flex flex-col md:flex-row justify-center md:justify-end items-center gap-8 text-sm tracking-widest transition-transform duration-300 ${menuOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}`}>
          {['Products', 'Future', 'Contact'].map((item) => (
            <a key={item} href="#" className="hover:text-[#ff00ff] transition-colors duration-300 text-lg md:text-sm" onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
          <button className="md:hidden absolute top-4 right-4 p-2" onClick={() => setMenuOpen(false)}>
            <span className="text-4xl text-[#00ff9f]">×</span>
          </button>
        </div>
      </nav>

      <section className="px-4 md:px-8 py-12 md:py-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="border-l-2 border-[#ff00ff] pl-4 md:pl-8 mb-10 md:mb-16">
            <p className="text-[#ff00ff] text-xs md:text-sm tracking-[0.3em] mb-3 md:mb-4">SYSTEM ONLINE · 2049.12.15</p>
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold leading-[0.9] tracking-tight">
              THE FUTURE<br/>
              <span className="text-[#00ffff]">IS NOW</span>
            </h1>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start">
            <div>
              <p className="text-base md:text-lg text-[#888] mb-6 md:8 max-w-md leading-relaxed">
                Experience tomorrow's technology today. Our neural-interface wearables bridge the gap between human consciousness and digital reality.
              </p>
              <button className="bg-[#00ff9f] text-[#0a0a12] px-6 md:px-10 py-3 md:py-5 text-base md:text-lg font-bold tracking-wider hover:bg-[#00ffff] transition-colors duration-300 shadow-[0_0_30px_rgba(0,255,159,0.3)]">
                Initialize Protocol →
              </button>
            </div>
            
            <div className="relative">
              <div className="bg-[#12121f] border border-[#00ff9f] p-4 md:p-8 rounded-lg relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00ff9f] via-[#00ffff] to-[#ff00ff]"></div>
                <div className="space-y-3 md:space-y-4 font-mono text-xs md:text-sm">
                  <div className="flex justify-between text-[#00ff9f]">
                    <span>NEURAL_LINK</span>
                    <span className="text-[#00ffff]">● ACTIVE</span>
                  </div>
                  <div className="flex justify-between text-[#888]">
                    <span>BANDWIDTH</span>
                    <span>847 TB/s</span>
                  </div>
                  <div className="flex justify-between text-[#888]">
                    <span>LATENCY</span>
                    <span>0.003ms</span>
                  </div>
                  <div className="h-px bg-[#333] my-3 md:my-4"></div>
                  <div className="text-[#ff00ff] animate-pulse">
                    &gt; Consciousness synced_
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 md:px-8 py-12 md:py-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <p className="text-center text-[#ff00ff] text-xs md:text-sm tracking-[0.3em] mb-8 md:mb-12">CAPABILITIES</p>
          <div className="grid md:grid-cols-3 gap-4 md:gap-8">
            {[
              { title: "Neural Sync", desc: "Direct brain-computer interface with 99.9% fidelity" },
              { title: "Quantum Security", desc: "Unbreakable encryption via quantum key distribution" },
              { title: "Holographic Display", desc: "True 3D projection without headsets" }
            ].map((item, i) => (
              <div key={i} className="group bg-[#12121f] border border-[#333] p-4 md:p-8 hover:border-[#00ff9f] transition-colors duration-300 cursor-pointer">
                <div className="text-3xl md:text-4xl mb-3 md:mb-4 font-bold text-[#00ffff]">0{i + 1}</div>
                <h3 className="text-lg md:text-xl font-bold mb-2 group-hover:text-[#00ff9f] transition-colors">{item.title}</h3>
                <p className="text-[#888] text-xs md:text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 md:px-8 py-12 md:py-20 bg-[#0f0f1a] relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold mb-6 md:mb-8">
            READY TO <span className="text-[#ff00ff]">EVOLVE</span>?
          </h2>
          <p className="text-[#888] mb-8 md:mb-10 max-w-lg mx-auto text-sm md:text-base">
            Join 2.4 million early adopters already experiencing the next evolution of human capability.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-6 justify-center">
            <button className="border-2 border-[#00ff9f] text-[#00ff9f] px-6 md:px-10 py-3 md:py-4 font-bold tracking-wider hover:bg-[#00ff9f] hover:text-[#0a0a12] transition-all duration-300 text-sm md:text-base">
              Pre-Order Now
            </button>
            <button className="border border-[#666] text-[#888] px-6 md:px-10 py-3 md:py-4 font-bold tracking-wider hover:border-[#ff00ff] hover:text-[#ff00ff] transition-all duration-300 text-sm md:text-base">
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      <footer className="px-4 md:px-8 py-8 md:py-12 border-t border-[#222] relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="w-2 h-2 bg-[#00ff9f] rounded-full"></div>
            <span className="tracking-[0.2em] text-xs md:text-sm">NEON LABS © 2049</span>
          </div>
          <div className="flex gap-4 md:gap-6 text-xs md:text-sm text-[#666]">
            <span className="hover:text-[#00ff9f] cursor-pointer">DISCORD</span>
            <span className="hover:text-[#00ffff] cursor-pointer">TWITTER</span>
            <span className="hover:text-[#ff00ff] cursor-pointer">GITHUB</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
