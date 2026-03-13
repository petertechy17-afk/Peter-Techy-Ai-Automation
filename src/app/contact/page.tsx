import * as React from 'react';
import ContactForm from '@/components/ContactForm';
import { Mail, Clock, MapPin } from 'lucide-react';

export const metadata = {
  title: 'Contact | Peter Techy Automation',
  description: 'Book a strategy call to automate your business processes and scale revenue.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#0B0F19]">
      <div className="container mx-auto px-4">
        
        <div className="grid lg:grid-cols-5 gap-16 items-start max-w-7xl mx-auto">
          
          <div className="lg:col-span-2 space-y-12 shrink-0">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                Let&apos;s build your <br />
                <span className="text-gradient">unfair advantage.</span>
              </h1>
              <p className="text-lg text-gray-400 leading-relaxed">
                Whether you need a custom chatbot, a CRM overhaul, or a full-stack data dashboard, let&apos;s map out exactly how AI can multiply your output.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Email</h4>
                  <a href="mailto:contact@petertechy.com" className="text-gray-400 hover:text-indigo-400 transition-colors">
                    contact@petertechy.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-sky-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Response Time</h4>
                  <p className="text-gray-400">Usually within 24 hours</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Location</h4>
                  <p className="text-gray-400">Silicon Valley standard. Remote Worldwide.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <ContactForm />
          </div>
          
        </div>
      </div>
    </div>
  );
}
