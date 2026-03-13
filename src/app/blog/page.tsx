import * as React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Blog | Peter Techy Automation',
  description: 'Insights on AI automation, lead generation, and business scaling.',
};

const posts = [
  {
    id: 1,
    title: 'How We Replaced 3 Sales Reps with a Single RAG Chatbot',
    excerpt: 'Discover the exact architecture behind our latest Voiceflow and Stack AI custom agent that tripled a client\'s lead qualification pipeline.',
    category: 'AI Chatbots',
    date: 'Oct 14, 2024',
    readTime: '6 min read',
    image: 'bg-gradient-to-br from-indigo-900 to-slate-900',
  },
  {
    id: 2,
    title: 'The Ultimate Web Scraping Stack for B2B Lead Gen',
    excerpt: 'Stop buying outdated lead lists. Heres how to build a dynamic scraping engine using Apify, Make.com, and OpenAI to automatically find your ideal persona.',
    category: 'Lead Generation',
    date: 'Sep 28, 2024',
    readTime: '8 min read',
    image: 'bg-gradient-to-br from-sky-900 to-slate-900',
  },
  {
    id: 3,
    title: 'Why Zapier Isn\'t Enough for Enterprise Automation',
    excerpt: 'When your operations hit scale, basic webhooks break. Learn when you need to transition to custom API middleware and Node.js microservices.',
    category: 'Architecture',
    date: 'Sep 10, 2024',
    readTime: '10 min read',
    image: 'bg-gradient-to-br from-purple-900 to-slate-900',
  },
  {
    id: 4,
    title: 'Using Anthropic Claude for Customer Ticket Triage',
    excerpt: 'A deep dive into setting up Claude to analyze intent, extract variables, and route fresh Intercom tickets before a human ever sees them.',
    category: 'Customer Support',
    date: 'Aug 22, 2024',
    readTime: '5 min read',
    image: 'bg-gradient-to-br from-emerald-900 to-slate-900',
  }
];

export default function BlogPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#0B0F19]">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Latest <span className="text-gradient">Insights</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl">
            Thoughts, technical deep-dives, and strategies on leveraging AI to scale operations. 
          </p>
        </div>

        {/* Featured Post (First item) */}
        <div className="mb-16">
          <Link href={`#`} className="group block relative overflow-hidden rounded-2xl border border-white/10 bg-[#111827] hover:border-indigo-500/50 transition-colors">
            <div className={`h-64 md:h-96 w-full ${posts[0].image} relative`}>
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/80 to-transparent">
              <div className="inline-block px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full text-sm font-medium mb-4">
                {posts[0].category}
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 group-hover:text-indigo-300 transition-colors">
                {posts[0].title}
              </h2>
              <p className="text-gray-300 text-lg max-w-3xl mb-6 line-clamp-2 md:line-clamp-none">
                {posts[0].excerpt}
              </p>
              <div className="flex items-center gap-6 text-sm text-gray-400 font-medium">
                <span className="flex items-center gap-2"><Calendar className="w-4 h-4"/> {posts[0].date}</span>
                <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {posts[0].readTime}</span>
              </div>
            </div>
          </Link>
        </div>

        {/* Grid Posts */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.slice(1).map((post) => (
            <Link key={post.id} href={`#`} className="group block h-full">
              <Card className="h-full bg-[#111827] border-white/10 hover:border-sky-400/50 transition-colors overflow-hidden flex flex-col cursor-pointer hover:shadow-xl hover:shadow-sky-500/5">
                <div className={`h-48 w-full ${post.image} relative`}>
                   <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                   <div className="absolute top-4 left-4 inline-block px-3 py-1 bg-white/10 backdrop-blur-md text-white rounded-full text-xs font-medium">
                     {post.category}
                   </div>
                </div>
                <CardHeader className="p-6 pb-2">
                  <CardTitle className="text-xl text-white group-hover:text-sky-300 transition-colors leading-tight">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-2 flex-1 flex flex-col justify-between">
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500 font-medium pt-4 border-t border-white/5">
                    <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5"/> {post.date}</span>
                    <span className="flex items-center gap-1 text-sky-400 group-hover:text-white transition-colors">Read <ArrowRight className="w-3.5 h-3.5" /></span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}
