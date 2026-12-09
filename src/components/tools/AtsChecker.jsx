import { useState } from 'react';
import { Sparkles, CheckCircle2, AlertTriangle, FileSearch } from 'lucide-react';

const STOPWORDS = new Set([
  'with', 'that', 'this', 'from', 'have', 'will', 'your', 'about', 'work',
  'team', 'strong', 'experience', 'using', 'build', 'skills', 'role', 'looking',
  'and', 'the', 'for', 'are', 'you', 'our', 'into', 'such', 'good', 'able',
]);

export default function AtsChecker() {
  const [resumeText, setResumeText] = useState('');
  const [jobDesc, setJobDesc] = useState('');
  const [analysis, setAnalysis] = useState(null);

  const loadSample = () => {
    setResumeText(
      'Aarav Sharma — Frontend Engineering Student. Skills: React, TypeScript, Tailwind CSS, JavaScript, REST APIs, Git, Responsive Design. Built a fintech dashboard and e-commerce storefront with Lighthouse score 96.'
    );
    setJobDesc(
      'We are hiring a Frontend Intern proficient in React, TypeScript, Tailwind CSS, GraphQL, Jest testing, Git, and REST APIs to build responsive web applications.'
    );
  };

  const handleAnalyze = (e) => {
    e.preventDefault();
    if (!resumeText.trim() || !jobDesc.trim()) return;

    const extractWords = (text) =>
      Array.from(
        new Set(
          text
            .toLowerCase()
            .replace(/[^a-z0-9+#.\s]/g, ' ')
            .split(/\s+/)
            .filter((w) => w.length >= 3 && !STOPWORDS.has(w))
        )
      );

    const jdKeywords = extractWords(jobDesc).slice(0, 18);
    const resumeLower = resumeText.toLowerCase();

    const matched = jdKeywords.filter((kw) => resumeLower.includes(kw));
    const missing = jdKeywords.filter((kw) => !resumeLower.includes(kw));
    const score = jdKeywords.length
      ? Math.round((matched.length / jdKeywords.length) * 100)
      : 0;

    setAnalysis({ score, matched, missing });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <form
        onSubmit={handleAnalyze}
        className="washi-card space-y-4 rounded-xl p-6 lg:col-span-3"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-heading text-lg font-bold text-slate-900">
              ATS Resume Checker
            </h2>
            <p className="text-xs text-slate-500">
              Compare your resume against any job description to spot missing keywords.
            </p>
          </div>
          <button
            type="button"
            onClick={loadSample}
            className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 cursor-pointer"
          >
            Load Sample
          </button>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700">
            Paste Your Resume Text
          </label>
          <textarea
            rows={5}
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Paste your skills, experience, and project bullet points..."
            className="mt-1.5 w-full rounded-xl border border-slate-200 p-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700">
            Paste Target Job Description
          </label>
          <textarea
            rows={5}
            value={jobDesc}
            onChange={(e) => setJobDesc(e.target.value)}
            placeholder="Paste the internship or job requirements..."
            className="mt-1.5 w-full rounded-xl border border-slate-200 p-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-[#1B365D] px-5 py-2.5 text-sm font-semibold text-[#F6F1E7] hover:bg-[#C84B31] cursor-pointer"
        >
          <FileSearch className="h-4 w-4" />
          Check ATS Match
        </button>
      </form>

      {/* Results Panel */}
      <div className="washi-card rounded-xl p-6 lg:col-span-2">
        <h3 className="font-heading text-base font-bold text-slate-900">
          Match Report
        </h3>

        {analysis ? (
          <div className="mt-5 space-y-5">
            <div className="rounded-2xl bg-slate-50 p-5 text-center">
              <p className="text-xs font-medium text-slate-500">ATS Compatibility Score</p>
              <p
                className={`mt-1 font-heading text-4xl font-extrabold ${
                  analysis.score >= 70
                    ? 'text-emerald-600'
                    : analysis.score >= 45
                    ? 'text-amber-600'
                    : 'text-red-600'
                }`}
              >
                {analysis.score}%
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {analysis.score >= 70
                  ? 'Strong match! Ready to apply.'
                  : 'Add missing keywords below to boost shortlisting.'}
              </p>
            </div>

            <div>
              <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                Matched Keywords ({analysis.matched.length})
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {analysis.matched.map((kw) => (
                  <span
                    key={kw}
                    className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 border border-emerald-200"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="flex items-center gap-1.5 text-xs font-bold text-amber-700">
                <AlertTriangle className="h-4 w-4" />
                Missing Keywords ({analysis.missing.length})
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {analysis.missing.map((kw) => (
                  <span
                    key={kw}
                    className="rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800 border border-amber-200"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-blue-50/70 p-4 text-xs text-blue-900 space-y-1">
              <p className="flex items-center gap-1.5 font-bold">
                <Sparkles className="h-3.5 w-3.5 text-blue-600" />
                Actionable Tips
              </p>
              <p>&bull; Mirror exact terminology from the job description in your skills section.</p>
              <p>&bull; Quantify project impact with metrics (e.g., latency reduced by 30%).</p>
            </div>
          </div>
        ) : (
          <div className="mt-8 text-center text-sm text-slate-400">
            Paste your resume and job description (or click &ldquo;Load Sample&rdquo;) to see your ATS score.
          </div>
        )}
      </div>
    </div>
  );
}
