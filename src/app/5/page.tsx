"use client";
import { useState } from "react";

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#fff8e7] text-[#2d2d2d] font-sans overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-16 md:top-20 left-4 md:left-10 text-4xl md:text-6xl opacity-20 animate-bounce" style={{animationDuration: '3s'}}>✦</div>
        <div className="absolute top-32 md:top-40 right-8 md:right-20 text-3xl md:text-4xl opacity-20 animate-bounce" style={{animationDuration: '4s', animationDelay: '0.5s'}}>★</div>
        <div className="absolute bottom-32 md:bottom-40 left-1/4 text-4xl md:text-5xl opacity-20 animate-bounce" style={{animationDuration: '3.5s', animationDelay: '1s'}}>✿</div>
        <div className="absolute bottom-16 md:bottom-20 right-1/3 text-2xl md:text-3xl opacity-20 animate-bounce" style={{animationDuration: '4.5s', animationDelay: '0.3s'}}>●</div>
      </div>

      <nav className="p-4 md:p-8 flex justify-between items-center relative z-10">
        <div className="flex items-center gap-2">
          <span className="text-2xl md:text-3xl">🍭</span>
          <span className="text-xl md:text-2xl font-bold tracking-tight">CandyCo</span>
        </div>
        <button 
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="space-y-1.5">
            <span className={`block w-6 h-0.5 bg-[#2d2d2d] transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-[#2d2d2d] ${menuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-[#2d2d2d] transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </div>
        </button>
        <div className={`fixed md:static inset-0 bg-[#fff8e7]/95 md:bg-transparent flex flex-col md:flex-row justify-center md:justify-end items-center gap-6 md:gap-8 font-bold transition-transform duration-300 ${menuOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}`}>
          {['Shop', 'About', 'Fun', 'Contact'].map((item) => (
            <a key={item} href="#" className="hover:scale-110 transition-transform text-lg md:text-base" onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
          <button className="md:hidden absolute top-4 right-4 p-2" onClick={() => setMenuOpen(false)}>
            <span className="text-4xl">×</span>
          </button>
        </div>
      </nav>

      <section className="px-4 md:py-16 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 md:mb-16">
            <p className="text-[#ff6b9d] font-bold tracking-widest uppercase mb-3 md:mb-4 text-sm">✨ Sweet Dreams Since 1998 ✨</p>
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-black leading-[0.9] mb-4 md:mb-6">
              Make Life<br/>
              <span className="text-[#ff6b9d]">Sweeter!</span>
            </h1>
            <p className="text-base md:text-xl text-[#666] max-w-lg mx-auto">
              Handcrafted treats that sprinkle joy on every moment. Because why not have a little fun?
            </p>
          </div>

          <div className="flex flex-wrap gap-3 md:gap-6 justify-center mb-10 md:mb-16 px-4">
            {['🍬 Hard Candies', '🍭 Lollipops', '🍫 Chocolates', '🧁 Cupcakes'].map((item) => (
              <button key={item} className="bg-white border-4 border-[#2d2d2d] px-4 md:px-8 py-2 md:py-4 text-sm md:text-lg font-bold rounded-full hover:bg-[#ff6b9d] hover:text-white hover:border-[#ff6b9d] transition-all duration-300 hover:scale-110 shadow-[3px_3px_0_#2d2d2d] md:shadow-[4px_4px_0_#2d2d2d] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
                {item}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center px-4">
            <div className="bg-gradient-to-br from-[#ffecd2] to-[#fcb69f] rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 border-4 border-[#2d2d2d] shadow-[6px_6px_0_#2d2d2d] md:shadow-[8px_8px_0_#2d2d2d]">
              <div className="text-center">
                <span className="text-6xl md:text-8xl block mb-3 md:mb-4">🧁</span>
                <h3 className="text-2xl md:text-3xl font-black mb-2">Cupcake Surprise</h3>
                <p className="text-[#666] text-sm md:text-base">Hidden candy inside every swirl!</p>
              </div>
            </div>
            <div className="space-y-4 md:space-y-6">
              <div className="bg-white border-4 border-[#2d2d2d] p-4 md:p-6 rounded-xl md:rounded-2xl shadow-[3px_3px_0_#2d2d2d] md:shadow-[4px_4px_0_#2d2d2d]">
                <div className="flex items-center gap-3 md:gap-4">
                  <span className="text-3xl md:text-4xl">🚚</span>
                  <div>
                    <h4 className="font-bold text-base md:text-lg">Free Shipping</h4>
                    <p className="text-sm text-[#666]">On orders over $25!</p>
                  </div>
                </div>
              </div>
              <div className="bg-white border-4 border-[#2d2d2d] p-4 md:p-6 rounded-xl md:rounded-2xl shadow-[3px_3px_0_#2d2d2d] md:shadow-[4px_4px_0_#2d2d2d]">
                <div className="flex items-center gap-3 md:gap-4">
                  <span className="text-3xl md:text-4xl">🎁</span>
                  <div>
                    <h4 className="font-bold text-base md:text-lg">Gift Wrapping</h4>
                    <p className="text-sm text-[#666]">We make it pretty!</p>
                  </div>
                </div>
              </div>
              <div className="bg-white border-4 border-[#2d2d2d] p-4 md:p-6 rounded-xl md:rounded-2xl shadow-[3px_3px_0_#2d2d2d] md:shadow-[4px_4px_0_#2d2d2d]">
                <div className="flex items-center gap-3 md:gap-4">
                  <span className="text-3xl md:text-4xl">💝</span>
                  <div>
                    <h4 className="font-bold text-base md:text-lg">Made with Love</h4>
                    <p className="text-sm text-[#666]">And extra sugar ✨</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 md:px-8 py-12 md:py-20 bg-[#2d2d2d] text-white relative z-10 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-6 md:top-10 left-6 md:left-10 text-3xl md:text-4xl opacity-30">🍬</div>
          <div className="absolute top-12 md:top-20 right-6 md:right-20 text-3xl md:text-4xl opacity-30">🍭</div>
          <div className="absolute bottom-6 md:bottom-10 left-1/3 text-3xl md:text-4xl opacity-30">🍫</div>
          <div className="absolute bottom-12 md:bottom-20 right-1/4 text-3xl md:text-4xl opacity-30">🧁</div>
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <p className="text-center text-[#ff6b9d] font-bold tracking-widest uppercase mb-8 md:mb-12 text-sm">Fan Favorites</p>
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {[
              { emoji: '🫧', name: 'Bubblegum Blast', price: '$4.99' },
              { emoji: '🍓', name: 'Strawberry Dreams', price: '$5.99' },
              { emoji: '🌈', name: 'Rainbow Drops', price: '$3.99' }
            ].map((item, i) => (
              <div key={i} className="bg-white text-[#2d2d2d] p-6 md:p-8 rounded-2xl md:rounded-3xl text-center hover:scale-105 transition-transform duration-300 cursor-pointer group">
                <span className="text-5xl md:text-7xl block mb-3 md:mb-4 group-hover:scale-110 transition-transform">{item.emoji}</span>
                <h3 className="text-lg md:text-xl font-black mb-2">{item.name}</h3>
                <p className="text-[#ff6b9d] font-bold text-xl md:text-2xl">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 md:px-8 py-12 md:py-20 text-center relative z-10">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 md:mb-6">
            Join the <span className="text-[#ff6b9d]">Squad</span>!
          </h2>
          <p className="text-base md:text-lg text-[#666] mb-8 md:mb-8">
            Get sweet deals, funny jokes, and exclusive surprises delivered to your inbox!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center max-w-md mx-auto px-4">
            <input 
              type="email" 
              placeholder="Your email address"
              className="flex-1 px-5 md:px-6 py-3 md:py-4 border-4 border-[#2d2d2d] rounded-full focus:outline-none focus:border-[#ff6b9d] text-base"
            />
            <button className="bg-[#ff6b9d] text-white px-6 md:px-10 py-3 md:py-4 text-base md:text-lg font-bold rounded-full hover:bg-[#2d2d2d] transition-colors duration-300">
              Yummy! →
            </button>
          </div>
        </div>
      </section>

      <footer className="px-4 md:px-8 py-8 md:py-12 bg-[#2d2d2d] text-white relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
          <div className="flex items-center gap-2">
            <span className="text-xl md:text-2xl">🍭</span>
            <span className="text-lg md:text-xl font-bold">CandyCo</span>
          </div>
          <p className="text-[#888] text-sm">© 2024 CandyCo · Made with 💖 and sugar</p>
          <div className="flex gap-4 md:gap-6 text-xl md:text-2xl">
            <a href="#" className="hover:scale-110 transition-transform">📸</a>
            <a href="#" className="hover:scale-110 transition-transform">🐦</a>
            <a href="#" className="hover:scale-110 transition-transform">📌</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
