'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Copy, Check, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { data, links } from '../data/config';

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback ignored
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="ml-2 p-1 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all duration-200"
      title="Copy to clipboard"
    >
      {copied ? (
        <Check className="w-3.5 h-3.5 text-emerald-500" />
      ) : (
        <Copy className="w-3.5 h-3.5" />
      )}
    </button>
  );
}

export default function ContactUs() {
  // Strip <br> tags for plain address text (used by CopyButton)
  const plainAddress = data.contact_address.replace(/<br\s*\/?>/gi, ', ');

  return (
    <section id="contact" className="py-16 lg:py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center px-4 py-1.5 bg-slate-100 rounded-full text-slate-500 text-xs font-semibold uppercase tracking-widest mb-4">
            Get in Touch
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            Contact <span className="text-blue-600">Us</span>
          </h2>
          <p className="text-base text-gray-500 max-w-xl mx-auto leading-relaxed">
            Reach out for academic, admission, or general queries. We&apos;re happy to assist you.
          </p>
        </motion.div>

        {/* Contact Cards — 3 column grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {/* Address */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300"
          >
            <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
              <MapPin className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Address</h3>
            <div className="text-gray-700 text-sm leading-relaxed">
              <span dangerouslySetInnerHTML={{ __html: data.contact_address }} />
            </div>
            <div className="mt-3 flex items-center">
              <CopyButton text={plainAddress} />
              <span className="text-xs text-gray-400 ml-1">Copy address</span>
            </div>
          </motion.div>

          {/* Phone */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300"
          >
            <div className="w-11 h-11 bg-emerald-50 rounded-xl flex items-center justify-center mb-4">
              <Phone className="w-5 h-5 text-emerald-600" />
            </div>
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Phone</h3>
            <a
              href={`tel:${data.contact_phone}`}
              className="text-gray-700 text-sm font-medium hover:text-blue-600 hover:underline underline-offset-2 transition-colors duration-200 inline-flex items-center"
            >
              {data.contact_phone}
              <ExternalLink className="w-3 h-3 ml-1.5 opacity-40" />
            </a>
            <div className="mt-3 flex items-center">
              <CopyButton text={data.contact_phone} />
              <span className="text-xs text-gray-400 ml-1">Copy number</span>
            </div>
          </motion.div>

          {/* Email */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300"
          >
            <div className="w-11 h-11 bg-violet-50 rounded-xl flex items-center justify-center mb-4">
              <Mail className="w-5 h-5 text-violet-600" />
            </div>
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Email</h3>
            <a
              href={`mailto:${data.contact_email}`}
              className="text-gray-700 text-sm font-medium hover:text-blue-600 hover:underline underline-offset-2 transition-colors duration-200 inline-flex items-center"
            >
              {data.contact_email}
              <ExternalLink className="w-3 h-3 ml-1.5 opacity-40" />
            </a>
            <div className="mt-3 flex items-center">
              <CopyButton text={data.contact_email} />
              <span className="text-xs text-gray-400 ml-1">Copy email</span>
            </div>
          </motion.div>
        </div>

        {/* Office Hours + Map row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-4 gap-5"
        >
          {/* Office Hours sidebar */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-center">
            <div className="w-11 h-11 bg-amber-50 rounded-xl flex items-center justify-center mb-4">
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Office Hours</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex justify-between">
                <span>Mon – Fri</span>
                <span className="font-medium text-gray-900">9:00 AM – 5:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span className="font-medium text-gray-900">9:00 AM – 1:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="font-medium text-red-500">Closed</span>
              </li>
            </ul>
            <div className="mt-4 pt-3 border-t border-gray-100">
              <p className="text-xs text-gray-400 leading-relaxed">
                For admission-related queries, please contact during office hours.
              </p>
            </div>
          </div>

          {/* Map — takes 3 columns on desktop */}
          <div className="lg:col-span-3 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <iframe
              src={links.google_map}
              width="100%"
              height="100%"
              frameBorder={0}
              style={{ border: 0, minHeight: 320 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Campus Location"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
