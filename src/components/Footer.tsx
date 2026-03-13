'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Twitter, Linkedin, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0B0F19] text-gray-300 border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-sky-400">
                PETER TECHY
              </span>
            </Link>
            <p className="text-gray-400 mb-6 max-w-sm">
              Custom AI workflows, lead generation systems, and intelligent automations built for modern businesses. Scale your business while you sleep.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                <Linkedin size={20} />
              </Link>
              <Link href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                <Twitter size={20} />
              </Link>
              <Link href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                <Github size={20} />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/services" className="hover:text-indigo-400 transition-colors">Services</Link></li>
              <li><Link href="/projects" className="hover:text-indigo-400 transition-colors">Projects</Link></li>
              <li><Link href="/case-studies" className="hover:text-indigo-400 transition-colors">Case Studies</Link></li>
              <li><Link href="/about" className="hover:text-indigo-400 transition-colors">About</Link></li>
              <li><Link href="/blog" className="hover:text-indigo-400 transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Newsletter</h4>
            <p className="text-sm text-gray-400 mb-4">
              Get the latest insights on AI automation and business scaling.
            </p>
            <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-[#111827] border border-white/10 rounded-md px-4 py-2 focus:outline-none focus:border-indigo-500 transition-colors"
                required
              />
              <Button type="submit" className="bg-white/10 hover:bg-white/20 text-white border-0">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Peter Techy Automation. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
