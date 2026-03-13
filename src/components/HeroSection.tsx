'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, Bot } from 'lucide-react';
import { gsap } from 'gsap';
import Spline from '@splinetool/react-spline';

export default function HeroSection() {
  const heroRef = React.useRef<HTMLDivElement>(null);
  const textRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-text', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        delay: 0.2
      });
      
      gsap.from('.hero-btn', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        delay: 0.8
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Gradient & Grid */}
      <div className="absolute inset-0 bg-grid-white opacity-[0.02]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky-500/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Content */}
        <div ref={textRef} className="text-left space-y-8">
          <div className="hero-text inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-medium">
            <Bot size={16} />
            <span>Next-Gen Enterprise Automation</span>
          </div>
          
          <h1 className="hero-text text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1]">
            AI Automation That <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-sky-400 to-green-400">
              Scales Your Business
            </span><br />
            While You Sleep
          </h1>
          
          <p className="hero-text text-lg md:text-xl text-gray-400 max-w-xl leading-relaxed">
            Custom AI workflows, lead generation systems, and intelligent automations built for modern businesses. Stop manual tasks. Start scaling.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              href="/contact"
              className="hero-btn inline-flex items-center h-14 px-8 text-base font-medium rounded-lg bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white shadow-lg shadow-indigo-500/25 transition-all"
            >
              Book Strategy Call
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              href="/projects"
              className="hero-btn inline-flex items-center h-14 px-8 text-base font-medium rounded-lg border border-white/10 hover:bg-white/5 bg-transparent text-white transition-all"
            >
              View Projects
            </Link>
          </div>
        </div>

        {/* Right Content - 3D Scene */}
        <div className="relative h-[600px] w-full hidden lg:block hero-text">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F19] via-transparent to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent z-10 pointer-events-none" />
          {/* Spline AI Neural Network Scene */}
          <Spline scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode" />
        </div>
      </div>
    </section>
  );
}
