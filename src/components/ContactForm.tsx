'use client';

import * as React from 'react';
import { useForm as useReactHookForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ContactFormData, contactFormSchema } from '@/lib/validation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import axios from 'axios';

export default function ContactForm() {
  const [status, setStatus] = React.useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = React.useState('');

  const { register, handleSubmit, formState: { errors }, reset } = useReactHookForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema)
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus('loading');
    try {
      await axios.post('/api/contact', data);
      setStatus('success');
      reset();
      
      setTimeout(() => {
        setStatus('idle');
      }, 5000);
    } catch (error: unknown) {
      setStatus('error');
      if (axios.isAxiosError(error)) {
        setErrorMessage(error.response?.data?.message || 'Something went wrong. Please try again later.');
      } else {
        setErrorMessage('An unexpected error occurred.');
      }
    }
  };

  return (
    <div className="bg-[#111827] border border-white/10 rounded-2xl p-8 md:p-12 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none" />
      
      <div className="mb-10 text-center relative z-10">
        <h2 className="text-3xl font-bold text-white mb-4">Let&apos;s Build Something <span className="text-gradient">Epic</span></h2>
        <p className="text-gray-400">Fill out the form below and I&apos;ll get back to you within 24 hours.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Full Name *</label>
            <Input 
              {...register('name')} 
              placeholder="Elon Musk"
              className="bg-[#0B0F19] border-white/10 focus-visible:ring-indigo-500 text-white h-12"
            />
            {errors.name && <p className="text-red-400 text-xs">{errors.name.message}</p>}
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Email Address *</label>
            <Input 
              {...register('email')} 
              type="email" 
              placeholder="elon@tesla.com"
              className="bg-[#0B0F19] border-white/10 focus-visible:ring-indigo-500 text-white h-12"
            />
            {errors.email && <p className="text-red-400 text-xs">{errors.email.message}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-300">Company Name (Optional)</label>
          <Input 
            {...register('company')} 
            placeholder="Tesla, Inc."
            className="bg-[#0B0F19] border-white/10 focus-visible:ring-indigo-500 text-white h-12"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Service Needed *</label>
            <select 
              {...register('service')}
              className="flex h-12 w-full items-center justify-between rounded-md border border-white/10 bg-[#0B0F19] px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="" disabled selected>Select a Service</option>
              <option value="Lead Generation Bot">Lead Generation Bot</option>
              <option value="AI Customer Support">AI Customer Support</option>
              <option value="CRM Automation">CRM Workflow Automation</option>
              <option value="Full Stack App">Full-Stack Custom App</option>
              <option value="Other">Other Automation</option>
            </select>
            {errors.service && <p className="text-red-400 text-xs">{errors.service.message}</p>}
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Budget Range *</label>
            <select 
              {...register('budget')}
              className="flex h-12 w-full items-center justify-between rounded-md border border-white/10 bg-[#0B0F19] px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="" disabled selected>Select Budget</option>
              <option value="$1k - $3k">$1,000 - $3,000</option>
              <option value="$3k - $10k">$3,000 - $10,000</option>
              <option value="$10k+">$10,000+</option>
            </select>
            {errors.budget && <p className="text-red-400 text-xs">{errors.budget.message}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-300">Project Details *</label>
          <textarea 
            {...register('message')} 
            placeholder="Tell me about your current bottlenecks and what you want to automate..."
            className="flex min-h-[150px] w-full rounded-md border border-white/10 bg-[#0B0F19] px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          />
          {errors.message && <p className="text-red-400 text-xs">{errors.message.message}</p>}
        </div>

        <Button 
          type="submit" 
          disabled={status === 'loading'}
          className="w-full h-14 text-base bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 border-0"
        >
          {status === 'loading' ? (
            <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Sending Request...</>
          ) : (
            'Send Project Request'
          )}
        </Button>

        {status === 'success' && (
          <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg flex items-center text-green-400">
            <CheckCircle2 className="w-5 h-5 mr-3 shrink-0" />
            <p className="text-sm">Success! Your request has been sent. Check your email for confirmation.</p>
          </div>
        )}

        {status === 'error' && (
          <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center text-red-400">
            <AlertCircle className="w-5 h-5 mr-3 shrink-0" />
            <p className="text-sm">{errorMessage}</p>
          </div>
        )}
      </form>
    </div>
  );
}
