"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock } from 'lucide-react';

export default function EventDetails() {
  return (
    <section id="details" className="py-24 bg-stone-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16"><h2 className="font-serif text-4xl md:text-5xl text-stone-800 mb-4">When & Where</h2></div>
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-white p-8 md:p-12 text-center rounded-xl shadow-sm border border-stone-100">
            <h3 className="font-serif text-3xl mb-6 text-stone-800">The Ceremony</h3>
            <div className="space-y-4 text-stone-600 flex flex-col items-center">
              <p className="flex items-center gap-2"><Calendar size={18} className="text-emerald-700"/> Sept 15, 2026</p>
              <p className="flex items-center gap-2"><Clock size={18} className="text-emerald-700"/> 3:00 PM</p>
              <p className="flex flex-col items-center gap-2 mt-4 text-sm"><MapPin size={18} className="text-emerald-700"/><span>Villa Cimbrone<br/>Ravello SA, Italy</span></p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-white p-8 md:p-12 text-center rounded-xl shadow-sm border border-stone-100">
            <h3 className="font-serif text-3xl mb-6 text-stone-800">The Reception</h3>
            <div className="space-y-4 text-stone-600 flex flex-col items-center">
              <p className="flex items-center gap-2"><Calendar size={18} className="text-emerald-700"/> Sept 15, 2026</p>
              <p className="flex items-center gap-2"><Clock size={18} className="text-emerald-700"/> 6:00 PM - Midnight</p>
              <p className="flex flex-col items-center gap-2 mt-4 text-sm"><MapPin size={18} className="text-emerald-700"/><span>Grand Hotel Convento<br/>Amalfi SA, Italy</span></p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
