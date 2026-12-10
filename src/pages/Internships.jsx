import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, RotateCcw, Briefcase } from 'lucide-react';
import internshipsData from '../data/internships.json';
import domainsData from '../data/domains.json';
import InternshipCard from '../components/InternshipCard';
import { useLanguage } from '../context/LanguageContext';

export default function Internships() {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('All');
  const [durationFilter, setDurationFilter] = useState('All');
  const [stipendFilter, setStipendFilter] = useState('All');
  const [modeFilter, setModeFilter] = useState('All');

  const domainTabs = ['All', ...domainsData.map((d) => d.id)];

  const filteredInternships = useMemo(() => {
    return internshipsData.filter((item) => {
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.role.toLowerCase().includes(q) ||
        item.company.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.skills.some((s) => s.toLowerCase().includes(q));

      const matchesDomain = selectedDomain === 'All' || item.domain === selectedDomain;

      const matchesDuration =
        durationFilter === 'All' ||
        (durationFilter === '1-3' && item.durationMonths <= 3) ||
        (durationFilter === '4-6' && item.durationMonths >= 4);

      const matchesStipend =
        stipendFilter === 'All' ||
        (stipendFilter === 'Paid' && item.isPaid) ||
        (stipendFilter === 'Unpaid' && !item.isPaid);

      const matchesMode = modeFilter === 'All' || item.mode === modeFilter;

      return (
        matchesSearch &&
        matchesDomain &&
        matchesDuration &&
        matchesStipend &&
        matchesMode
      );
    });
  }, [search, selectedDomain, durationFilter, stipendFilter, modeFilter]);

  const resetAll = () => {
    setSearch('');
    setSelectedDomain('All');
    setDurationFilter('All');
    setStipendFilter('All');
    setModeFilter('All');
  };

  const hasActiveFilters =
    search ||
    selectedDomain !== 'All' ||
    durationFilter !== 'All' ||
    stipendFilter !== 'All' ||
    modeFilter !== 'All';

  return (
    <div className="min-h-screen py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#D6CCB8] bg-[#FBF8F1] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#1B365D]">
              <Briefcase className="h-3.5 w-3.5 text-[#C84B31]" />
              Verified Opportunities
            </span>
            <h1 className="mt-3 font-heading text-3xl font-bold text-[#1F1E1D] sm:text-4xl">
              {t.pages.internshipsTitle}
            </h1>
            <p className="mt-1.5 text-sm text-[#5C5855]">
              {t.pages.internshipsSub}
            </p>
          </div>
          <p className="text-sm font-semibold text-[#5C574F]">
            Showing <span className="text-[#C84B31]">{filteredInternships.length}</span> of{' '}
            {internshipsData.length} internships
          </p>
        </div>

        {/* Quick Domain Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {domainTabs.map((tab) => {
            const active = selectedDomain === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedDomain(tab)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#B8332A] text-white shadow-sm'
                    : 'border border-[#D6CEC2] bg-[#FFFDF9] text-[#5C5855] hover:border-[#B8332A] hover:text-[#B8332A]'
                }`}
              >
                {tab === 'All' ? 'All Domains' : tab}
              </button>
            );
          })}
        </div>

        {/* Search & Filter Controls */}
        <div className="washi-card mt-5 rounded-xl p-4">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-[#5C574F]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by role, company, or skill..."
                className="w-full rounded-lg border border-[#D6CCB8] bg-[#F6F1E7]/60 py-2.5 pl-10 pr-4 text-sm text-[#22201E] focus:border-[#1B365D] focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Filter by duration"
                value={durationFilter}
                onChange={(e) => setDurationFilter(e.target.value)}
                className="w-full rounded-lg border border-[#D6CCB8] bg-[#F6F1E7]/60 px-3 py-2.5 text-sm text-[#22201E] focus:border-[#1B365D] focus:outline-none"
              >
                <option value="All">All Durations</option>
                <option value="1-3">1–3 Months</option>
                <option value="4-6">4–6 Months</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Filter by stipend"
                value={stipendFilter}
                onChange={(e) => setStipendFilter(e.target.value)}
                className="w-full rounded-lg border border-[#D6CCB8] bg-[#F6F1E7]/60 px-3 py-2.5 text-sm text-[#22201E] focus:border-[#1B365D] focus:outline-none"
              >
                <option value="All">All Stipends</option>
                <option value="Paid">Paid Only</option>
                <option value="Unpaid">Unpaid / Fellowship</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Filter by work mode"
                value={modeFilter}
                onChange={(e) => setModeFilter(e.target.value)}
                className="w-full rounded-lg border border-[#D6CCB8] bg-[#F6F1E7]/60 px-3 py-2.5 text-sm text-[#22201E] focus:border-[#1B365D] focus:outline-none"
              >
                <option value="All">All Modes</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </select>
            </div>

            <div className="md:col-span-1 flex items-center justify-end">
              <button
                type="button"
                onClick={resetAll}
                disabled={!hasActiveFilters}
                title="Reset all filters"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#D6CCB8] bg-[#FBF8F1] px-3 py-2.5 text-xs font-semibold text-[#5C574F] hover:bg-[#EFE8D8] disabled:opacity-40 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="md:hidden">Reset Filters</span>
              </button>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        {filteredInternships.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredInternships.map((internship) => (
              <InternshipCard key={internship.id} internship={internship} />
            ))}
          </div>
        ) : (
          <div className="washi-card mt-10 rounded-xl border-dashed p-12 text-center">
            <SlidersHorizontal className="mx-auto h-8 w-8 text-[#5C574F]" />
            <h2 className="mt-3 font-heading text-xl font-bold text-[#22201E]">
              No internships match your filters
            </h2>
            <p className="mt-1 text-sm text-[#5C574F]">
              Try clearing a filter or searching for a broader skill.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="mt-4 rounded-lg bg-[#1B365D] px-5 py-2.5 text-xs font-semibold text-[#F6F1E7] hover:bg-[#C84B31] cursor-pointer"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
