"use client";
import { useState } from "react";

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#faf7f2] text-[#2d3a2d] font-serif">
      <nav className="py-6 md:py-8 px-4 md:px-8 flex justify-between items-center sticky top-0 bg-[#faf7f2]/95 backdrop-blur-sm z-50">
        <div className="flex items-center gap-3">
          <svg className="w-8 md:w-10 h-8 md:h-10 text-[#5a7a5a]" viewBox="0 0 40 40" fill="currentColor">
            <path d="M20 0C20 0 8 12 8 22C8 28.627 13.373 34 20 34C26.627 34 32 28.627 32 22C32 12 20 0 20 0Z"/>
            <path d="M20 10C20 10 14 18 14 24C14 27.314 16.686 30 20 30C23.314 30 26 27.314 26 24C26 18 20 10 20 10Z" opacity="0.6"/>
          </svg>
          <span className="text-xl md:text-2xl font-light tracking-wide">Verdant</span>
        </div>
        <button 
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="space-y-1.5">
            <span className={`block w-6 h-0.5 bg-[#2d3a2d] transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-[#2d3a2d] ${menuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-[#2d3a2d] transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </div>
        </button>
        <div className={`fixed md:static inset-0 bg-[#faf7f2] md:bg-transparent flex md:flex flex-col md:flex-row justify-center md:justify-end items-center gap-8 md:gap-10 text-lg font-light transition-transform duration-300 ${menuOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}`}>
          <a href="#" className="hover:text-[#5a7a5a] transition-colors" onClick={() => setMenuOpen(false)}>Our Story</a>
          <a href="#" className="hover:text-[#5a7a5a] transition-colors" onClick={() => setMenuOpen(false)}>Gardens</a>
          <a href="#" className="hover:text-[#5a7a5a] transition-colors" onClick={() => setMenuOpen(false)}>Shop</a>
          <a href="#" className="hover:text-[#5a7a5a] transition-colors" onClick={() => setMenuOpen(false)}>Visit</a>
          <button className="md:hidden absolute top-6 right-6 p-2" onClick={() => setMenuOpen(false)}>
            <span className="text-4xl">×</span>
          </button>
        </div>
      </nav>

      <section className="px-4 md:px-8 py-12 md:py-16 lg:py-24 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <p className="text-[#5a7a5a] font-light tracking-[0.2em] uppercase text-xs md:text-sm mb-4 md:mb-6">Est. 1987 · Portland, Oregon</p>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-light leading-[1.1] mb-6 md:mb-8">
              Where <span className="italic text-[#8b6914]">nature</span> meets<br/>intentional living
            </h1>
            <p className="text-base md:text-lg text-[#5a6b5a] leading-relaxed max-w-md mb-8 md:mb-10">
              We cultivate serene spaces that breathe. Our botanical designs transform ordinary environments into sanctuaries of calm.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <button className="bg-[#2d3a2d] text-[#faf7f2] px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-light hover:bg-[#5a7a5a] transition-colors duration-300">
                Explore Gardens
              </button>
              <button className="border border-[#2d3a2d] px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-light hover:bg-[#2d3a2d] hover:text-[#faf7f2] transition-colors duration-300">
                Our Philosophy
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] bg-[#e8efe8] rounded-[1.5rem] md:rounded-[2rem] overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-[#d4e0d4] to-[#c4d8c4] flex items-center justify-center">
                <svg className="w-32 md:w-48 h-32 md:h-48 text-[#8ba88b]" viewBox="0 0 100 100" fill="currentColor" opacity="0.5">
                  <ellipse cx="50" cy="60" rx="35" ry="30"/>
                  <ellipse cx="50" cy="50" rx="25" ry="22" opacity="0.7"/>
                  <ellipse cx="50" cy="42" rx="15" ry="14" opacity="0.5"/>
                </svg>
              </div>
            </div>
            <div className="absolute -bottom-4 md:-bottom-6 -right-2 md:right-[-24px] bg-[#faf7f2] p-4 md:p-6 rounded-xl md:rounded-2xl shadow-lg max-w-[160px] md:max-w-[200px]">
              <p className="text-3xl md:text-4xl font-light text-[#8b6914]">25+</p>
              <p className="text-xs md:text-sm text-[#5a6b5a]">Acres of preserved wilderness</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#e8efe8] py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 md:mb-16">
            <p className="text-[#5a7a5a] font-light tracking-[0.2em] uppercase text-xs md:text-sm mb-3 md:mb-4">What We Offer</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light">Curated Experiences</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {[
              { title: "Private Retreats", desc: "Secluded cabins nestled in ancient forests" },
              { title: "Botanical Walks", desc: "Guided tours through curated garden collections" },
              { title: "Workshops", desc: "Learn the art of intentional plant curation" }
            ].map((item, i) => (
              <div key={i} className="bg-[#faf7f2] p-6 md:p-10 rounded-2xl md:rounded-3xl hover:shadow-xl transition-shadow duration-500 cursor-pointer">
                <div className="w-10 md:w-12 h-10 md:h-12 bg-[#d4e0d4] rounded-full mb-4 md:mb-6 flex items-center justify-center">
                  <span className="text-xl md:text-2xl text-[#5a7a5a]">{i + 1}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-light mb-3 md:mb-4">{item.title}</h3>
                <p className="text-sm md:text-base text-[#5a6b5a] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <svg className="w-12 md:w-16 h-12 md:h-16 mx-auto mb-6 md:mb-8 text-[#c9b896]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
          </svg>
          <blockquote className="text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed mb-6 md:mb-8">
            &ldquo;In every walk with nature, one receives far more than he seeks.&rdquo;
          </blockquote>
          <p className="text-base md:text-lg text-[#5a6b5a]">— John Muir</p>
        </div>
      </section>

      <section className="bg-[#2d3a2d] text-[#faf7f2] py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#8ba88b] font-light tracking-[0.2em] uppercase text-xs md:text-sm mb-4 md:mb-6">Join Our Community</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light mb-6 md:mb-8">Let Nature In</h2>
          <p className="text-base md:text-lg text-[#c4d8c4] mb-8 md:mb-10 max-w-lg mx-auto">
            Subscribe to receive seasonal updates, garden guides, and exclusive invitations to members-only events.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 md:gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Your email address"
              className="flex-1 px-5 md:px-6 py-3 md:py-4 bg-transparent border border-[#8ba88b] text-[#faf7f2] placeholder-[#8ba88b] focus:outline-none focus:border-[#faf7f2] text-base"
            />
            <button className="bg-[#faf7f2] text-[#2d3a2d] px-6 md:px-8 py-3 md:py-4 font-light hover:bg-[#8b6914] hover:text-[#faf7f2] transition-colors duration-300 text-base">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <footer className="py-10 md:py-12 px-4 md:px-8 border-t border-[#d4e0d4]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
          <div className="flex items-center gap-3">
            <svg className="w-8 h-8 text-[#5a7a5a]" viewBox="0 0 40 40" fill="currentColor">
              <path d="M20 0C20 0 8 12 8 22C8 28.627 13.373 34 20 34C26.627 34 32 28.627 32 22C32 12 20 0 20 0Z"/>
            </svg>
            <span className="text-lg font-light">Verdant</span>
          </div>
          <p className="text-[#5a6b5a] text-sm">© 2024 Verdant Gardens. All rights reserved.</p>
          <div className="flex gap-4 md:gap-6">
            <a href="#" className="text-[#5a7a5a] hover:text-[#2d3a2d] text-sm md:text-base">Instagram</a>
            <a href="#" className="text-[#5a7a5a] hover:text-[#2d3a2d] text-sm md:text-base">Pinterest</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
