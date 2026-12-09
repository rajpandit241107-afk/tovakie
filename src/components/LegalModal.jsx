import { X, FileText } from 'lucide-react';
import platformData from '../data/platform.json';

export default function LegalModal({ type, onClose }) {
  if (!type) return null;
  const doc = platformData.legal[type];
  if (!doc) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#22201E]/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div className="washi-card-elevated relative max-h-[85vh] w-full max-w-2xl overflow-hidden rounded-xl">
        <div className="flex items-center justify-between border-b border-[#D6CCB8] bg-[#EFE8D8]/60 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6CCB8] bg-[#FBF8F1] text-[#1B365D]">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h2 id="legal-modal-title" className="font-heading text-lg font-bold text-[#22201E]">
                {doc.title}
              </h2>
              <p className="text-xs text-[#5C574F]">Last updated: {doc.updated}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#5C574F] hover:bg-[#EFE8D8] hover:text-[#22201E] cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto px-6 py-5 space-y-5">
          {doc.sections.map((sec) => (
            <div key={sec.heading} className="space-y-1.5">
              <h3 className="font-heading text-sm font-bold text-[#22201E]">{sec.heading}</h3>
              <p className="text-sm leading-relaxed text-[#5C574F]">{sec.body}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-end border-t border-[#D6CCB8] bg-[#EFE8D8]/50 px-6 py-3.5">
          <button
            onClick={onClose}
            className="rounded-lg bg-[#1B365D] px-5 py-2 text-sm font-semibold text-[#F6F1E7] hover:bg-[#C84B31] transition-colors cursor-pointer"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
