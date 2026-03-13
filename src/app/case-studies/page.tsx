import * as React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Case Studies | Peter Techy Automation',
  description: 'In-depth analyses of our custom AI automations and workflows.',
};

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#0B0F19] flex items-center justify-center">
      <div className="container mx-auto px-4 text-center">
        
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-medium mx-auto">
            <span>Detailed Breakdown</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight">
            Explore Our Comprehensive<br />
            <span className="text-gradient">Case Studies</span>
          </h1>
          
          <p className="text-xl text-gray-400 leading-relaxed">
            All detailed case studies, including the problems faced, solutions implemented, technical stacks used, and resulting metrics, have been moved to our interactive Projects Portfolio.
          </p>
          
          <div className="pt-8">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center h-14 px-10 text-lg font-medium rounded-lg bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white shadow-lg shadow-indigo-500/25 transition-all"
            >
              View Interactive Portfolio
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
