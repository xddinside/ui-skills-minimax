"use client";
import { useState } from "react";

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#ffffff] text-[#000000] font-sans">
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#ffffff]/90 backdrop-blur-sm border-b-2 border-[#000000]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 md:py-5 flex justify-between items-center">
          <span className="text-xl md:text-2xl font-bold tracking-tighter uppercase cursor-pointer hover:tracking-tight">
            <span className="inline-block transition-transform duration-200 hover:scale-105">Helvetica Co.</span>
          </span>
          <button 
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="space-y-1.5">
              <span className={`block w-6 h-0.5 bg-[#000] transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-[#000] transition-all duration-200 ${menuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-[#000] transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
          <nav className={`fixed md:static inset-0 bg-[#ffffff]/98 md:bg-transparent flex flex-col md:flex-row justify-center md:justify-end items-center gap-8 text-sm font-bold uppercase tracking-wider transition-all duration-300 ${menuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full md:opacity-100 md:translate-x-0'}`}>
            <a href="#" className="hover:underline underline-offset-4 transition-all duration-200 hover:scale-105" onClick={() => setMenuOpen(false)}>Work</a>
            <a href="#" className="hover:underline underline-offset-4 transition-all duration-200 hover:scale-105" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#" className="hover:underline underline-offset-4 transition-all duration-200 hover:scale-105" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#" className="hover:underline underline-offset-4 transition-all duration-200 hover:scale-105" onClick={() => setMenuOpen(false)}>Contact</a>
            <button className="md:hidden absolute top-4 right-4 p-2" onClick={() => setMenuOpen(false)}>
              <span className="text-4xl">×</span>
            </button>
          </nav>
        </div>
      </header>

      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
            <div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight mb-8">
                LESS<br/>IS<br/>MORE
              </h1>
              <p className="text-lg md:text-xl leading-relaxed max-w-md mb-10">
                We believe in the power of subtraction. By removing the unnecessary, we reveal the essential.
              </p>
              <div className="flex gap-4">
                <button className="bg-[#000000] text-[#ffffff] px-8 py-4 text-sm font-bold uppercase tracking-wider hover:bg-[#ff3333] transition-all duration-200 hover:-translate-y-1 hover:shadow-lg active:translate-y-0">
                  Our Work
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-[#f5f5f5] flex items-center justify-center overflow-hidden group cursor-pointer">
                <div className="grid grid-cols-2 gap-1 p-2">
                  {[
                    { bg: 'bg-[#000000]', hover: 'group-hover:bg-[#ff3333]' },
                    { bg: 'bg-[#ff3333]', hover: 'group-hover:bg-[#000000]' },
                    { bg: 'bg-[#ff3333]', hover: 'group-hover:bg-[#000000]' },
                    { bg: 'bg-[#000000]', hover: 'group-hover:bg-[#ff3333]' }
                  ].map((item, i) => (
                    <div 
                      key={i} 
                      className={`w-16 h-16 md:w-24 md:h-24 ${item.bg} ${item.hover} transition-all duration-300 group-hover:scale-110`}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8 bg-[#000000] text-[#ffffff]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 md:gap-12">
            {[
              { num: "142", label: "Projects" },
              { num: "08", label: "Years" },
              { num: "03", label: "Awards" },
              { num: "01", label: "Philosophy" }
            ].map((item, i) => (
              <div key={i} className="border-l-2 border-[#ffffff] pl-6 group hover:border-[#ff3333] transition-colors duration-300 cursor-pointer">
                <p className="text-4xl md:text-5xl font-bold mb-2 group-hover:text-[#ff3333] transition-colors duration-300">{item.num}</p>
                <p className="text-sm uppercase tracking-wider">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-px bg-[#e5e5e5]">
            {[
              { title: "Brand Identity", desc: "Visual systems that communicate clearly" },
              { title: "Digital Design", desc: "Websites and applications" },
              { title: "Print Design", desc: "Publications and packaging" }
            ].map((item, i) => (
              <div key={i} className="bg-[#ffffff] p-8 md:p-12 hover:bg-[#f5f5f5] transition-all duration-200 cursor-pointer group">
                <span className="text-xs font-bold tracking-wider uppercase text-[#ff3333] mb-4 block group-hover:translate-x-2 transition-transform duration-200">0{i + 1}</span>
                <h3 className="text-2xl md:text-3xl font-bold mb-3 group-hover:text-[#ff3333] transition-colors duration-200">{item.title}</h3>
                <p className="text-[#666]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8 bg-[#f5f5f5]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
            DESIGN<br/>IS<br/>INTELLIGENCE<br/>MADE VISIBLE
          </h2>
          <p className="text-lg text-[#666] mb-10 max-w-lg mx-auto">
            We create timeless solutions that stand the test of time. Simplicity is the ultimate sophistication.
          </p>
          <button className="bg-[#000000] text-[#ffffff] px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-[#ff3333] transition-all duration-200 hover:-translate-y-1 hover:shadow-lg active:translate-y-0">
            Get in Touch
          </button>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-bold tracking-[0.3em] uppercase text-[#999] mb-10">Selected Clients</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-12 items-center">
            {['Client One', 'Client Two', 'Client Three', 'Client Four', 'Client Five'].map((client, i) => (
              <div key={i} className="text-center md:text-left group cursor-pointer">
                <span className="text-xl md:text-2xl font-bold tracking-tighter text-[#e5e5e5] group-hover:text-[#000000] transition-colors duration-300">{client}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 px-4 md:px-8 border-t-2 border-[#000000]">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-xs font-bold tracking-[0.3em] uppercase text-[#999] mb-6">More Pages</p>
          <div className="flex flex-wrap justify-center gap-4">
            {['/6', '/7', '/8', '/9', '/10'].map((page) => (
              <a 
                key={page} 
                href={page}
                className="px-4 py-2 border-2 border-[#000000] hover:bg-[#000000] hover:text-[#ffffff] transition-all duration-200 font-bold uppercase text-sm tracking-wider hover:-translate-y-1 hover:shadow-md"
              >
                {page}
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-12 md:py-16 px-4 md:px-8 border-t-2 border-[#000000]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <span className="text-xl font-bold tracking-tighter uppercase">Helvetica Co.</span>
          <div className="flex gap-8 text-sm font-bold uppercase tracking-wider">
            <a href="#" className="hover:text-[#ff3333] transition-colors duration-200 hover:scale-110 inline-block">IG</a>
            <a href="#" className="hover:text-[#ff3333] transition-colors duration-200 hover:scale-110 inline-block">LI</a>
            <a href="#" className="hover:text-[#ff3333] transition-colors duration-200 hover:scale-110 inline-block">BE</a>
          </div>
          <p className="text-sm">© 2024 Helvetica Co.</p>
        </div>
      </footer>
    </main>
  );
}
