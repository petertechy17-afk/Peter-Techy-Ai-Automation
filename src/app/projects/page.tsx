import * as React from 'react';
import ProjectGallery from '@/components/ProjectGallery';
import Link from 'next/link';

export const metadata = {
  title: 'Projects & Case Studies | Peter Techy Automation',
  description: 'View real-world examples of AI automation workflows, custom lead generation bots, and operational dashboards built for enterprise scaling.',
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#0B0F19]">
      <div className="container mx-auto px-4">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Work That <br />
            <span className="text-gradient">Drives Revenue</span>
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed">
            A selection of complex data workflows, conversational AI agents, and full-stack solutions designed to automate the heavy lifting for modern companies.
          </p>
        </div>

        {/* Portfolio Gallery Component */}
        <ProjectGallery />

        {/* Bottom CTA */}
        <div className="mt-32 text-center p-12 relative overflow-hidden rounded-3xl border border-white/5 bg-[#111827]">
           <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/10 to-transparent pointer-events-none" />
           
           <div className="relative z-10 max-w-2xl mx-auto">
             <h2 className="text-3xl font-bold text-white mb-4">Have a similar problem to solve?</h2>
             <p className="text-gray-400 mb-8">
               Let&apos;s map out exactly how we can build a proprietary system tailored entirely to your existing software stack.
             </p>
             <Link
               href="/contact"
               className="inline-flex items-center justify-center h-14 px-8 text-base font-medium rounded-lg bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white shadow-lg shadow-indigo-500/25 transition-all"
             >
               Start a Project
             </Link>
           </div>
        </div>

      </div>
    </div>
  );
}
