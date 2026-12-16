'use client';

import { useState } from 'react';
import { CrudManager } from '@/components/admin/CrudManager';

export default function AdminSkillsPage() {
  const [tab, setTab] = useState<'skills' | 'experiences' | 'certifications'>('skills');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 border-b border-white/10 pb-3">
        {[
          { id: 'skills', label: 'Technical Skills' },
          { id: 'experiences', label: 'Work Experience' },
          { id: 'certifications', label: 'Certifications' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id as typeof tab)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
              tab === t.id
                ? 'bg-cyan-400 text-slate-950'
                : 'border border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'skills' && (
        <CrudManager
          title="Skills Management"
          subtitle="Manage programming languages, frameworks, AI/ML tools, and proficiency."
          endpoint="/api/skills"
          primaryField="name"
          secondaryField="category"
          hasStatus={false}
          fields={[
            { key: 'name', label: 'Skill Name', type: 'text', required: true },
            {
              key: 'category',
              label: 'Category',
              type: 'select',
              options: ['Languages', 'AI & ML', 'Frameworks', 'Cloud & DevOps', 'Databases', 'Tools'],
            },
            { key: 'proficiency', label: 'Proficiency (1-100)', type: 'number', required: true },
            { key: 'sortOrder', label: 'Sort Order', type: 'number' },
          ]}
        />
      )}

      {tab === 'experiences' && (
        <CrudManager
          title="Experience Management"
          subtitle="Manage work experience, internships, and career timeline."
          endpoint="/api/experiences"
          primaryField="role"
          secondaryField="company"
          fields={[
            { key: 'role', label: 'Role / Title', type: 'text', required: true },
            { key: 'company', label: 'Company / Organization', type: 'text', required: true },
            { key: 'location', label: 'Location', type: 'text' },
            { key: 'period', label: 'Period', type: 'text', required: true, placeholder: '2024 – Present' },
            {
              key: 'type',
              label: 'Type',
              type: 'select',
              options: ['Full-time', 'Internship', 'Freelance', 'Research', 'Leadership'],
            },
            { key: 'description', label: 'Description', type: 'textarea', required: true },
            { key: 'technologies', label: 'Technologies', type: 'tags' },
            { key: 'current', label: 'Current Role', type: 'checkbox' },
            { key: 'status', label: 'Status', type: 'select', options: ['published', 'draft'] },
          ]}
        />
      )}

      {tab === 'certifications' && (
        <CrudManager
          title="Certifications Management"
          subtitle="Manage technical certifications and credentials."
          endpoint="/api/certifications"
          primaryField="title"
          secondaryField="issuer"
          fields={[
            { key: 'title', label: 'Certification Title', type: 'text', required: true },
            { key: 'issuer', label: 'Issuer', type: 'text', required: true },
            { key: 'issueDate', label: 'Issue Date', type: 'text' },
            { key: 'category', label: 'Category', type: 'text' },
            { key: 'credentialUrl', label: 'Verification URL', type: 'text' },
            { key: 'status', label: 'Status', type: 'select', options: ['published', 'draft'] },
          ]}
        />
      )}
    </div>
  );
}
