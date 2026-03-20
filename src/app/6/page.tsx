"use client";
import { useState } from "react";

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#e8e4de] text-[#1a1a1a] font-sans">
      <header className="border-b-4 border-[#1a1a1a] py-4 md:py-6 px-4 md:px-8 flex justify-between items-center sticky top-0 bg-[#e8e4de] z-50">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight uppercase group cursor-pointer">
          <span className="inline-block transition-transform duration-300 group-hover:scale-110">Structure.</span>
        </h1>
        <button 
          className="md:hidden p-2 border-2 border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-[#e8e4de] transition-all duration-200 active:scale-95"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="space-y-1.5 px-1">
            <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </div>
        </button>
        <nav className={`fixed md:static inset-0 bg-[#e8e4de] md:bg-transparent flex md:flex flex-col md:flex-row justify-center md:justify-end items-center gap-6 md:gap-8 text-base md:text-lg font-medium uppercase tracking-wide transition-all duration-500 ${menuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full md:opacity-100 md:translate-x-0'}`}>
          <a href="#" className="hover:underline underline-offset-4 decoration-2 transition-all duration-200 hover:scale-105" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#" className="hover:underline underline-offset-4 decoration-2 transition-all duration-200 hover:scale-105" onClick={() => setMenuOpen(false)}>Studio</a>
          <a href="#" className="hover:underline underline-offset-4 decoration-2 transition-all duration-200 hover:scale-105" onClick={() => setMenuOpen(false)}>Contact</a>
          <button className="md:hidden absolute top-4 right-4 p-2" onClick={() => setMenuOpen(false)}>
            <span className="text-4xl">×</span>
          </button>
        </nav>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-12 min-h-[70vh] lg:min-h-[85vh]">
        <div className="lg:col-span-7 p-6 md:p-10 lg:p-16 flex flex-col justify-center border-b-4 lg:border-b-0 lg:border-r-4 border-[#1a1a1a]">
          <p className="text-sm md:text-base font-medium uppercase tracking-[0.2em] mb-4 text-[#6b6b6b]">Est. 2019 · London</p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1] tracking-tight mb-6 md:mb-8">
            BUILT TO<br/>LAST
          </h2>
          <p className="text-lg md:text-xl text-[#4a4a4a] max-w-md leading-relaxed mb-8">
            Architecture that stands the test of time. We design structures that balance form, function, and the human experience.
          </p>
          <div className="flex gap-4">
            <button className="bg-[#1a1a1a] text-[#e8e4de] px-6 md:px-8 py-3 md:py-4 text-sm md:text-base font-bold uppercase tracking-wider hover:bg-[#c45c3e] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:translate-y-0 active:shadow-none">
              View Projects
            </button>
            <button className="border-2 border-[#1a1a1a] px-6 md:px-8 py-3 md:py-4 text-sm md:text-base font-bold uppercase tracking-wider hover:bg-[#1a1a1a] hover:text-[#e8e4de] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:translate-y-0 active:shadow-none">
              Our Approach
            </button>
          </div>
        </div>
        <div className="lg:col-span-5 bg-[#1a1a1a] relative overflow-hidden group">
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 20px,
              #e8e4de 20px,
              #e8e4de 21px
            )`
          }}></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 md:w-48 md:h-48 border-8 border-[#e8e4de] rotate-45 transition-transform duration-700 ease-out group-hover:rotate-[225deg]"></div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 border-b-4 border-[#1a1a1a]">
        {[
          { num: "01", title: "Residential", desc: "Homes designed for living" },
          { num: "02", title: "Commercial", desc: "Spaces that inspire" },
          { num: "03", title: "Cultural", desc: "Buildings for community" }
        ].map((item, i) => (
          <div key={item.num} className={`p-6 md:p-10 border-b-4 md:border-b-0 border-[#1a1a1a] ${i !== 2 ? 'md:border-r-4' : ''} hover:bg-[#1a1a1a] hover:text-[#e8e4de] transition-all duration-300 cursor-pointer group`}>
            <span className="text-4xl md:text-5xl font-bold text-[#c45c3e] group-hover:text-[#c45c3e] block transition-transform duration-300 group-hover:scale-110">{item.num}</span>
            <h3 className="text-xl md:text-2xl font-bold mt-3 md:mt-4 mb-2">{item.title}</h3>
            <p className="text-[#6b6b6b] group-hover:text-[#a0a0a0] transition-colors duration-300">{item.desc}</p>
          </div>
        ))}
      </section>

      <section className="bg-[#1a1a1a] text-[#e8e4de] py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div>
              <p className="text-[#c45c3e] text-sm tracking-[0.2em] uppercase mb-4">Featured Project</p>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">The Concrete<br/>House</h2>
              <p className="text-[#a0a0a0] leading-relaxed mb-8">
                A striking residential project that blends raw concrete with warm timber interiors. Located in the English countryside, this 4,500 sq ft family home demonstrates our commitment to honest materials and thoughtful design.
              </p>
              <a href="#" className="inline-block border-b-2 border-[#c45c3e] pb-1 text-[#c45c3e] hover:text-[#e8e4de] hover:border-[#e8e4de] transition-all duration-300 hover:scale-105">
                Explore Project →
              </a>
            </div>
            <div className="aspect-square bg-[#2a2a2a] rounded-lg flex items-center justify-center group cursor-pointer overflow-hidden">
              <div className="w-20 h-20 border-4 border-[#c45c3e] rotate-[15deg] transition-transform duration-500 group-hover:rotate-[75deg]"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8 border-t-4 border-[#1a1a1a]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#c45c3e] text-sm tracking-[0.2em] uppercase mb-6">Get in Touch</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
            LET'S BUILD<br/>SOMETHING
          </h2>
          <p className="text-[#6b6b6b] mb-10 max-w-md mx-auto">
            Have a project in mind? We'd love to hear about it.
          </p>
          <button className="bg-[#1a1a1a] text-[#e8e4de] px-10 py-4 text-base font-bold uppercase tracking-wider hover:bg-[#c45c3e] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:translate-y-0 active:shadow-none">
            Start a Conversation
          </button>
        </div>
      </section>

      <section className="py-8 px-4 md:px-8 border-t-4 border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-xs tracking-[0.3em] uppercase text-[#6b6b6b] mb-6">More Pages</p>
          <div className="flex flex-wrap justify-center gap-4">
            {['/6', '/7', '/8', '/9', '/10'].map((page) => (
              <a 
                key={page} 
                href={page}
                className="px-4 py-2 border-2 border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-[#e8e4de] transition-all duration-300 font-bold uppercase text-sm hover:-translate-y-1 hover:shadow-md active:translate-y-0"
              >
                {page}
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t-4 border-[#1a1a1a] py-8 px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-base font-bold uppercase">© 2024 Structure Architects</p>
        <div className="flex gap-6 text-sm font-medium uppercase">
          <a href="#" className="hover:text-[#c45c3e] transition-colors duration-300 hover:scale-110 inline-block">IG</a>
          <a href="#" className="hover:text-[#c45c3e] transition-colors duration-300 hover:scale-110 inline-block">LI</a>
          <a href="#" className="hover:text-[#c45c3e] transition-colors duration-300 hover:scale-110 inline-block">BE</a>
        </div>
      </footer>
    </main>
  );
}
