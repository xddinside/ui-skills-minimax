"use client";
import { useState } from "react";

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#0c0c0c] text-[#d4af37] font-serif">
      <div className="fixed inset-0 pointer-events-none opacity-5" style={{
        backgroundImage: `repeating-linear-gradient(
          45deg,
          #d4af37,
          #d4af37 1px,
          transparent 1px,
          transparent 20px
        )`
      }}></div>

      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0c0c0c]/90 backdrop-blur-sm border-b border-[#d4af37]/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 md:py-5 flex justify-between items-center">
          <span className="text-xl md:text-2xl font-light tracking-[0.2em] uppercase cursor-pointer">
            <span className="inline-block transition-all duration-500 hover:text-[#ffffff]">Aurum</span>
          </span>
          <button 
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="space-y-1.5">
              <span className={`block w-6 h-px bg-[#d4af37] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block w-6 h-px bg-[#d4af37] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block w-6 h-px bg-[#d4af37] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
          <nav className={`fixed md:static inset-0 bg-[#0c0c0c]/98 md:bg-transparent flex flex-col md:flex-row justify-center md:justify-end items-center gap-8 text-sm tracking-[0.15em] uppercase transition-all duration-500 ${menuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full md:opacity-100 md:translate-x-0'}`}>
            <a href="#" className="hover:text-[#ffffff] transition-colors duration-300 text-lg md:text-sm" onClick={() => setMenuOpen(false)}>Collection</a>
            <a href="#" className="hover:text-[#ffffff] transition-colors duration-300 text-lg md:text-sm" onClick={() => setMenuOpen(false)}>Maison</a>
            <a href="#" className="hover:text-[#ffffff] transition-colors duration-300 text-lg md:text-sm" onClick={() => setMenuOpen(false)}>Bespoke</a>
            <a href="#" className="hover:text-[#ffffff] transition-colors duration-300 text-lg md:text-sm" onClick={() => setMenuOpen(false)}>Contact</a>
            <button className="md:hidden absolute top-4 right-4 p-2" onClick={() => setMenuOpen(false)}>
              <span className="text-4xl text-[#d4af37]">×</span>
            </button>
          </nav>
        </div>
      </header>

      <section className="min-h-screen flex items-center justify-center px-4 md:px-8 pt-24 relative overflow-hidden">
        <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-gradient-radial from-[#d4af37]/10 to-transparent rounded-full blur-3xl animate-pulse" style={{animationDuration: '4s'}}></div>
        <div className="absolute bottom-20 left-0 w-[300px] h-[300px] bg-gradient-radial from-[#d4af37]/5 to-transparent rounded-full blur-3xl"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <p className="text-[#d4af37]/70 text-sm tracking-[0.4em] uppercase mb-6">Est. 1928 · New York</p>
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-light leading-[0.9] mb-8">
            GOLDEN<br/>AGE
          </h1>
          <p className="text-[#888] text-lg md:text-xl max-w-md mx-auto leading-relaxed mb-12">
            Exquisite jewelry crafted for those who appreciate the extraordinary. Where art meets elegance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[#d4af37] text-[#0c0c0c] px-10 py-4 text-sm tracking-[0.15em] uppercase font-medium hover:bg-[#ffffff] hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-all duration-500">
              View Collection
            </button>
            <button className="border border-[#d4af37] text-[#d4af37] px-10 py-4 text-sm tracking-[0.15em] uppercase font-medium hover:bg-[#d4af37] hover:text-[#0c0c0c] transition-all duration-500">
              Book Appointment
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8 border-t border-[#d4af37]/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {[
              { title: "The Gatsby Collection", subtitle: "Art deco inspired" },
              { title: "Modern Classics", subtitle: "Contemporary elegance" },
              { title: "Heirloom Pieces", subtitle: "Timeless investments" }
            ].map((item, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[3/4] bg-[#151515] mb-6 relative overflow-hidden group">
                  <div className="absolute inset-0 border border-[#d4af37]/20 group-hover:border-[#d4af37]/50 transition-colors duration-500"></div>
                  <div className="absolute top-4 left-4 w-8 h-8 border border-[#d4af37] rotate-45 group-hover:rotate-[225deg] transition-transform duration-700"></div>
                  <div className="absolute bottom-4 right-4 w-8 h-8 border border-[#d4af37] rotate-45 group-hover:rotate-[225deg] transition-transform duration-700"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 border-2 border-[#d4af37] rotate-[15deg] group-hover:rotate-[75deg] group-hover:scale-110 transition-all duration-700"></div>
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-light mb-1 group-hover:text-[#ffffff] transition-colors duration-300">{item.title}</h3>
                <p className="text-[#666] text-sm tracking-wider uppercase group-hover:text-[#d4af37] transition-colors duration-300">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8 bg-[#0c0c0c] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 border border-[#d4af37]/10 rotate-[15deg] translate-x-20 -translate-y-20"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 border border-[#d4af37]/10 rotate-[15deg] -translate-x-20 translate-y-20"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <p className="text-[#d4af37]/70 text-xs tracking-[0.4em] uppercase mb-6">Craftsmanship</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-light mb-8 leading-tight">
            Precision in Every<br/>Detail
          </h2>
          <p className="text-[#666] leading-relaxed mb-12 max-w-lg mx-auto">
            Each piece is meticulously handcrafted by master artisans using techniques passed down through generations. Our commitment to excellence is absolute.
          </p>
          <a href="#" className="inline-block border-b border-[#d4af37] pb-1 text-[#d4af37] hover:text-[#ffffff] hover:border-[#ffffff] transition-all duration-500 hover:pb-2">
            Discover Our Process →
          </a>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="order-2 md:order-1">
              <p className="text-[#d4af37]/70 text-xs tracking-[0.4em] uppercase mb-4">Bespoke</p>
              <h2 className="text-3xl md:text-5xl font-light mb-6 leading-tight">
                Your Vision,<br/>Our Craft
              </h2>
              <p className="text-[#666] leading-relaxed mb-8">
                Create a one-of-a-kind piece that tells your unique story. Our bespoke service allows you to collaborate with our designers to bring your vision to life.
              </p>
              <button className="bg-[#d4af37] text-[#0c0c0c] px-8 py-3 text-sm tracking-[0.15em] uppercase font-medium hover:bg-[#ffffff] hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-all duration-500">
                Start Consultation
              </button>
            </div>
            <div className="order-1 md:order-2 relative">
              <div className="aspect-square bg-[#151515] flex items-center justify-center group cursor-pointer overflow-hidden">
                <div className="relative">
                  <div className="w-40 h-40 md:w-56 md:h-56 border border-[#d4af37] rotate-[15deg] group-hover:rotate-[75deg] transition-transform duration-700"></div>
                  <div className="absolute inset-4 w-32 h-32 md:w-48 md:h-48 border border-[#d4af37] rotate-[15deg] group-hover:rotate-[75deg] transition-transform duration-700 delay-75"></div>
                  <div className="absolute inset-8 w-16 h-16 md:w-24 md:h-24 bg-[#d4af37] rotate-[15deg] group-hover:rotate-[75deg] group-hover:scale-110 transition-transform duration-700 delay-150"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 px-4 md:px-8 border-t border-[#d4af37]/20">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-xs tracking-[0.3em] uppercase text-[#666] mb-6">More Pages</p>
          <div className="flex flex-wrap justify-center gap-4">
            {['/6', '/7', '/8', '/9', '/10'].map((page) => (
              <a 
                key={page} 
                href={page}
                className="px-4 py-2 border border-[#d4af37] hover:bg-[#d4af37] hover:text-[#0c0c0c] transition-all duration-300 text-sm tracking-wider uppercase hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]"
              >
                {page}
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-12 md:py-16 px-4 md:px-8 border-t border-[#d4af37]/20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <span className="text-xl tracking-[0.2em] uppercase font-light">Aurum</span>
          <p className="text-[#444] text-sm tracking-wider">© 2024 Aurum Jewelry. New York · London · Paris</p>
          <div className="flex gap-8 text-sm tracking-wider">
            <a href="#" className="hover:text-[#d4af37] transition-colors duration-300">Instagram</a>
            <a href="#" className="hover:text-[#d4af37] transition-colors duration-300">Pinterest</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
