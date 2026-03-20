"use client";
import { useState } from "react";

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#f7f3ef] text-[#3d3530] font-serif">
      <nav className="py-6 md:py-8 px-4 md:px-8 flex justify-between items-center sticky top-0 bg-[#f7f3ef]/95 backdrop-blur-sm z-50">
        <div className="flex items-center gap-3 group cursor-pointer">
          <svg className="w-8 md:w-10 h-8 md:h-10 text-[#c4704a] transition-transform duration-500 group-hover:rotate-12" viewBox="0 0 40 40" fill="currentColor">
            <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="2"/>
            <circle cx="20" cy="20" r="12" fill="none" stroke="currentColor" strokeWidth="2"/>
            <circle cx="20" cy="20" r="6" fill="currentColor"/>
          </svg>
          <span className="text-xl md:text-2xl font-light tracking-wide">Terra</span>
        </div>
        <button 
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="space-y-1.5">
            <span className={`block w-6 h-0.5 bg-[#3d3530] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-[#3d3530] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-[#3d3530] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </div>
        </button>
        <div className={`fixed md:static inset-0 bg-[#f7f3ef]/98 md:bg-transparent flex flex-col md:flex-row justify-center md:justify-end items-center gap-8 text-base md:text-lg font-light transition-all duration-500 ${menuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full md:opacity-100 md:translate-x-0'}`}>
          <a href="#" className="hover:text-[#c4704a] transition-colors duration-300" onClick={() => setMenuOpen(false)}>Shop</a>
          <a href="#" className="hover:text-[#c4704a] transition-colors duration-300" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#" className="hover:text-[#c4704a] transition-colors duration-300" onClick={() => setMenuOpen(false)}>Workshops</a>
          <a href="#" className="hover:text-[#c4704a] transition-colors duration-300" onClick={() => setMenuOpen(false)}>Visit</a>
          <button className="md:hidden absolute top-6 right-6 p-2" onClick={() => setMenuOpen(false)}>
            <span className="text-4xl">×</span>
          </button>
        </div>
      </nav>

      <section className="px-4 md:px-8 py-12 md:py-20 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
          <div>
            <p className="text-[#c4704a] text-sm tracking-[0.2em] uppercase mb-4">Handcrafted in Oaxaca</p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light leading-[1.1] mb-6 md:mb-8">
              Earth &<br/>Fire
            </h1>
            <p className="text-lg text-[#6b6560] leading-relaxed max-w-md mb-8 md:mb-10">
              Hand-thrown pottery celebrating ancient techniques. Each piece carries the warmth of human hands and the soul of traditional craftsmanship.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <button className="bg-[#3d3530] text-[#f7f3ef] px-8 py-4 text-base font-light hover:bg-[#c4704a] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:translate-y-0">
                Explore Collection
              </button>
              <button className="border border-[#3d3530] px-8 py-4 text-base font-light hover:bg-[#3d3530] hover:text-[#f7f3ef] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:translate-y-0">
                Our Story
              </button>
            </div>
          </div>
          <div className="relative group">
            <div className="aspect-[4/5] bg-[#e8dfd6] rounded-[3rem] overflow-hidden">
              <div className="w-full h-full flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                <svg className="w-40 h-40 md:w-56 md:h-56 text-[#c4704a] transition-transform duration-500 group-hover:scale-110" viewBox="0 0 100 100" fill="currentColor" opacity="0.6">
                  <ellipse cx="50" cy="55" rx="35" ry="30"/>
                  <ellipse cx="50" cy="50" rx="25" ry="22" opacity="0.7"/>
                  <ellipse cx="50" cy="45" rx="15" ry="12" opacity="0.5"/>
                </svg>
              </div>
            </div>
            <div className="absolute -bottom-4 md:-bottom-6 -left-2 md:left-[-30px] bg-[#f7f3ef] p-4 md:p-6 rounded-2xl shadow-lg transition-transform duration-300 hover:scale-105">
              <p className="text-3xl md:text-4xl font-light text-[#c4704a]">50+</p>
              <p className="text-xs md:text-sm text-[#6b6560]">Years of tradition</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8 bg-[#e8dfd6]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <p className="text-[#c4704a] text-sm tracking-[0.2em] uppercase mb-3 md:mb-4">The Collection</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light">Handcrafted Pieces</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {[
              { title: "Vessels", desc: "Functional art for everyday use" },
              { title: "Tableware", desc: "Elevate your dining experience" },
              { title: "Decor", desc: "Sculptural pieces for the home" }
            ].map((item, i) => (
              <div key={i} className="bg-[#f7f3ef] p-6 md:p-10 rounded-2xl md:rounded-3xl hover:shadow-xl transition-all duration-500 cursor-pointer group hover:-translate-y-2">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-[#d4c4b6] rounded-full mb-5 md:mb-6 flex items-center justify-center group-hover:bg-[#c4704a] transition-colors duration-300">
                  <span className="text-2xl md:text-3xl text-[#c4704a] group-hover:text-[#f7f3ef] transition-colors duration-300">{i + 1}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-light mb-2 md:mb-3 group-hover:text-[#c4704a] transition-colors duration-300">{item.title}</h3>
                <p className="text-[#6b6560] text-sm md:text-base">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <svg className="w-12 md:w-16 h-12 md:h-16 mx-auto mb-6 md:mb-8 text-[#c4704a] animate-pulse" viewBox="0 0 24 24" fill="currentColor" style={{animationDuration: '3s'}}>
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
          </svg>
          <blockquote className="text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed mb-6 md:mb-8">
            &ldquo;Working with clay is a meditation. Each piece holds the energy of its maker.&rdquo;
          </blockquote>
          <p className="text-lg text-[#6b6560]">— María Elena Gutiérrez, Master Potter</p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8 bg-[#3d3530] text-[#f7f3ef]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#c4704a] text-sm tracking-[0.2em] uppercase mb-4 md:mb-6">Workshops</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light mb-6 md:mb-8">Learn the Craft</h2>
          <p className="text-[#a09a95] mb-8 md:mb-10 max-w-lg mx-auto">
            Join us for an immersive experience in our Oaxaca studio. Learn traditional techniques from master artisans and create your own piece to take home.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <button className="bg-[#f7f3ef] text-[#3d3530] px-8 py-4 text-base font-light hover:bg-[#c4704a] hover:text-[#f7f3ef] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:translate-y-0">
              View Workshops
            </button>
            <button className="border border-[#f7f3ef] px-8 py-4 text-base font-light hover:bg-[#f7f3ef] hover:text-[#3d3530] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:translate-y-0">
              Gift a Workshop
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 md:mb-14">
            <p className="text-[#c4704a] text-sm tracking-[0.2em] uppercase mb-3 md:mb-4">Stay Connected</p>
            <h2 className="text-3xl md:text-4xl font-light">Join Our Community</h2>
          </div>
          <form className="flex flex-col sm:flex-row gap-3 md:gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Your email address"
              className="flex-1 px-5 md:px-6 py-3 md:py-4 bg-transparent border border-[#3d3530] text-[#3d3530] placeholder-[#9a948d] focus:outline-none focus:border-[#c4704a] focus:ring-2 focus:ring-[#c4704a]/20 text-base transition-all duration-300"
            />
            <button className="bg-[#3d3530] text-[#f7f3ef] px-8 py-3 md:py-4 font-light hover:bg-[#c4704a] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:translate-y-0">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <section className="py-8 px-4 md:px-8 border-t border-[#e0d8d0]">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-xs tracking-[0.3em] uppercase text-[#999] mb-6">More Pages</p>
          <div className="flex flex-wrap justify-center gap-4">
            {['/6', '/7', '/8', '/9', '/10'].map((page) => (
              <a 
                key={page} 
                href={page}
                className="px-4 py-2 border border-[#3d3530] hover:bg-[#3d3530] hover:text-[#f7f3ef] transition-all duration-300 text-sm uppercase hover:-translate-y-1 hover:shadow-md"
              >
                {page}
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-10 md:py-14 px-4 md:px-8 border-t border-[#e0d8d0]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3 group">
            <svg className="w-8 h-8 text-[#c4704a] transition-transform duration-500 group-hover:rotate-12" viewBox="0 0 40 40" fill="currentColor">
              <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="2"/>
              <circle cx="20" cy="20" r="12" fill="none" stroke="currentColor" strokeWidth="2"/>
              <circle cx="20" cy="20" r="6" fill="currentColor"/>
            </svg>
            <span className="text-lg font-light">Terra</span>
          </div>
          <p className="text-[#6b6560] text-sm">© 2024 Terra Ceramics. Handcrafted in Oaxaca.</p>
          <div className="flex gap-6">
            <a href="#" className="text-[#c4704a] hover:text-[#3d3530] transition-colors duration-300 hover:scale-110 inline-block">Instagram</a>
            <a href="#" className="text-[#c4704a] hover:text-[#3d3530] transition-colors duration-300 hover:scale-110 inline-block">Pinterest</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
