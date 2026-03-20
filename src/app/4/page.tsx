"use client";
import { useState } from "react";

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#0d0d0d] text-[#f5f0e8] font-serif">
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0d0d0d]/90 backdrop-blur-sm border-b border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 md:py-6 flex justify-between items-center">
          <span className="text-xl md:text-2xl tracking-[0.2em] uppercase font-light">Maison</span>
          <button 
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="space-y-1.5">
              <span className={`block w-6 h-0.5 bg-[#f5f0e8] transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-[#f5f0e8] ${menuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-[#f5f0e8] transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
          <nav className={`fixed md:static inset-0 bg-[#0d0d0d]/95 md:bg-transparent flex flex-col md:flex-row justify-center md:justify-end items-center gap-8 text-sm tracking-[0.15em] uppercase text-[#888] transition-transform duration-300 ${menuOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}`}>
            <a href="#" className="hover:text-[#f5f0e8] transition-colors text-lg md:text-sm" onClick={() => setMenuOpen(false)}>Collections</a>
            <a href="#" className="hover:text-[#f5f0e8] transition-colors text-lg md:text-sm" onClick={() => setMenuOpen(false)}>Atelier</a>
            <a href="#" className="hover:text-[#f5f0e8] transition-colors text-lg md:text-sm" onClick={() => setMenuOpen(false)}>Maison</a>
            <a href="#" className="hover:text-[#f5f0e8] transition-colors text-lg md:text-sm" onClick={() => setMenuOpen(false)}>Contact</a>
            <button className="md:hidden absolute top-4 right-4 p-2" onClick={() => setMenuOpen(false)}>
              <span className="text-4xl text-[#f5f0e8]">×</span>
            </button>
          </nav>
        </div>
      </header>

      <section className="min-h-screen flex items-center justify-center px-4 md:px-8 pt-24 pb-16 relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 right-1/4 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-gradient-radial from-[#c9a962]/10 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 left-1/4 w-[200px] md:w-[400px] h-[200px] md:h-[400px] bg-gradient-radial from-[#8b7355]/10 to-transparent rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <p className="text-[#c9a962] text-xs md:text-sm tracking-[0.4em] uppercase mb-6 md:mb-8">Establised · Paris · 1924</p>
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-light leading-[1.1] mb-8 md:mb-10">
            The Art of<br/>
            <span className="italic text-[#c9a962]">Timeless</span> Elegance
          </h1>
          <p className="text-[#888] text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-8 md:mb-12">
            Crafting exceptional experiences for the discerning few. Where heritage meets innovation, and every detail tells a story.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-6 justify-center">
            <button className="bg-[#f5f0e8] text-[#0d0d0d] px-8 md:px-12 py-3 md:py-4 text-sm tracking-[0.2em] uppercase hover:bg-[#c9a962] transition-colors duration-500">
              Explore Collections
            </button>
            <button className="border border-[#333] text-[#f5f0e8] px-8 md:px-12 py-3 md:py-4 text-sm tracking-[0.2em] uppercase hover:border-[#c9a962] hover:text-[#c9a962] transition-colors duration-500">
              Book Appointment
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-32 px-4 md:px-8 border-t border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 md:gap-24 items-center">
            <div className="aspect-[3/4] bg-[#151515] relative overflow-hidden order-2 md:order-1">
              <div className="absolute inset-0 bg-gradient-to-br from-[#c9a962]/20 to-transparent"></div>
              <div className="absolute bottom-8 md:bottom-12 left-8 md:left-12">
                <p className="text-[#c9a962] text-xs tracking-[0.3em] uppercase mb-2">Signature</p>
                <p className="text-2xl md:text-3xl font-light">L'Héritage</p>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <p className="text-[#c9a962] text-xs tracking-[0.3em] uppercase mb-4 md:mb-6">Our Craft</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-light mb-6 md:mb-8 leading-[1.2]">
                A Century of<br/>Excellence
              </h2>
              <p className="text-[#888] leading-relaxed mb-6 md:mb-8 text-sm md:text-base">
                Since 1924, Maison has been the standard-bearer for refined luxury. Our master artisans dedicate countless hours to perfecting each piece, ensuring that every creation embodies the pinnacle of craftsmanship.
              </p>
              <p className="text-[#888] leading-relaxed mb-8 md:mb-12 text-sm md:text-base">
                From our Parisian atelier to discerning collections worldwide, we continue to honor the traditions that define true luxury while embracing the innovations of tomorrow.
              </p>
              <a href="#" className="text-[#c9a962] text-sm tracking-[0.2em] uppercase border-b border-[#c9a962] pb-1 hover:text-[#f5f0e8] hover:border-[#f5f0e8] transition-colors">
                Discover Our Story
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-32 px-4 md:px-8 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-[#c9a962] text-xs tracking-[0.4em] uppercase mb-10 md:mb-16">Curated Collections</p>
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {[
              { title: "Haute Joaillerie", subtitle: "Exceptional pieces" },
              { title: "Horlogerie", subtitle: "Time redefined" },
              { title: "Maison Fragrance", subtitle: "Signature scents" }
            ].map((item, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[4/5] bg-[#151515] mb-4 md:mb-6 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] to-transparent opacity-60"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-5xl md:text-6xl text-[#222] group-hover:text-[#c9a962] transition-colors duration-700">{i + 1}</span>
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-light mb-1 group-hover:text-[#c9a962] transition-colors">{item.title}</h3>
                <p className="text-[#666] text-sm tracking-wider">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-32 px-4 md:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[#c9a962] text-xs tracking-[0.4em] uppercase mb-6 md:mb-8">Private Client</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light mb-6 md:mb-8 leading-[1.2]">
            An Invitation to<br/>Exclusivity
          </h2>
          <p className="text-[#888] leading-relaxed mb-8 md:mb-12 text-sm md:text-base">
            Our Private Client services offer bespoke experiences tailored to your most discerning requirements. From exclusive previews to personalized consultations, discover a world reserved for the exceptional.
          </p>
          <button className="bg-[#f5f0e8] text-[#0d0d0d] px-8 md:px-12 py-3 md:py-4 text-sm tracking-[0.2em] uppercase hover:bg-[#c9a962] transition-colors duration-500">
            Inquire Now
          </button>
        </div>
      </section>

      <footer className="py-10 md:py-16 px-4 md:px-8 border-t border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8">
          <span className="text-xl tracking-[0.2em] uppercase font-light">Maison</span>
          <p className="text-[#444] text-sm tracking-wider">© 2024 Maison. Paris · New York · Tokyo</p>
          <div className="flex gap-6 md:gap-8 text-sm tracking-wider text-[#666]">
            <a href="#" className="hover:text-[#c9a962] transition-colors">Instagram</a>
            <a href="#" className="hover:text-[#c9a962] transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
