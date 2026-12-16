'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { contactSubmitSchema } from '@/lib/validations/schemas';
import type { z } from 'zod';

type ContactValues = z.infer<typeof contactSubmitSchema>;

export function ContactForm() {
  const [serverMsg, setServerMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSubmitSchema),
    defaultValues: {
      inquiryType: 'General',
    },
  });

  const onSubmit = async (values: ContactValues) => {
    setServerMsg(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to send message');
      }
      setServerMsg({ type: 'success', text: data.message || 'Message sent successfully!' });
      reset();
    } catch (err) {
      setServerMsg({
        type: 'error',
        text: err instanceof Error ? err.message : 'Something went wrong',
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="theme-card p-6 sm:p-8 space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-theme-text mb-1.5">Your Name</label>
          <input
            {...register('name')}
            placeholder="Alex Rivera"
            className="w-full rounded-xl border border-theme-border bg-theme-surface-2 px-3.5 py-2.5 text-sm text-theme-text focus:border-theme-primary focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-theme-text mb-1.5">Email Address</label>
          <input
            type="email"
            {...register('email')}
            placeholder="alex@example.com"
            className="w-full rounded-xl border border-theme-border bg-theme-surface-2 px-3.5 py-2.5 text-sm text-theme-text focus:border-theme-primary focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-theme-text mb-1.5">Inquiry Type</label>
          <select
            {...register('inquiryType')}
            className="w-full rounded-xl border border-theme-border bg-theme-surface-2 px-3.5 py-2.5 text-sm text-theme-text focus:border-theme-primary focus:outline-none"
          >
            <option value="General">General</option>
            <option value="Collaboration">Collaboration</option>
            <option value="Job Opportunity">Job Opportunity</option>
            <option value="Freelance">Freelance</option>
            <option value="Travel & Media">Travel &amp; Media</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-theme-text mb-1.5">Subject</label>
          <input
            {...register('subject')}
            placeholder="AI Engineering Collaboration"
            className="w-full rounded-xl border border-theme-border bg-theme-surface-2 px-3.5 py-2.5 text-sm text-theme-text focus:border-theme-primary focus:outline-none"
          />
          {errors.subject && (
            <p className="mt-1 text-xs text-rose-400">{errors.subject.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-theme-text mb-1.5">Message</label>
        <textarea
          rows={5}
          {...register('message')}
          placeholder="Tell me about your project, role, or idea..."
          className="w-full rounded-xl border border-theme-border bg-theme-surface-2 px-3.5 py-2.5 text-sm text-theme-text focus:border-theme-primary focus:outline-none"
        />
        {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message.message}</p>}
      </div>

      {serverMsg && (
        <div
          className={`flex items-center gap-2 rounded-xl border p-3.5 text-xs font-medium ${
            serverMsg.type === 'success'
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600'
              : 'border-rose-500/40 bg-rose-500/10 text-rose-600'
          }`}
        >
          {serverMsg.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{serverMsg.text}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="theme-btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
      </button>
    </form>
  );
}
