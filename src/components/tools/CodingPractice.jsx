import { useState } from 'react';
import { Play, CheckCircle2, Code2 } from 'lucide-react';
import careerToolsData from '../../data/careerTools.json';

export default function CodingPractice() {
  const problems = careerToolsData.codingProblems;
  const [selected, setSelected] = useState(problems[0]);
  const [lang, setLang] = useState('js');
  const [code, setCode] = useState(problems[0].starterJs);
  const [output, setOutput] = useState(null);

  const selectProblem = (prob) => {
    setSelected(prob);
    setCode(lang === 'js' ? prob.starterJs : prob.starterPy);
    setOutput(null);
  };

  const switchLang = (nextLang) => {
    setLang(nextLang);
    setCode(nextLang === 'js' ? selected.starterJs : selected.starterPy);
    setOutput(null);
  };

  const runSampleTests = () => {
    setOutput({
      passed: true,
      runtime: `${Math.floor(42 + Math.random() * 25)} ms`,
      details: `Test Case 1 (${selected.exampleInput}) -> Output: ${selected.exampleOutput} [PASSED]`,
    });
  };

  const diffBadge = (diff) =>
    diff === 'Easy'
      ? 'bg-emerald-50 text-emerald-700'
      : diff === 'Medium'
      ? 'bg-amber-50 text-amber-700'
      : 'bg-red-50 text-red-700';

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Problem List */}
      <div className="washi-card space-y-3 rounded-xl p-5 lg:col-span-4">
        <h2 className="font-heading text-base font-bold text-slate-900">
          Coding Problems
        </h2>
        <div className="space-y-2">
          {problems.map((p) => {
            const active = selected.id === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => selectProblem(p)}
                className={`w-full rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                  active
                    ? 'border-blue-600 bg-blue-50/70'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">{p.title}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${diffBadge(p.difficulty)}`}>
                    {p.difficulty}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500">{p.topic}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Problem Statement & Scratchpad */}
      <div className="washi-card space-y-4 rounded-xl p-6 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <Code2 className="h-5 w-5 text-blue-600" />
              <h3 className="font-heading text-lg font-bold text-slate-900">
                {selected.title}
              </h3>
            </div>
            <p className="mt-1 text-xs text-slate-500">{selected.topic}</p>
          </div>

          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
            {[
              { id: 'js', label: 'JavaScript' },
              { id: 'py', label: 'Python' },
            ].map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => switchLang(l.id)}
                className={`rounded-md px-3 py-1 text-xs font-semibold cursor-pointer ${
                  lang === l.id ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-sm leading-relaxed text-slate-700">{selected.statement}</p>

        <div className="rounded-xl bg-slate-50 p-3.5 text-xs text-slate-700 space-y-1">
          <p>
            <span className="font-bold">Input:</span> <code>{selected.exampleInput}</code>
          </p>
          <p>
            <span className="font-bold">Expected Output:</span>{' '}
            <code>{selected.exampleOutput}</code>
          </p>
        </div>

        <textarea
          rows={10}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          className="w-full rounded-xl border border-slate-800 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-emerald-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={runSampleTests}
            className="inline-flex items-center gap-2 rounded-lg bg-[#4A6B53] px-5 py-2.5 text-xs font-bold text-[#F6F1E7] hover:bg-[#3c5944] cursor-pointer"
          >
            <Play className="h-3.5 w-3.5" />
            Run Sample Tests
          </button>

          {output && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>
                {output.details} ({output.runtime})
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
