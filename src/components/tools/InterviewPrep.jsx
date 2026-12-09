import { useState } from 'react';
import { ChevronDown, CheckCircle2 } from 'lucide-react';
import careerToolsData from '../../data/careerTools.json';

export default function InterviewPrep() {
  const [category, setCategory] = useState('All');
  const [openId, setOpenId] = useState('iq-1');
  const [practiced, setPracticed] = useState([]);

  const items = careerToolsData.interviewQA.filter(
    (q) => category === 'All' || q.category === category
  );

  const togglePracticed = (id) => {
    setPracticed((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="washi-card rounded-xl p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-heading text-lg font-bold text-slate-900">
            Interview Preparation Q&amp;A
          </h2>
          <p className="text-xs text-slate-500">
            Practiced {practiced.length} of {careerToolsData.interviewQA.length} curated questions
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {['All', 'Technical', 'Behavioral', 'HR'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[#1B365D] text-[#F6F1E7]'
                  : 'border border-[#D6CCB8] bg-[#F6F1E7] text-[#5C574F] hover:bg-[#EFE8D8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {items.map((item) => {
          const isOpen = openId === item.id;
          const isDone = practiced.includes(item.id);
          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/50"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-700">
                    {item.category}
                  </span>
                  <span className="font-heading text-sm font-bold text-slate-900">
                    {item.question}
                  </span>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                    isOpen ? 'rotate-180 text-blue-600' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-slate-200 bg-white px-5 py-4">
                  <p className="text-sm leading-relaxed text-slate-600">{item.answer}</p>
                  <button
                    type="button"
                    onClick={() => togglePracticed(item.id)}
                    className={`mt-4 inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                      isDone
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {isDone ? 'Practiced' : 'Mark as Practiced'}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
