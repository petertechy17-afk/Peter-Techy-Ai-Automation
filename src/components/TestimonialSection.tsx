'use client';

import * as React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Peter built an automation that replaced 3 employees. Our lead generation is now fully on autopilot and we're seeing 4x ROI within the first month.",
    author: "Sarah Jenkins",
    role: "Startup Founder, TechFlow",
    image: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    quote: "The custom CRM workflow he designed saved us 20 hours a week in manual data entry. We haven't missed a single follow-up since implementation.",
    author: "Marcus Chen",
    role: "VP of Sales, OmniRealEstate",
    image: "https://i.pravatar.cc/150?u=marcus"
  },
  {
    quote: "Our customer support was drowning in repetitive tickets. Peter's AI chatbot now handles 60% of tier-1 support instantly. Incredible work.",
    author: "Elena Rodriguez",
    role: "Customer Success Lead, SaaSify",
    image: "https://i.pravatar.cc/150?u=elena"
  }
];

export default function TestimonialSection() {
  return (
    <section className="py-24 bg-[#0B0F19] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Trusted by <span className="text-gradient">Innovators</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Don&apos;t just take my word for it. Here&apos;s what business leaders say about my automation systems.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <Card key={idx} className="bg-[#111827] border-white/5 hover:border-indigo-500/30 transition-colors relative">
              <CardContent className="p-8 pt-12">
                <Quote className="absolute top-8 right-8 text-indigo-500/20 w-12 h-12" />
                
                <p className="text-gray-300 leading-relaxed mb-8 relative z-10 text-lg">
                  &quot;{t.quote}&quot;
                </p>
                
                <div className="flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.image} alt={t.author} className="w-12 h-12 rounded-full border border-white/10" />
                  <div>
                    <h4 className="text-white font-semibold">{t.author}</h4>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
