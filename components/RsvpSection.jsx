"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle } from 'lucide-react';

export default function RsvpSection() {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', attending: 'yes', guestCount: '1', dietary: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const response = await fetch(process.env.NEXT_PUBLIC_API_URL || '[http://127.0.0.1:8000/api/rsvp/](http://127.0.0.1:8000/api/rsvp/)', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          is_attending: formData.attending === 'yes',
          guest_count: parseInt(formData.guestCount),
          dietary_restrictions: formData.dietary
        })
      });
      if (!response.ok) throw new Error('Failed to submit');
      setStatus('success');
    } catch (err) { setStatus('error'); }
  };

  return (
    <section id="rsvp" className="py-24 bg-emerald-900 text-stone-100">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-12"><h2 className="font-serif text-4xl md:text-5xl mb-4 text-white">Be Our Guest</h2></div>
        <div className="bg-white text-stone-800 rounded-xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
          {status === 'success' ? (
            <div className="text-center py-16">
              <CheckCircle className="mx-auto text-emerald-600 mb-6" size={64} />
              <h3 className="font-serif text-3xl mb-4">Thank You!</h3>
              <p>Your RSVP has been received.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div><label className="block text-sm mb-2">First Name</label><input required type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full border rounded-md p-3" /></div>
                <div><label className="block text-sm mb-2">Last Name</label><input required type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full border rounded-md p-3" /></div>
              </div>
              <div><label className="block text-sm mb-2">Email</label><input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full border rounded-md p-3" /></div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm mb-2">Attending?</label>
                  <select name="attending" value={formData.attending} onChange={handleChange} className="w-full border rounded-md p-3">
                    <option value="yes">Accept</option><option value="no">Decline</option>
                  </select>
                </div>
                {formData.attending === 'yes' && (
                  <div><label className="block text-sm mb-2">Guests</label>
                  <select name="guestCount" value={formData.guestCount} onChange={handleChange} className="w-full border rounded-md p-3">
                    <option value="1">1</option><option value="2">2</option><option value="3">3</option>
                  </select></div>
                )}
              </div>
              {formData.attending === 'yes' && (
                <div><label className="block text-sm mb-2">Dietary Restrictions</label><textarea name="dietary" value={formData.dietary} onChange={handleChange} rows="2" className="w-full border rounded-md p-3" /></div>
              )}
              {status === 'error' && <p className="text-red-600">Error submitting. Try again.</p>}
              <button type="submit" disabled={status === 'loading'} className="w-full bg-emerald-800 text-white py-4 rounded-md">{status === 'loading' ? 'Sending...' : 'Send RSVP'}</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}