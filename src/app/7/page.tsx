"use client";
import { useState } from "react";

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#faf9f7] text-[#1a1a1a] font-serif">
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#faf9f7]/95 backdrop-blur-sm border-b border-[#e5e3df]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 md:py-5 flex justify-between items-center">
          <span className="text-xl md:text-2xl font-light tracking-[0.15em] uppercase cursor-default">
            <span className="inline-block transition-all duration-500 hover:tracking-[0.2em]">The Chronicle</span>
          </span>
          <button 
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="space-y-1.5">
              <span className={`block w-6 h-px bg-[#1a1a1a] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block w-6 h-px bg-[#1a1a1a] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block w-6 h-px bg-[#1a1a1a] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
          <nav className={`fixed md:static inset-0 bg-[#faf9f7]/98 md:bg-transparent flex flex-col md:flex-row justify-center md:justify-end items-center gap-8 text-sm tracking-widest uppercase transition-all duration-500 ${menuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full md:opacity-100 md:translate-x-0'}`}>
            <a href="#" className="hover:text-[#8b7355] transition-colors duration-300 text-lg md:text-sm hover:tracking-widest" onClick={() => setMenuOpen(false)}>Culture</a>
            <a href="#" className="hover:text-[#8b7355] transition-colors duration-300 text-lg md:text-sm hover:tracking-widest" onClick={() => setMenuOpen(false)}>Design</a>
            <a href="#" className="hover:text-[#8b7355] transition-colors duration-300 text-lg md:text-sm hover:tracking-widest" onClick={() => setMenuOpen(false)}>Travel</a>
            <a href="#" className="hover:text-[#8b7355] transition-colors duration-300 text-lg md:text-sm hover:tracking-widest" onClick={() => setMenuOpen(false)}>Style</a>
            <button className="md:hidden absolute top-4 right-4 p-2" onClick={() => setMenuOpen(false)}>
              <span className="text-4xl">×</span>
            </button>
          </nav>
        </div>
      </header>

      <section className="pt-28 md:pt-32 pb-12 md:pb-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 md:gap-12">
            <div className="lg:col-span-8">
              <p className="text-xs tracking-[0.3em] uppercase text-[#8b7355] mb-4">Cover Story</p>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-normal leading-[1.1] mb-6">
                The New Rules of<br/>Refined Living
              </h1>
              <p className="text-[#666] text-lg md:text-xl leading-relaxed max-w-xl mb-8">
                In an age of excess, a growing movement embraces the art of less. We explore the homes, habits, and philosophies of those who've found freedom in simplicity.
              </p>
              <a href="#" className="inline-block border-b border-[#1a1a1a] pb-1 text-sm tracking-widest uppercase hover:text-[#8b7355] hover:border-[#8b7355] transition-all duration-300 hover:pb-2">
                Read the Story
              </a>
            </div>
            <div className="lg:col-span-4 flex flex-col justify-end">
              <div className="aspect-[3/4] bg-[#e8e5e0] mb-6 overflow-hidden group">
                <div className="w-full h-full flex items-center justify-center text-[#c4c0b8] group-hover:scale-110 transition-transform duration-700">
                  <span className="text-6xl">✦</span>
                </div>
              </div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#999]">Photography by</p>
              <p className="text-base">Elena Morozova</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 px-4 md:px-8 border-t border-[#e5e3df]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10 md:mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-[#8b7355]">This Week</p>
            <div className="w-24 h-px bg-[#1a1a1a]"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {[
              { cat: "Design", title: "The Architects Reimagining Retail Spaces", author: "James Wright" },
              { cat: "Culture", title: "Why Vintage Ceramics Are Having a Moment", author: "Sophie Chen" },
              { cat: "Travel", title: "A Private Island Retreat in the Maldives", author: "Marcus Webb" }
            ].map((item, i) => (
              <article key={i} className="group cursor-pointer">
                <div className="aspect-[4/3] bg-[#e8e5e0] mb-5 overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center text-[#c4c0b8] group-hover:scale-110 transition-transform duration-700">
                    <span className="text-4xl">{i + 1}</span>
                  </div>
                </div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#8b7355] mb-2 group-hover:tracking-[0.3em] transition-all duration-300">{item.cat}</p>
                <h3 className="text-xl md:text-2xl font-normal mb-2 group-hover:text-[#8b7355] transition-colors duration-300">{item.title}</h3>
                <p className="text-sm text-[#999]">By {item.author}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8 bg-[#1a1a1a] text-[#faf9f7]">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-[#8b7355] mb-6">Editor's Pick</p>
          <blockquote className="text-2xl md:text-4xl lg:text-5xl font-normal leading-[1.2] mb-8">
            &ldquo;Good design is as little design as possible. Less, but better.&rdquo;
          </blockquote>
          <p className="text-[#999]">— Dieter Rams</p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="order-2 md:order-1">
              <p className="text-xs tracking-[0.3em] uppercase text-[#8b7355] mb-4">Interview</p>
              <h2 className="text-3xl md:text-5xl font-normal mb-6 leading-tight">
                Conversation with<br/>Nina Tollefson
              </h2>
              <p className="text-[#666] leading-relaxed mb-8">
                The acclaimed interior designer on Scandinavian minimalism, the importance of negative space, and why she's never owned a television.
              </p>
              <button className="bg-[#1a1a1a] text-[#faf9f7] px-8 py-3 text-sm tracking-widest uppercase hover:bg-[#8b7355] transition-all duration-500 hover:px-10">
                Read Interview
              </button>
            </div>
            <div className="order-1 md:order-2 aspect-[4/5] bg-[#e8e5e0] flex items-center justify-center overflow-hidden group cursor-pointer">
              <span className="text-8xl text-[#c4c0b8] transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12">◐</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 px-4 md:px-8 border-t border-[#e5e3df]">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-xs tracking-[0.3em] uppercase text-[#999] mb-6">More Pages</p>
          <div className="flex flex-wrap justify-center gap-4">
            {['/6', '/7', '/8', '/9', '/10'].map((page) => (
              <a 
                key={page} 
                href={page}
                className="px-4 py-2 border border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-[#faf9f7] transition-all duration-300 text-sm tracking-wider uppercase hover:tracking-widest"
              >
                {page}
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-12 md:py-16 px-4 md:px-8 border-t border-[#e5e3df]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <span className="text-xl tracking-[0.15em] uppercase font-light">The Chronicle</span>
          <p className="text-sm text-[#999]">© 2024 The Chronicle. All rights reserved.</p>
          <div className="flex gap-8 text-sm tracking-wider">
            <a href="#" className="hover:text-[#8b7355] transition-colors duration-300">Instagram</a>
            <a href="#" className="hover:text-[#8b7355] transition-colors duration-300">Twitter</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
