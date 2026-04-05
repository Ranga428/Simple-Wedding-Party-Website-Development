"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['Story', 'Details', 'Gallery', 'RSVP'];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        <div className={`font-serif text-2xl font-bold ${scrolled ? 'text-stone-800' : 'text-white'}`}>E & J</div>
        <div className="hidden md:flex space-x-8">
          {links.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} className={`text-sm tracking-widest uppercase transition-colors hover:text-emerald-600 ${scrolled ? 'text-stone-600' : 'text-stone-200'}`}>
              {link}
            </a>
          ))}
        </div>
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className={scrolled ? 'text-stone-800' : 'text-white'} /> : <Menu className={scrolled ? 'text-stone-800' : 'text-white'} />}
        </button>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="absolute top-full left-0 w-full bg-white shadow-lg py-4 flex flex-col items-center space-y-4 md:hidden">
            {links.map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setIsOpen(false)} className="text-stone-800 text-sm tracking-widest uppercase w-full text-center py-2 hover:bg-stone-50">{link}</a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}