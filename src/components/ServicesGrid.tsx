'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const services = [
  {
    title: 'AI Chatbot Development',
    description: 'Custom-trained AI agents that handle customer support, qualify leads, and book appointments 24/7.',
    process: ['Data Collection & Training', 'Prompt Engineering', 'Platform Integration', 'Testing & Deployment'],
    tools: ['OpenAI / Anthropic', 'Voiceflow / Stack AI', 'Custom Webhooks', 'React / Next.js']
  },
  {
    title: 'CRM Automation',
    description: 'Seamless integration of your CRM with marketing pipelines to eliminate manual data entry.',
    process: ['Workflow Auditing', 'API Mapping', 'Automation Logic Setup', 'Data Migration'],
    tools: ['HubSpot / Salesforce', 'Zapier / Make.com', 'Airtable', 'Custom APIs']
  },
  {
    title: 'AI Lead Generation Systems',
    description: 'Automated scraping and outbound outreach systems to keep your sales pipeline full.',
    process: ['Target Audience Defining', 'Scraping Setup', 'Email Warm-up Sequence', 'AI Personalization'],
    tools: ['Instantly / Lemlist', 'Apify / Phantombuster', 'Clay.com', 'OpenAI']
  },
  {
    title: 'Workflow Custom Apps',
    description: 'Internal operational dashboards tailored to your specific business logic.',
    process: ['Requirements Gathering', 'UI/UX Design', 'Full-stack Development', 'Deployment'],
    tools: ['Next.js / React', 'Supabase / Firebase', 'TailwindCSS', 'Vercel']
  }
];

export default function ServicesGrid() {
  return (
    <div className="grid md:grid-cols-2 gap-8 mt-12">
      {services.map((service, idx) => (
        <motion.div
          key={service.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1, duration: 0.5 }}
          viewport={{ once: true, margin: '-50px' }}
          className="bg-[#111827] border border-white/10 rounded-xl p-8 hover:border-indigo-500/50 transition-colors relative group overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
            <p className="text-gray-400 mb-8 h-12">{service.description}</p>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-4">Process</h4>
                <ul className="space-y-3">
                  {service.process.map(step => (
                    <li key={step} className="flex items-start text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mr-2 mt-0.5 shrink-0" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="text-sm font-semibold text-sky-400 uppercase tracking-wider mb-4">Tools Used</h4>
                <ul className="space-y-3">
                  {service.tools.map(tool => (
                    <li key={tool} className="flex items-center text-sm text-gray-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-sky-500 mr-2 shrink-0" />
                      <span>{tool}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
