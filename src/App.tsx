/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Play, Info, Plus, ChevronRight, Menu, X, Bell, User } from 'lucide-react';

const FEATURED_ANIME = {
  title: "Neon Genesis: Rebirth",
  description: "In a world on the brink of collapse, a group of young pilots must face their inner demons while defending humanity against celestial threats.",
  tags: ["Sci-Fi", "Mecha", "Psychological"],
  image: "https://picsum.photos/seed/anime-hero/1920/1080"
};

const ANIME_LIST = [
  { id: 1, title: "Cyber Samurai", image: "https://picsum.photos/seed/anime1/400/600", rating: "4.8" },
  { id: 2, title: "Spirit Journey", image: "https://picsum.photos/seed/anime2/400/600", rating: "4.9" },
  { id: 3, title: "Void Walker", image: "https://picsum.photos/seed/anime3/400/600", rating: "4.7" },
  { id: 4, title: "Sakura Dreams", image: "https://picsum.photos/seed/anime4/400/600", rating: "4.6" },
  { id: 5, title: "Midnight Echo", image: "https://picsum.photos/seed/anime5/400/600", rating: "4.5" },
  { id: 6, title: "Dragon's Breath", image: "https://picsum.photos/seed/anime6/400/600", rating: "4.9" },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white font-sans selection:bg-pink-500 selection:text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0a0a0c]/90 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500 cursor-pointer"
            >
              SAKURA<span className="text-white">STREAM</span>
            </motion.h1>
            
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
              {['Home', 'Anime', 'Manga', 'Movies', 'New'].map((item) => (
                <a key={item} href="#" className="hover:text-pink-500 transition-colors">{item}</a>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center bg-zinc-900/50 border border-zinc-800 rounded-full px-4 py-1.5 gap-2 focus-within:border-pink-500/50 transition-all">
              <Search size={16} className="text-zinc-500" />
              <input type="text" placeholder="Search anime..." className="bg-transparent border-none outline-none text-sm w-32 lg:w-48" />
            </div>
            <Bell size={20} className="text-zinc-400 cursor-pointer hover:text-white transition-colors" />
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-violet-500 flex items-center justify-center cursor-pointer">
              <User size={16} />
            </div>
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={FEATURED_ANIME.image} 
            alt="Hero" 
            className="w-full h-full object-cover opacity-60 scale-105 animate-pulse-slow"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0c] via-[#0a0a0c]/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-pink-500 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded">Trending</span>
              <span className="text-zinc-400 text-xs font-medium">Season 4 • Episode 12</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-black mb-6 leading-[0.9] tracking-tighter italic">
              {FEATURED_ANIME.title.split(' ').map((word, i) => (
                <span key={i} className={i === 1 ? "text-pink-500" : ""}>{word} </span>
              ))}
            </h2>
            <p className="text-zinc-300 text-lg mb-8 leading-relaxed max-w-lg">
              {FEATURED_ANIME.description}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button className="bg-white text-black px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-pink-500 hover:text-white transition-all transform hover:scale-105">
                <Play fill="currentColor" size={20} /> Watch Now
              </button>
              <button className="bg-zinc-800/80 backdrop-blur-sm text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-zinc-700 transition-all border border-zinc-700">
                <Plus size={20} /> My List
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Anime Grid */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-10">
          <h3 className="text-2xl font-bold flex items-center gap-3">
            <span className="w-1 h-8 bg-pink-500 rounded-full" />
            Popular This Week
          </h3>
          <a href="#" className="text-pink-500 text-sm font-bold flex items-center gap-1 hover:underline">
            View All <ChevronRight size={16} />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {ANIME_LIST.map((anime, idx) => (
            <motion.div 
              key={anime.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[2/3] rounded-2xl overflow-hidden mb-3 border border-zinc-800 group-hover:border-pink-500/50 transition-all shadow-2xl">
                <img 
                  src={anime.image} 
                  alt={anime.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <button className="w-full bg-pink-500 text-white py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2">
                    <Play size={12} fill="currentColor" /> Play Now
                  </button>
                </div>
                <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold text-yellow-500">
                  ★ {anime.rating}
                </div>
              </div>
              <h4 className="font-bold text-sm group-hover:text-pink-500 transition-colors truncate">{anime.title}</h4>
              <p className="text-zinc-500 text-[10px] uppercase tracking-wider font-medium">Action • Fantasy</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Categories / Genres */}
      <section className="py-20 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-gradient-to-br from-pink-500/10 to-transparent border border-pink-500/20 hover:border-pink-500/40 transition-all group">
              <h4 className="text-2xl font-black mb-4 group-hover:text-pink-500 transition-colors">NEW RELEASES</h4>
              <p className="text-zinc-400 text-sm mb-6">Stay updated with the latest episodes dropping every hour from your favorite studios.</p>
              <button className="text-white font-bold text-xs flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                EXPLORE NOW <ChevronRight size={14} />
              </button>
            </div>
            <div className="p-8 rounded-3xl bg-gradient-to-br from-violet-500/10 to-transparent border border-violet-500/20 hover:border-violet-500/40 transition-all group">
              <h4 className="text-2xl font-black mb-4 group-hover:text-violet-500 transition-colors">TOP RATED</h4>
              <p className="text-zinc-400 text-sm mb-6">Discover the masterpieces that defined generations. Hand-picked by our community.</p>
              <button className="text-white font-bold text-xs flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                EXPLORE NOW <ChevronRight size={14} />
              </button>
            </div>
            <div className="p-8 rounded-3xl bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/20 hover:border-emerald-500/40 transition-all group">
              <h4 className="text-2xl font-black mb-4 group-hover:text-emerald-500 transition-colors">MANGA HUB</h4>
              <p className="text-zinc-400 text-sm mb-6">Read the original stories before they hit the screen. High-quality scans available.</p>
              <button className="text-white font-bold text-xs flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                EXPLORE NOW <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
            <div className="max-w-xs">
              <h1 className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500 mb-4">
                SAKURA<span className="text-white">STREAM</span>
              </h1>
              <p className="text-zinc-500 text-sm leading-relaxed">
                The ultimate destination for anime lovers. Stream thousands of episodes in high definition, anytime, anywhere.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
              <div>
                <h5 className="font-bold text-sm mb-6 uppercase tracking-widest text-zinc-300">Platform</h5>
                <ul className="space-y-4 text-zinc-500 text-sm">
                  <li><a href="#" className="hover:text-pink-500 transition-colors">Browse</a></li>
                  <li><a href="#" className="hover:text-pink-500 transition-colors">Schedule</a></li>
                  <li><a href="#" className="hover:text-pink-500 transition-colors">News</a></li>
                </ul>
              </div>
              <div>
                <h5 className="font-bold text-sm mb-6 uppercase tracking-widest text-zinc-300">Support</h5>
                <ul className="space-y-4 text-zinc-500 text-sm">
                  <li><a href="#" className="hover:text-pink-500 transition-colors">Help Center</a></li>
                  <li><a href="#" className="hover:text-pink-500 transition-colors">Terms</a></li>
                  <li><a href="#" className="hover:text-pink-500 transition-colors">Privacy</a></li>
                </ul>
              </div>
              <div>
                <h5 className="font-bold text-sm mb-6 uppercase tracking-widest text-zinc-300">Social</h5>
                <ul className="space-y-4 text-zinc-500 text-sm">
                  <li><a href="#" className="hover:text-pink-500 transition-colors">Twitter</a></li>
                  <li><a href="#" className="hover:text-pink-500 transition-colors">Discord</a></li>
                  <li><a href="#" className="hover:text-pink-500 transition-colors">Instagram</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="pt-12 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-zinc-600 text-xs">© 2026 Sakura Stream. All rights reserved. Built with passion for the community.</p>
            <div className="flex items-center gap-6 text-zinc-600 text-xs">
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
              <a href="#" className="hover:text-white transition-colors">Legal Info</a>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1.05); }
          50% { transform: scale(1.1); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 20s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
