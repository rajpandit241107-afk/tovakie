import { useState } from 'react';
import { BarChart3, Sparkles } from 'lucide-react';

const INITIAL_SKILLS = [
  { id: 'dsa', label: 'Data Structures', value: 7 },
  { id: 'frontend', label: 'Frontend / UI', value: 8 },
  { id: 'backend', label: 'Backend & APIs', value: 6 },
  { id: 'sql', label: 'SQL & Databases', value: 7 },
  { id: 'design', label: 'System Design', value: 5 },
  { id: 'comm', label: 'Communication', value: 8 },
];

export default function SkillEvaluation() {
  const [skills, setSkills] = useState(INITIAL_SKILLS);

  const updateSkill = (id, val) => {
    setSkills((prev) =>
      prev.map((s) => (s.id === id ? { ...s, value: Number(val) } : s))
    );
  };

  const avg = (skills.reduce((sum, s) => sum + s.value, 0) / skills.length).toFixed(1);
  const lowest = [...skills].sort((a, b) => a.value - b.value)[0];

  // Build SVG Radar Polygon (6 axes)
  const center = 120;
  const maxRadius = 88;
  const points = skills
    .map((s, idx) => {
      const angle = (Math.PI * 2 * idx) / skills.length - Math.PI / 2;
      const r = (s.value / 10) * maxRadius;
      const x = center + r * Math.cos(angle);
      const y = center + r * Math.sin(angle);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Sliders */}
      <div className="washi-card rounded-xl p-6">
        <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-slate-900">
          <BarChart3 className="h-5 w-5 text-blue-600" />
          Self-Assessment Skill Ratings
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Rate your current confidence (1–10) to generate your live skill profile.
        </p>

        <div className="mt-6 space-y-4">
          {skills.map((s) => (
            <div key={s.id}>
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-700">{s.label}</span>
                <span className="text-blue-700">{s.value} / 10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={s.value}
                onChange={(e) => updateSkill(s.id, e.target.value)}
                className="mt-1.5 w-full accent-blue-600 cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Radar & Bar Visualization */}
      <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-heading text-base font-bold text-slate-900">
              Live Skill Radar
            </h3>
            <p className="text-xs text-slate-500">Overall Readiness: {avg} / 10</p>
          </div>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
            {Number(avg) >= 7.5 ? 'Internship Ready' : 'Building Momentum'}
          </span>
        </div>

        {/* SVG Radar */}
        <div className="my-4 flex justify-center">
          <svg width="240" height="240" viewBox="0 0 240 240" className="overflow-visible">
            {[0.25, 0.5, 0.75, 1].map((scale) => (
              <polygon
                key={scale}
                points={skills
                  .map((_, idx) => {
                    const angle = (Math.PI * 2 * idx) / skills.length - Math.PI / 2;
                    const r = scale * maxRadius;
                    return `${(center + r * Math.cos(angle)).toFixed(1)},${(
                      center +
                      r * Math.sin(angle)
                    ).toFixed(1)}`;
                  })
                  .join(' ')}
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="1"
              />
            ))}
            <polygon
              points={points}
              fill="rgba(27, 54, 93, 0.22)"
              stroke="#1B365D"
              strokeWidth="2.5"
            />
            {skills.map((s, idx) => {
              const angle = (Math.PI * 2 * idx) / skills.length - Math.PI / 2;
              const lx = center + (maxRadius + 20) * Math.cos(angle);
              const ly = center + (maxRadius + 20) * Math.sin(angle);
              return (
                <text
                  key={s.id}
                  x={lx}
                  y={ly}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-slate-600 text-[10px] font-semibold"
                >
                  {s.label.split(' ')[0]}
                </text>
              );
            })}
          </svg>
        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-4 text-xs text-blue-900">
          <p className="flex items-center gap-1.5 font-bold">
            <Sparkles className="h-4 w-4 text-blue-600" />
            Recommended Next Focus
          </p>
          <p className="mt-1">
            Your lowest-rated area is <span className="font-bold">{lowest.label}</span> ({lowest.value}/10).
            Consider taking a domain assessment or roadmap module to level it up.
          </p>
        </div>
      </div>
    </div>
  );
}
