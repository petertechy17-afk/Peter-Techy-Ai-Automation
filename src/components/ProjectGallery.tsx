'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ExternalLink, BarChart3, Clock, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

const projects = [
  {
    id: 1,
    name: 'Real Estate AI Lead Generator',
    industry: 'Real Estate',
    type: 'Lead Generation Bot',
    results: 'Generated 300 leads per month automatically',
    image: 'bg-gradient-to-br from-blue-900 to-slate-900',
    details: {
      problem: 'Manual cold calling and emailing was slow and yielded low conversion rates.',
      solution: 'An automated scraping system integrated with OpenAI to qualify and book meetings on autopilot.',
      tools: ['Instantly', 'OpenAI', 'Apify', 'Make.com'],
      metrics: [
        { label: 'Time Saved', value: '40hrs/week', icon: <Clock /> },
        { label: 'New Leads', value: '300/mo', icon: <BarChart3 /> },
        { label: 'Conversion', value: '+35%', icon: <TrendingUp /> }
      ]
    }
  },
  {
    id: 2,
    name: 'E-commerce Order Auto-Fulfillment',
    industry: 'Retail / E-Commerce',
    type: 'Workflow Automation',
    results: '80% time saved on manual order handling',
    image: 'bg-gradient-to-br from-indigo-900 to-slate-900',
    details: {
      problem: 'High volume of orders required manual verification and warehouse routing.',
      solution: 'A webhook-based rule engine that routes orders instantly based on inventory and location.',
      tools: ['Shopify API', 'Zapier', 'Stripe', 'Airtable'],
      metrics: [
        { label: 'Speed', value: 'Instant', icon: <Clock /> },
        { label: 'Errors', value: '-99%', icon: <TrendingUp /> },
        { label: 'Cost Saved', value: '$4k/mo', icon: <BarChart3 /> }
      ]
    }
  },
  {
    id: 3,
    name: 'SaaS Customer Support Bot',
    industry: 'SaaS',
    type: 'AI Chatbot',
    results: 'Deflected 60% of tier-1 support tickets',
    image: 'bg-gradient-to-br from-emerald-900 to-slate-900',
    details: {
      problem: 'Support agents were overwhelmed with repetitive questions.',
      solution: 'A RAG-based AI model trained on the company knowledge base for instant answers.',
      tools: ['Stack AI', 'Pinecone', 'Intercom', 'Next.js'],
      metrics: [
        { label: 'Ticket Drop', value: '60%', icon: <BarChart3 /> },
        { label: 'Resolution Time', value: '< 2 mins', icon: <Clock /> },
        { label: 'CSAT Score', value: '98%', icon: <TrendingUp /> }
      ]
    }
  },
  {
    id: 4,
    name: 'B2B Analytics Dashboard',
    industry: 'Finance',
    type: 'Custom Web App',
    results: 'Centralized 5 data streams into 1 automated view',
    image: 'bg-gradient-to-br from-purple-900 to-slate-900',
    details: {
      problem: 'Management spent days combining reports from different platforms.',
      solution: 'A real-time React dashboard pooling data via APIs with automated daily PDF reports.',
      tools: ['React', 'Tremor', 'Node.js', 'PostgreSQL'],
      metrics: [
        { label: 'Data Sources', value: '5 APIs', icon: <BarChart3 /> },
        { label: 'Report Time', value: 'Automated', icon: <Clock /> },
        { label: 'Visibility', value: 'Real-time', icon: <TrendingUp /> }
      ]
    }
  }
];

export default function ProjectGallery() {
  const [selectedProject, setSelectedProject] = React.useState<typeof projects[0] | null>(null);

  return (
    <>
      <div className="grid md:grid-cols-2 gap-8 mt-12">
        {projects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1, duration: 0.4 }}
            viewport={{ once: true, margin: '-50px' }}
            onClick={() => setSelectedProject(project)}
          >
            <Card className={`cursor-pointer overflow-hidden border-white/10 hover:border-indigo-500/50 transition-all hover:shadow-2xl hover:shadow-indigo-500/10 ${project.image} group min-h-[300px] flex flex-col justify-end p-6 relative`}>
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-0" />
              
              <div className="relative z-10 flex flex-col items-start gap-4">
                <Badge className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500/30 font-medium px-3 py-1">
                  {project.type}
                </Badge>
                
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{project.name}</h3>
                  <p className="text-gray-300 font-medium">{project.results}</p>
                </div>
                
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0 text-white self-end mt-4">
                  <ExternalLink size={18} />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Case Study Modal */}
      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="w-[95vw] max-w-3xl bg-[#0B0F19] border-white/10 text-white p-0 overflow-hidden rounded-xl">
          {selectedProject && (
            <div className="flex flex-col max-h-[90vh]">
              {/* Header Image Area */}
              <div className={`h-48 w-full ${selectedProject.image} p-8 flex items-end relative`}>
                <div className="absolute inset-0 bg-black/40 z-0" />
                <div className="relative z-10">
                  <Badge className="bg-white/20 text-white border-none mb-3 hover:bg-white/30">
                    {selectedProject.industry} • {selectedProject.type}
                  </Badge>
                  <DialogTitle className="text-3xl font-bold text-white">
                    {selectedProject.name}
                  </DialogTitle>
                </div>
              </div>
              
              {/* Content Area */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-8 flex-1 scrollbar-hide">
                <DialogDescription className="text-lg text-indigo-300 font-medium">
                  {selectedProject.results}
                </DialogDescription>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">The Problem</h4>
                      <p className="text-gray-200 leading-relaxed text-sm sm:text-base">{selectedProject.details.problem}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">The Solution</h4>
                      <p className="text-gray-200 leading-relaxed text-sm sm:text-base">{selectedProject.details.solution}</p>
                    </div>
                  </div>

                  <div className="bg-[#111827] rounded-xl p-4 sm:p-6 border border-white/5 space-y-6">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Tools & Stack</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.details.tools.map(tool => (
                          <Badge key={tool} variant="outline" className="border-white/10 text-gray-300 text-[10px] sm:text-xs">
                            {tool}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Key Metrics</h4>
                      <div className="space-y-3 sm:space-y-4">
                        {selectedProject.details.metrics.map(metric => (
                          <div key={metric.label} className="flex justify-between items-center bg-white/5 p-3 rounded-lg overflow-hidden">
                            <div className="flex items-center gap-2 text-gray-400 text-xs sm:text-sm shrink-0">
                              {React.cloneElement(metric.icon as React.ReactElement, { size: 14 })}
                              <span>{metric.label}</span>
                            </div>
                            <span className="font-bold text-white text-xs sm:text-sm ml-2 truncate">{metric.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer CTA */}
              <div className="p-4 sm:p-6 border-t border-white/10 flex justify-center bg-[#0B0F19] z-20">
                <Link
                href="/contact"
                className="inline-flex w-full sm:w-auto items-center justify-center h-12 px-8 text-base font-medium rounded-lg bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white shadow-lg hover:shadow-indigo-500/20 transition-all"
              >
                Build Something Similar
              </Link>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
