import * as React from 'react';
import ServicesGrid from '@/components/ServicesGrid';
import Link from 'next/link';

export const metadata = {
  title: 'Services | Peter Techy Automation',
  description: 'Explore custom AI workflows, lead generation bots, and full-stack operational dashboards.',
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#0B0F19]">
      <div className="container mx-auto px-4">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Intelligent Systems For<br />
            <span className="text-gradient">Modern Businesses</span>
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed">
            I don&apos;t just write code; I build highly specialized automations that replace entire departments, streamline your CRM, and multiply your revenue streams.
          </p>
        </div>

        {/* Services Component */}
        <ServicesGrid />

        {/* Bottom CTA */}
        <div className="mt-32 p-12 rounded-3xl bg-indigo-900/20 border border-indigo-500/20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px]" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-sky-500/20 rounded-full blur-[80px]" />
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white mb-6">Ready to stop doing manual work?</h2>
            <p className="text-gray-400 max-w-xl mx-auto mb-8 text-lg">
              Book a free strategy call to see exactly how these automations can be implemented in your business today.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center h-14 px-8 text-base font-medium rounded-lg bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white shadow-lg shadow-indigo-500/25 transition-all"
              >
                Book Strategy Call
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center h-14 px-8 text-base font-medium rounded-lg border border-white/20 text-gray-300 hover:bg-white/5 bg-transparent transition-all"
              >
                See Past Work
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
