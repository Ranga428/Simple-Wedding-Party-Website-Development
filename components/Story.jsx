"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function Story() {
  const timeline = [
    { year: "2018", title: "First Met", desc: "We met on a adventurous camping trip.", img: "https://images.unsplash.com/photo-1559521783-1d1599583485?auto=format&fit=crop&w=600&q=80" },
    { year: "2020", title: "First Vacation", desc: "Explored the beautiful streets of Kyoto together.", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80" },
    { year: "2024", title: "The Proposal", desc: "A sunset proposal overlooking the cliffs of Santorini.", img: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=600&q=80" },
  ];

  return (
    <section id="story" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-16">
          <Heart className="mx-auto text-emerald-700 mb-4" size={24} />
          <h2 className="font-serif text-4xl md:text-5xl text-stone-800 mb-4">Our Story</h2>
        </div>
        <div className="relative">
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-stone-200" />
          <div className="space-y-16">
            {timeline.map((item, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }} className={`flex flex-col md:flex-row items-center justify-between ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="w-full md:w-5/12 mb-8 md:mb-0"><img src={item.img} alt={item.title} className="w-full h-64 object-cover rounded-lg shadow-md" loading="lazy" /></div>
                <div className="hidden md:flex w-2/12 justify-center relative z-10"><div className="w-4 h-4 bg-emerald-700 rounded-full border-4 border-white shadow" /></div>
                <div className={`w-full md:w-5/12 text-center ${idx % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                  <span className="text-emerald-700 font-bold tracking-widest text-sm mb-2 block">{item.year}</span>
                  <h3 className="font-serif text-2xl text-stone-800 mb-3">{item.title}</h3>
                  <p className="text-stone-600 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}