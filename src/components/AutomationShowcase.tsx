'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { 
  Bot, 
  MessageSquare, 
  Database, 
  LineChart, 
  Code2, 
  ArrowRightLeft, 
  Mail, 
  HeadphonesIcon 
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const automations = [
  {
    title: 'Lead Generation Bots',
    description: 'AI agents that find, qualify, and engage prospects 24/7 on autopilot.',
    icon: <Bot className="w-8 h-8 text-indigo-400" />,
    delay: 0.1
  },
  {
    title: 'AI Chatbots',
    description: 'Intelligent conversational assistants that resolve customer queries instantly.',
    icon: <MessageSquare className="w-8 h-8 text-sky-400" />,
    delay: 0.2
  },
  {
    title: 'CRM Automations',
    description: 'Seamless data flow and deal tracking across your entire sales pipeline.',
    icon: <Database className="w-8 h-8 text-green-400" />,
    delay: 0.3
  },
  {
    title: 'Marketing Funnels',
    description: 'Dynamic funnels that adapt to user behavior and maximize conversions.',
    icon: <LineChart className="w-8 h-8 text-purple-400" />,
    delay: 0.4
  },
  {
    title: 'Data Scrapers',
    description: 'Custom web extractors to compile competitor insights and market data.',
    icon: <Code2 className="w-8 h-8 text-orange-400" />,
    delay: 0.5
  },
  {
    title: 'Workflow Automation',
    description: 'Connect disparate apps (Zapier/Make) to eliminate manual data entry.',
    icon: <ArrowRightLeft className="w-8 h-8 text-pink-400" />,
    delay: 0.6
  },
  {
    title: 'Email Automation',
    description: 'Personalized outbound sequences driven by AI intent signals.',
    icon: <Mail className="w-8 h-8 text-blue-400" />,
    delay: 0.7
  },
  {
    title: 'AI Customer Support',
    description: 'Automated ticketing and resolution systems trained on your company data.',
    icon: <HeadphonesIcon className="w-8 h-8 text-teal-400" />,
    delay: 0.8
  }
];

export default function AutomationShowcase() {
  return (
    <section className="py-24 bg-[#0B0F19] relative">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Automation Systems <span className="text-gradient">I Build</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Stop losing hours to repetitive tasks. I engineer intelligent systems that run your operations flawlessly while you focus on growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {automations.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: item.delay }}
            >
              <Card className="bg-[#111827] border-white/5 hover:border-indigo-500/50 transition-colors group cursor-pointer h-full relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardContent className="p-6 relative z-10 space-y-4">
                  <div className="p-3 bg-white/5 w-fit rounded-lg group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
