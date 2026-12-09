import { useState } from 'react';
import { CheckCircle2, Circle, Map } from 'lucide-react';
import careerToolsData from '../../data/careerTools.json';

export default function CareerRoadmaps() {
  const tracks = Object.keys(careerToolsData.roadmaps);
  const [selectedTrack, setSelectedTrack] = useState(tracks[0]);
  const [completed, setCompleted] = useState({});

  const steps = careerToolsData.roadmaps[selectedTrack];
  const trackDoneCount = steps.filter((s) => completed[`${selectedTrack}-${s.step}`]).length;
  const pct = Math.round((trackDoneCount / steps.length) * 100);

  const toggleStep = (stepName) => {
    const key = `${selectedTrack}-${stepName}`;
    setCompleted((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="washi-card rounded-xl p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-slate-900">
            <Map className="h-5 w-5 text-blue-600" />
            Interactive Career Roadmaps
          </h2>
          <p className="text-xs text-slate-500">
            Select a track and check off milestones as you learn.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {tracks.map((track) => (
            <button
              key={track}
              type="button"
              onClick={() => setSelectedTrack(track)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                selectedTrack === track
                  ? 'bg-[#1B365D] text-[#F6F1E7]'
                  : 'border border-[#D6CCB8] bg-[#F6F1E7] text-[#5C574F] hover:bg-[#EFE8D8]'
              }`}
            >
              {track}
            </button>
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-6 rounded-xl bg-slate-50 p-4">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-slate-700">{selectedTrack} Track Progress</span>
          <span className="text-blue-700">{pct}% Complete</span>
        </div>
        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#1B365D] to-[#4A6B53] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Timeline Steps */}
      <div className="mt-6 space-y-3">
        {steps.map((item) => {
          const isDone = Boolean(completed[`${selectedTrack}-${item.step}`]);
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => toggleStep(item.step)}
              className={`flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left transition-all cursor-pointer ${
                isDone
                  ? 'border-emerald-200 bg-emerald-50/50'
                  : 'border-slate-200 bg-white hover:border-blue-200'
              }`}
            >
              <div className="flex items-center gap-3">
                {isDone ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <Circle className="h-5 w-5 shrink-0 text-slate-300" />
                )}
                <span
                  className={`text-sm font-semibold ${
                    isDone ? 'text-emerald-900 line-through' : 'text-slate-900'
                  }`}
                >
                  {item.step}
                </span>
              </div>
              <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                {item.duration}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
