import { useState } from 'react';
import { Printer, Plus, Trash2 } from 'lucide-react';

export default function ResumeBuilder() {
  const [profile, setProfile] = useState({
    name: 'Aarav Sharma',
    role: 'Frontend Engineering Student',
    email: 'aarav.sharma@student.edu',
    phone: '+91 98765 43210',
    location: 'Bengaluru, India',
    links: 'github.com/aaravsharma | linkedin.com/in/aaravsharma',
    summary:
      'Computer Science undergraduate passionate about building fast, accessible React applications and clean design systems.',
    education: 'B.Tech in Computer Science, NIT Trichy (2023 – 2027) · CGPA: 8.9/10',
    skills: 'React, TypeScript, Tailwind CSS, Node.js, PostgreSQL, Git',
  });

  const [projects, setProjects] = useState([
    {
      title: 'Tovakie Career Portal UI',
      tech: 'React, Tailwind CSS',
      desc: 'Built a responsive EdTech portal with interactive filters, assessment engine, and student dashboard.',
    },
    {
      title: 'Real-Time Expense Tracker',
      tech: 'TypeScript, Node.js',
      desc: 'Implemented JWT auth, recurring budget alerts, and CSV export for 300+ beta users.',
    },
  ]);

  const updateField = (key, value) =>
    setProfile((prev) => ({ ...prev, [key]: value }));

  const addProject = () =>
    setProjects((prev) => [...prev, { title: '', tech: '', desc: '' }]);

  const updateProject = (idx, key, val) =>
    setProjects((prev) => prev.map((p, i) => (i === idx ? { ...p, [key]: val } : p)));

  const removeProject = (idx) =>
    setProjects((prev) => prev.filter((_, i) => i !== idx));

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Left Editor */}
      <div className="washi-card space-y-5 rounded-xl p-6 print:hidden">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-heading text-lg font-bold text-slate-900">
              Live Resume Editor
            </h2>
            <p className="text-xs text-slate-500">
              Edit your details on the left and preview your ATS-ready resume on the right.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1B365D] px-4 py-2 text-xs font-semibold text-[#F6F1E7] hover:bg-[#C84B31] cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            Print / PDF
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-slate-700">Full Name</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => updateField('name', e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">Target Role</label>
            <input
              type="text"
              value={profile.role}
              onChange={(e) => updateField('role', e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">Email</label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => updateField('email', e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">Phone</label>
            <input
              type="text"
              value={profile.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700">Location &amp; Links</label>
          <input
            type="text"
            value={profile.links}
            onChange={(e) => updateField('links', e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700">Professional Summary</label>
          <textarea
            rows={2}
            value={profile.summary}
            onChange={(e) => updateField('summary', e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700">Education</label>
          <input
            type="text"
            value={profile.education}
            onChange={(e) => updateField('education', e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700">
            Skills <span className="font-normal text-slate-400">(comma separated)</span>
          </label>
          <input
            type="text"
            value={profile.skills}
            onChange={(e) => updateField('skills', e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Projects */}
        <div className="space-y-3 border-t border-slate-100 pt-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Projects
            </h3>
            <button
              type="button"
              onClick={addProject}
              className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Project
            </button>
          </div>
          {projects.map((proj, idx) => (
            <div key={idx} className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Project Title"
                  value={proj.title}
                  onChange={(e) => updateProject(idx, 'title', e.target.value)}
                  className="flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
                />
                <input
                  type="text"
                  placeholder="Tech Stack"
                  value={proj.tech}
                  onChange={(e) => updateProject(idx, 'tech', e.target.value)}
                  className="w-36 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
                />
                <button
                  type="button"
                  onClick={() => removeProject(idx)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                  aria-label="Remove project"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <textarea
                rows={2}
                placeholder="Impact & key achievements..."
                value={proj.desc}
                onChange={(e) => updateProject(idx, 'desc', e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Right Printable Preview */}
      <div className="washi-card-elevated rounded-xl p-8 print:border-0 print:shadow-none">
        <div className="border-b-2 border-slate-900 pb-4">
          <h1 className="font-heading text-2xl font-extrabold text-slate-900">
            {profile.name || 'Your Name'}
          </h1>
          <p className="text-sm font-semibold text-blue-700">{profile.role}</p>
          <p className="mt-1.5 text-xs text-slate-600">
            {profile.email} &bull; {profile.phone} &bull; {profile.location}
          </p>
          <p className="text-xs text-slate-500">{profile.links}</p>
        </div>

        <div className="mt-5 space-y-5 text-sm">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-1">
              Summary
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">{profile.summary}</p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-1">
              Education
            </h2>
            <p className="mt-2 text-xs font-medium text-slate-800">{profile.education}</p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-1">
              Technical Skills
            </h2>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {profile.skills
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean)
                .map((skill) => (
                  <span
                    key={skill}
                    className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-800"
                  >
                    {skill}
                  </span>
                ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-1">
              Projects
            </h2>
            <div className="mt-2 space-y-3">
              {projects.map((p, idx) => (
                <div key={idx}>
                  <div className="flex items-baseline justify-between">
                    <p className="text-xs font-bold text-slate-900">{p.title || 'Project Title'}</p>
                    <span className="text-[11px] font-medium text-blue-700">{p.tech}</span>
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
