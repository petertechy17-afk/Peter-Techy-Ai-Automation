import * as React from 'react';
import Link from 'next/link';
import { Target, Lightbulb, TrendingUp } from 'lucide-react';

export const metadata = {
  title: 'About | Peter Techy Automation',
  description: 'The engineer behind the automation systems scaling modern businesses.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#0B0F19]">
      <div className="container mx-auto px-4 max-w-5xl">
        
        {/* Header Section */}
        <div className="text-center mb-20 space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
            I Build Systems That <br />
            <span className="text-gradient">Do The Work For You</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            With over 10 years of experience in full-stack engineering, AI architectures, and UI/UX design, I don&apos;t just build websites. I engineer revenue-generating assets.
          </p>
        </div>

        {/* Content Section */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-sky-400/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
            <div className="bg-[#111827] border border-white/10 p-8 rounded-2xl relative z-10 aspect-square flex flex-col items-center justify-center space-y-4">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-indigo-500/30">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://i.pravatar.cc/300?u=petertechy" alt="Peter Techy" className="w-full h-full object-cover grayscale opacity-80" />
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white">Peter Techy</h3>
                <p className="text-indigo-400 font-medium">Senior AI & Automation Architect</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-8 text-gray-300 leading-relaxed text-lg">
            <p>
              The gap between a $1M business and a $10M business isn&apos;t usually the product—it&apos;s the operations. While most companies rely on manual spreadsheets, disconnected apps, and bloated support teams, the top 1% rely on intelligent systems.
            </p>
            <p>
              I specialize in bridging that gap. By combining modern frameworks like Next.js and Node.js with AI tools like OpenAI and custom scraping architectures, I build proprietary growth engines.
            </p>
            <p className="text-white font-medium border-l-2 border-indigo-500 pl-4 py-2">
              Whether you need to automatically generate 300 leads a month or instantly resolve 60% of your support tickets via custom RAG models, let&apos;s make it happen.
            </p>
          </div>
        </div>

        {/* Core Values / Philosophy */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          <div className="bg-[#111827] border border-white/5 p-8 rounded-xl hover:border-indigo-500/30 transition-colors">
            <Target className="w-8 h-8 text-indigo-400 mb-4" />
            <h4 className="text-xl font-bold text-white mb-3">Precision Data</h4>
            <p className="text-gray-400">Garbage in, garbage out. My automations sanitize and route data flawlessly so your CRM is always accurate.</p>
          </div>
          <div className="bg-[#111827] border border-white/5 p-8 rounded-xl hover:border-sky-400/30 transition-colors">
            <Lightbulb className="w-8 h-8 text-sky-400 mb-4" />
            <h4 className="text-xl font-bold text-white mb-3">AI Deflection</h4>
            <p className="text-gray-400">Reduce operational drag by letting custom-trained conversational models handle tier-1 inquiries before humans do.</p>
          </div>
          <div className="bg-[#111827] border border-white/5 p-8 rounded-xl hover:border-green-400/30 transition-colors">
            <TrendingUp className="w-8 h-8 text-green-400 mb-4" />
            <h4 className="text-xl font-bold text-white mb-3">Revenue Scaling</h4>
            <p className="text-gray-400">I don&apos;t track hours; I track ROI. Every workflow built is measured by how much time it saves or money it prints.</p>
          </div>
        </div>

        <div className="text-center pt-12 border-t border-white/10 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center h-14 px-10 text-lg font-medium rounded-lg bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white shadow-lg shadow-indigo-500/25 transition-all"
          >
            Let&apos;s Build Together
          </Link>
        </div>

      </div>
    </div>
  );
}
