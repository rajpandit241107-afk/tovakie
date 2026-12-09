import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Wallet,
  Clock,
  Users,
  Calendar,
  CheckCircle2,
  Award,
  Briefcase,
  ListChecks,
} from 'lucide-react';
import internshipsData from '../data/internships.json';
import { useAuth } from '../context/AuthContext';
import ApplyInternshipModal from '../components/ApplyInternshipModal';

export default function InternshipDetails() {
  const { id } = useParams();
  const [modalOpen, setModalOpen] = useState(false);
  const { user, isAuthenticated } = useAuth();

  const internship = internshipsData.find((item) => item.id === id);

  if (!internship) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-heading text-2xl font-bold text-[#22201E]">
          Internship Not Found
        </h1>
        <p className="mt-2 text-sm text-[#5C574F]">
          The internship listing you are looking for may have closed or moved.
        </p>
        <Link
          to="/internships"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#1B365D] px-5 py-2.5 text-sm font-semibold text-[#F6F1E7]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Internships
        </Link>
      </div>
    );
  }

  const hasApplied = isAuthenticated && user?.appliedInternships?.includes(internship.id);

  return (
    <div className="py-10 lg:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/internships"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C574F] hover:text-[#1B365D]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all internships
        </Link>

        {/* Main Header Card */}
        <div className="washi-card-elevated mt-5 rounded-xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
            <div className="flex items-start gap-4">
              <div
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-xl ${internship.logoBg} font-heading text-xl font-bold text-[#F6F1E7] shadow-sm`}
              >
                {internship.initials}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="font-heading text-2xl font-bold text-[#22201E] sm:text-3xl">
                    {internship.role}
                  </h1>
                  {internship.verified && (
                    <span className="hanko-stamp rounded-[4px] px-2.5 py-0.5 text-[10px] font-bold">
                      Verified Employer
                    </span>
                  )}
                </div>
                <p className="mt-1 text-base font-semibold text-[#1B365D]">
                  {internship.company}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#5C574F]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" />
                    {internship.location} ({internship.mode})
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-4 w-4" />
                    {internship.applicants} applicants &bull; {internship.openings} openings
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    Apply by {internship.applyBy}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => !hasApplied && setModalOpen(true)}
              disabled={hasApplied}
              className={`shrink-0 rounded-lg px-6 py-3 text-sm font-semibold transition-all cursor-pointer ${
                hasApplied
                  ? 'border border-[#4A6B53]/40 bg-[#4A6B53]/15 text-[#4A6B53] cursor-default'
                  : 'bg-[#1B365D] text-[#F6F1E7] shadow-sm hover:bg-[#C84B31]'
              }`}
            >
              {hasApplied ? (
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" />
                  Application Submitted
                </span>
              ) : (
                'Apply Now'
              )}
            </button>
          </div>

          {/* Key Highlights Grid */}
          <div className="mt-8 grid grid-cols-2 gap-4 rounded-xl border border-[#D6CCB8] bg-[#EFE8D8]/60 p-5 sm:grid-cols-4">
            <div>
              <p className="text-xs font-medium text-[#5C574F]">Stipend</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-[#22201E]">
                <Wallet className="h-4 w-4 text-[#C84B31]" />
                {internship.stipend}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#5C574F]">Duration</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-[#22201E]">
                <Clock className="h-4 w-4 text-[#1B365D]" />
                {internship.duration}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#5C574F]">Work Mode</p>
              <p className="mt-1 text-sm font-bold text-[#22201E]">{internship.mode}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#5C574F]">Domain</p>
              <p className="mt-1 text-sm font-bold text-[#1B365D]">{internship.domain}</p>
            </div>
          </div>

          {/* Skills Required */}
          <div className="mt-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#5C574F]">
              Skills Required
            </h2>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {internship.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-[#D6CCB8] bg-[#EFE8D8]/50 px-3 py-1.5 text-xs font-semibold text-[#22201E]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Details Sections */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <section className="washi-card rounded-xl p-6">
              <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-[#22201E]">
                <Briefcase className="h-5 w-5 text-[#1B365D]" />
                Role Overview
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C574F]">
                {internship.overview}
              </p>
            </section>

            <section className="washi-card rounded-xl p-6">
              <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-[#22201E]">
                <ListChecks className="h-5 w-5 text-[#1B365D]" />
                Key Responsibilities
              </h2>
              <ul className="mt-4 space-y-2.5">
                {internship.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#5C574F]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B365D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="washi-card rounded-xl p-6">
              <h2 className="font-heading text-xl font-bold text-[#22201E]">
                Eligibility &amp; Requirements
              </h2>
              <ul className="mt-4 space-y-2.5">
                {internship.eligibility.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#5C574F]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C84B31]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="space-y-6">
            <section className="rounded-xl border border-[#4A6B53]/35 bg-[#4A6B53]/10 p-6">
              <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-[#22201E]">
                <Award className="h-5 w-5 text-[#4A6B53]" />
                Perks &amp; Certificate
              </h2>
              <ul className="mt-4 space-y-3">
                {internship.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5 text-sm text-[#22201E]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4A6B53]" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => !hasApplied && setModalOpen(true)}
                disabled={hasApplied}
                className={`mt-6 w-full rounded-lg px-5 py-3 text-sm font-semibold transition-all cursor-pointer ${
                  hasApplied
                    ? 'bg-[#4A6B53] text-[#F6F1E7] cursor-default'
                    : 'bg-[#1B365D] text-[#F6F1E7] hover:bg-[#C84B31]'
                }`}
              >
                {hasApplied ? 'Already Applied' : 'Apply for This Internship'}
              </button>
            </section>
          </div>
        </div>
      </div>

      <ApplyInternshipModal
        internship={internship}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
