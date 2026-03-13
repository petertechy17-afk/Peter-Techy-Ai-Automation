'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

const plans = [
  {
    name: 'Starter Automation',
    price: '$1,500',
    description: 'Perfect for small teams looking to eliminate manual data entry.',
    features: [
      '1 Core Workflow Automation',
      'Zapier / Make.com Setup',
      'Basic CRM Integration',
      '2 Weeks Support'
    ],
    popular: false
  },
  {
    name: 'Growth Automation',
    price: '$4,500',
    description: 'Advanced AI systems for lead generation and customer support.',
    features: [
      'Custom AI Chatbot (RAG)',
      'Automated Outbound Sequences',
      'Advanced API Integrations',
      'Dashboard Analytics',
      '1 Month Support'
    ],
    popular: true
  },
  {
    name: 'Enterprise AI Ecosystem',
    price: '$10,000+',
    description: 'End-to-end proprietary software build for scaling operations.',
    features: [
      'Full-stack Next.js/Node Application',
      'Custom Machine Learning Models',
      'Multi-platform Integrations',
      'High-Volume Data Engineering',
      '3 Months Priority Support'
    ],
    popular: false
  }
];

export default function PricingSection() {
  return (
    <section className="py-24 bg-[#0B0F19] relative">
      <div className="container mx-auto px-4 z-10 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Transparent <span className="text-gradient">Pricing</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            These systems aren&apos;t just code; they replace full-time salaries. Choose the tier that matches your automation ambition.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <Card 
              key={idx} 
              className={`relative bg-[#111827] border ${plan.popular ? 'border-indigo-500 shadow-2xl shadow-indigo-500/10 scale-105 z-10' : 'border-white/5 hover:border-white/20'} flex flex-col transition-all`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-indigo-500 to-sky-400 text-white px-4 py-1 rounded-full text-xs font-bold tracking-wider">
                  MOST POPULAR
                </div>
              )}
              
              <CardHeader className="p-8 pb-4">
                <CardTitle className="text-xl text-white mb-2">{plan.name}</CardTitle>
                <div className="text-4xl font-bold text-white mb-4 tracking-tight">
                  {plan.price}
                </div>
                <CardDescription className="text-gray-400 text-base min-h-[48px]">
                  {plan.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="p-8 pt-4 flex-1 flex flex-col">
                <ul className="space-y-4 mb-8 flex-1">
                  {plan.features.map(feature => (
                    <li key={feature} className="flex items-start text-gray-300">
                      <CheckCircle2 className="w-5 h-5 text-indigo-400 mr-3 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link
                  href="/contact"
                  className={`inline-flex w-full h-12 items-center justify-center rounded-lg text-sm font-medium transition-all ${
                    plan.popular
                      ? 'bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white'
                      : 'bg-white/5 hover:bg-white/10 text-gray-200'
                  }`}
                >
                  Get Started
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
