"use client";
import { useState } from "react";

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#f5f0e8] text-[#1a1a1a] font-sans">
      <header className="border-b-8 border-[#1a1a1a] py-4 px-4 md:py-6 md:px-8 flex justify-between items-center sticky top-0 bg-[#f5f0e8] z-50">
        <h1 className="text-3xl md:text-4xl font-black tracking-tighter uppercase">Raw.</h1>
        <button 
          className="md:hidden p-2 border-4 border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-[#f5f0e8] transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="space-y-1.5 px-1">
            <span className={`block w-6 h-0.5 bg-current transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-current ${menuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-current transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </div>
        </button>
        <nav className={`fixed md:static inset-0 bg-[#f5f0e8] md:bg-transparent flex md:flex flex-col md:flex-row justify-center md:justify-end items-center gap-8 md:gap-8 text-xl md:text-xl font-bold uppercase transition-transform duration-300 ${menuOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}`}>
          <a href="#" className="hover:underline decoration-4 underline-offset-4" onClick={() => setMenuOpen(false)}>Work</a>
          <a href="#" className="hover:underline decoration-4 underline-offset-4" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#" className="hover:underline decoration-4 underline-offset-4" onClick={() => setMenuOpen(false)}>Contact</a>
          <button className="md:hidden absolute top-4 right-4 p-2" onClick={() => setMenuOpen(false)}>
            <span className="text-4xl">×</span>
          </button>
        </nav>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[70vh] lg:min-h-[80vh]">
        <div className="p-6 md:p-12 flex flex-col justify-center border-r-0 lg:border-r-8 border-[#1a1a1a]">
          <p className="text-base md:text-xl font-bold uppercase tracking-widest mb-4 text-[#e63946]">Est. 2024</p>
          <h2 className="text-5xl md:text-7xl lg:text-9xl font-black leading-[0.85] tracking-tighter mb-6 md:mb-8">
            DESIGN<br />WITHOUT<br /><span className="text-[#e63946]">FILTER</span>
          </h2>
          <p className="text-lg md:text-2xl font-medium max-w-lg leading-relaxed">
            We strip away the unnecessary. What remains is raw, honest design that demands attention.
          </p>
          <button className="mt-8 md:mt-12 bg-[#1a1a1a] text-[#f5f0e8] text-lg md:text-xl font-black uppercase py-4 md:py-6 px-6 md:px-10 hover:bg-[#e63946] transition-colors duration-200 w-fit">
            See Our Work →
          </button>
        </div>
        <div className="bg-[#1a1a1a] flex items-center justify-center p-6 md:p-12 relative overflow-hidden min-h-[300px] lg:min-h-auto">
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 40px,
              #f5f0e8 40px,
              #f5f0e8 41px
            )`
          }}></div>
          <div className="text-[#f5f0e8] text-[8rem] md:text-[12rem] lg:text-[15rem] font-black leading-none tracking-tighter opacity-30 rotate-90 lg:rotate-0">
            RAW
          </div>
        </div>
      </section>

      <section className="border-t-8 border-[#1a1a1a] py-16 md:py-24 px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12">
          {[
            { num: "01", title: "Brutal Truth", desc: "No fluff. Just facts." },
            { num: "02", title: "Bold Moves", desc: "Play loud or go home." },
            { num: "03", title: "Real Impact", desc: "Design that hits hard." }
          ].map((item) => (
            <div key={item.num} className="border-4 border-[#1a1a1a] p-6 md:p-8 hover:bg-[#1a1a1a] hover:text-[#f5f0e8] transition-colors duration-200 group cursor-pointer">
              <span className="text-5xl md:text-6xl font-black tracking-tighter text-[#e63946] group-hover:text-[#e63946]">{item.num}</span>
              <h3 className="text-2xl md:text-3xl font-black uppercase mt-3 md:mt-4 mb-2">{item.title}</h3>
              <p className="text-lg md:text-xl font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#1a1a1a] text-[#f5f0e8] py-16 md:py-24 px-4 md:px-8 border-t-8 border-[#e63946]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-base md:text-xl font-bold uppercase tracking-widest mb-6 md:mb-8 text-[#e63946]">Get Started</p>
          <h2 className="text-4xl md:text-6xl lg:text-8xl font-black leading-none tracking-tighter mb-8 md:mb-12">
            READY TO<br />BREAK THINGS?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center">
            <button className="bg-[#f5f0e8] text-[#1a1a1a] text-lg md:text-xl font-black uppercase py-4 md:py-5 px-8 md:px-12 hover:bg-[#e63946] hover:text-[#f5f0e8] transition-colors duration-200">
              Start Project
            </button>
            <button className="border-4 border-[#f5f0e8] text-[#f5f0e8] text-lg md:text-xl font-black uppercase py-4 md:py-5 px-8 md:px-12 hover:bg-[#f5f0e8] hover:text-[#1a1a1a] transition-colors duration-200">
              Learn More
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t-8 border-[#1a1a1a] py-6 md:py-8 px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0">
        <p className="text-base md:text-lg font-bold uppercase">© 2024 Raw Design Co.</p>
        <div className="flex gap-4 md:gap-6 text-base md:text-lg font-bold uppercase">
          <a href="#" className="hover:text-[#e63946] transition-colors">IG</a>
          <a href="#" className="hover:text-[#e63946] transition-colors">TW</a>
          <a href="#" className="hover:text-[#e63946] transition-colors">LI</a>
        </div>
      </footer>
    </main>
  );
}
