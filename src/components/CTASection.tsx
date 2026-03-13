'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-32 bg-[#0B0F19] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/20 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-sm font-medium mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          Currently Accepting New Clients
        </div>
        
        <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-8">
          Ready to scale your business<br />
          <span className="text-gradient">while you sleep?</span>
        </h2>
        
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
          Stop losing hours to repetitive tasks and poor conversions. Let&apos;s engineer a custom automation system that multiplies your pipeline and handles operations flawlessly.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link
            href="/contact"
            className="relative w-full sm:w-auto inline-flex items-center justify-center h-14 px-8 text-base font-medium rounded-lg bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white shadow-xl shadow-indigo-500/25 transition-all"
          >
            Book Your Strategy Call
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
          <span className="text-gray-500 text-sm">or</span>
          <Link
            href="/projects"
            className="w-full sm:w-auto inline-flex items-center justify-center h-14 px-8 text-base font-medium rounded-lg text-gray-300 hover:bg-white/5 transition-all"
          >
            View Case Studies
          </Link>
        </div>
      </div>
    </section>
  );
}
