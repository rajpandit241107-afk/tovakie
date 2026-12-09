import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Wallet, CheckCircle2, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ApplyInternshipModal from './ApplyInternshipModal';

export default function InternshipCard({ internship }) {
  const [modalOpen, setModalOpen] = useState(false);
  const { user, isAuthenticated } = useAuth();

  const hasApplied = isAuthenticated && user?.appliedInternships?.includes(internship.id);

  return (
    <>
      <article className="washi-card group flex flex-col justify-between rounded-xl p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#1B365D]/50 hover:shadow-lg">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${internship.logoBg} font-heading text-sm font-bold text-[#F6F1E7] shadow-sm`}
              >
                {internship.initials}
              </div>
              <div>
                <Link
                  to={`/internships/${internship.id}`}
                  className="font-heading text-lg font-bold text-[#22201E] group-hover:text-[#1B365D] transition-colors leading-snug"
                >
                  {internship.role}
                </Link>
                <p className="text-sm font-medium text-[#5C574F]">{internship.company}</p>
              </div>
            </div>

            {internship.verified && (
              <span
                title="Verified by Tovakie Hanko Seal"
                className="hanko-stamp inline-flex shrink-0 items-center rounded-[4px] px-2 py-0.5 text-[10px] font-bold"
              >
                Verified
              </span>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#5C574F] line-clamp-2">
            {internship.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {internship.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-[#D6CCB8] bg-[#EFE8D8]/60 px-2.5 py-0.5 text-xs font-medium text-[#22201E]"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-y-2.5 gap-x-3 border-t border-[#D6CCB8]/70 pt-4 text-xs text-[#5C574F]">
            <div className="flex items-center gap-1.5">
              <Wallet className="h-4 w-4 text-[#C84B31] shrink-0" />
              <span className="font-semibold text-[#22201E]">{internship.stipend}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-[#1B365D] shrink-0" />
              <span>{internship.duration}</span>
            </div>
            <div className="flex items-center gap-1.5 col-span-2">
              <MapPin className="h-4 w-4 text-[#5C574F] shrink-0" />
              <span>{internship.location}</span>
              <span
                className={`ml-auto rounded-md px-2.5 py-0.5 text-[11px] font-semibold border ${
                  internship.mode === 'Remote'
                    ? 'border-[#1B365D]/20 bg-[#1B365D]/10 text-[#1B365D]'
                    : internship.mode === 'Hybrid'
                    ? 'border-[#4A6B53]/25 bg-[#4A6B53]/10 text-[#4A6B53]'
                    : 'border-[#D98A2B]/30 bg-[#D98A2B]/15 text-[#8F5B28]'
                }`}
              >
                {internship.mode}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 pt-2">
          <Link
            to={`/internships/${internship.id}`}
            className="text-xs font-semibold text-[#5C574F] hover:text-[#1B365D] transition-colors"
          >
            View Details &rarr;
          </Link>
          <button
            type="button"
            onClick={() => !hasApplied && setModalOpen(true)}
            disabled={hasApplied}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
              hasApplied
                ? 'border border-[#4A6B53]/40 bg-[#4A6B53]/15 text-[#4A6B53] cursor-default'
                : 'bg-[#1B365D] text-[#F6F1E7] hover:bg-[#C84B31] shadow-sm'
            }`}
          >
            {hasApplied ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                Applied
              </>
            ) : (
              <>
                Apply Now
                <ArrowRight className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>
      </article>

      <ApplyInternshipModal
        internship={internship}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
