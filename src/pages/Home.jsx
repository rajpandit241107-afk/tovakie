import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  Briefcase,
  GraduationCap,
  Award,
  Code2,
  BrainCircuit,
  BarChart3,
  Palette,
  Cloud,
  ShieldCheck,
  Zap,
  Compass,
  BadgeCheck,
  ChevronDown,
  Quote,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import internshipsData from '../data/internships.json';
import coursesData from '../data/courses.json';
import domainsData from '../data/domains.json';
import platformData from '../data/platform.json';
import InternshipCard from '../components/InternshipCard';
import CourseCard from '../components/CourseCard';
import AnimatedCounter from '../components/AnimatedCounter';

const ICON_MAP = {
  Briefcase,
  GraduationCap,
  Award,
  Code2,
  BrainCircuit,
  BarChart3,
  Palette,
  Cloud,
  ShieldCheck,
  Zap,
  Compass,
  BadgeCheck,
};

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('All');
  const [openFaq, setOpenFaq] = useState(0);
  const navigate = useNavigate();

  const filteredInternships = useMemo(() => {
    return internshipsData.slice(0, 6).filter((item) => {
      const matchesDomain = selectedDomain === 'All' || item.domain === selectedDomain;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.role.toLowerCase().includes(q) ||
        item.company.toLowerCase().includes(q) ||
        item.skills.some((s) => s.toLowerCase().includes(q));
      return matchesDomain && matchesSearch;
    });
  }, [selectedDomain, searchQuery]);

  const filteredCourses = useMemo(() => {
    return coursesData.filter((item) => {
      const matchesDomain = selectedDomain === 'All' || item.domain === selectedDomain;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.domain.toLowerCase().includes(q);
      return matchesDomain && matchesSearch;
    });
  }, [selectedDomain, searchQuery]);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const target = document.getElementById('featured-internships');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* 1. Hero Section with Asanoha Lattice Watermark */}
      <section className="asanoha-bg relative overflow-hidden border-b border-[#D6CCB8] pt-14 pb-20 lg:pt-20 lg:pb-24">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-md border border-[#D6CCB8] bg-[#FBF8F1] px-4 py-1.5 text-xs font-semibold text-[#1B365D] shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#C84B31]" />
              <span>Trusted by 50,000+ Students &amp; 350+ Hiring Partners</span>
            </div>

            <h1 className="mt-6 font-heading text-4xl font-bold tracking-tight text-[#22201E] sm:text-5xl lg:text-6xl">
              Craft Your Career with{' '}
              <span className="italic text-[#1B365D] underline decoration-[#C84B31]/60 decoration-2 underline-offset-8">
                Verified Internships
              </span>{' '}
              &amp; Timeless Skills
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#5C574F] sm:text-lg">
              Master in-demand engineering &amp; design disciplines, earn Hanko-verified
              certificates, and step into paid remote and hybrid internships with clarity.
            </p>

            {/* Search Bar */}
            <form
              onSubmit={handleHeroSearch}
              className="washi-card-elevated mx-auto mt-8 flex max-w-2xl flex-col gap-2 rounded-xl p-2 sm:flex-row sm:items-center"
            >
              <div className="flex flex-1 items-center gap-2.5 px-3">
                <Search className="h-5 w-5 shrink-0 text-[#5C574F]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search internships, courses, or skills (e.g., React, AI, Figma)..."
                  className="w-full bg-transparent py-2 text-sm text-[#22201E] placeholder:text-[#5C574F]/70 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-lg bg-[#1B365D] px-6 py-3 text-sm font-semibold text-[#F6F1E7] shadow-sm transition-colors hover:bg-[#C84B31] cursor-pointer"
              >
                Search
              </button>
            </form>

            {/* Dual CTAs */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/internships"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1B365D] px-6 py-3.5 text-sm font-semibold text-[#F6F1E7] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#C84B31]"
              >
                Explore Internships
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/courses"
                className="washi-card inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold text-[#22201E] transition-all hover:-translate-y-0.5 hover:border-[#1B365D]"
              >
                Browse Courses
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#5C574F]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#4A6B53]" />
                100% Verified Stipends
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#4A6B53]" />
                Affordable &amp; Free Cohorts
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#4A6B53]" />
                QR-Verified Credentials
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Platform Overview */}
      <section className="border-b border-[#D6CCB8] bg-[#EFE8D8]/55 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {platformData.overview.map((item) => {
              const Icon = ICON_MAP[item.icon] || Briefcase;
              return (
                <div
                  key={item.title}
                  className="washi-card flex items-start gap-4 rounded-xl p-6 transition-colors hover:border-[#1B365D]/40"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#D6CCB8] bg-[#EFE8D8] text-[#1B365D]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="font-heading text-lg font-bold text-[#22201E]">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5C574F]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Learning Domains (Interactive Filter) */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#C84B31]">
                Explore by Discipline
              </span>
              <h2 className="mt-1 font-heading text-3xl font-bold text-[#22201E]">
                Popular Learning Domains
              </h2>
            </div>
            {selectedDomain !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedDomain('All')}
                className="rounded-lg border border-[#C84B31]/40 bg-[#C84B31]/10 px-4 py-2 text-xs font-semibold text-[#C84B31] hover:bg-[#C84B31]/20 cursor-pointer"
              >
                Showing: {selectedDomain} &times; Clear Filter
              </button>
            )}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {domainsData.map((domain) => {
              const Icon = ICON_MAP[domain.icon] || Code2;
              const isSelected = selectedDomain === domain.id;
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() =>
                    setSelectedDomain((prev) => (prev === domain.id ? 'All' : domain.id))
                  }
                  className={`washi-card flex items-start gap-4 rounded-xl p-5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#1B365D] bg-[#EFE8D8]/80 ring-1 ring-[#1B365D]'
                      : 'hover:border-[#1B365D]/50'
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isSelected
                        ? 'border-[#1B365D] bg-[#1B365D] text-[#F6F1E7]'
                        : 'border-[#D6CCB8] bg-[#EFE8D8]/70 text-[#1B365D]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#22201E]">
                      {domain.fullName}
                    </h3>
                    <p className="mt-1 text-xs text-[#5C574F]">{domain.description}</p>
                    <span className="mt-2.5 inline-block text-xs font-semibold text-[#C84B31]">
                      {domain.count}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="ink-divider mx-auto max-w-7xl" />

      {/* 4. Featured Internships */}
      <section id="featured-internships" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#4A6B53]">
                100% Verified Opportunities
              </span>
              <h2 className="mt-1 font-heading text-3xl font-bold text-[#22201E]">
                Featured Internships
              </h2>
              <p className="mt-1.5 text-sm text-[#5C574F]">
                Handpicked paid roles from fast-growing startups and engineering studios.
              </p>
            </div>
            <Link
              to="/internships"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B365D] hover:text-[#C84B31]"
            >
              View all internships
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {filteredInternships.length > 0 ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredInternships.map((internship) => (
                <InternshipCard key={internship.id} internship={internship} />
              ))}
            </div>
          ) : (
            <div className="washi-card mt-8 rounded-xl border-dashed p-10 text-center">
              <p className="text-sm font-medium text-[#5C574F]">
                No internships match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDomain('All');
                  setSearchQuery('');
                }}
                className="mt-3 rounded-lg bg-[#1B365D] px-4 py-2 text-xs font-semibold text-[#F6F1E7] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 5. Popular Courses */}
      <section className="border-y border-[#D6CCB8] bg-[#EFE8D8]/45 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#C84B31]">
                Upskill &amp; Get Certified
              </span>
              <h2 className="mt-1 font-heading text-3xl font-bold text-[#22201E]">
                Popular Courses
              </h2>
              <p className="mt-1.5 text-sm text-[#5C574F]">
                Practical, project-first cohorts with verified completion credentials.
              </p>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B365D] hover:text-[#C84B31]"
            >
              Browse all courses
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {filteredCourses.length > 0 ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="washi-card mt-8 rounded-xl border-dashed p-10 text-center">
              <p className="text-sm font-medium text-[#5C574F]">
                No courses match your current filter.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 6. Why Choose Us */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#C84B31]">
              The Tovakie Craft
            </span>
            <h2 className="mt-1 font-heading text-3xl font-bold text-[#22201E]">
              Why Students &amp; Recruiters Trust Us
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {platformData.whyChooseUs.map((feature) => {
              const Icon = ICON_MAP[feature.icon] || ShieldCheck;
              return (
                <div
                  key={feature.title}
                  className="washi-card rounded-xl p-6 transition-all hover:border-[#1B365D]/50"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#1B365D] text-[#F6F1E7]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#22201E]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C574F]">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Official Certificate Credibility Showcase */}
          <div className="washi-card-elevated mt-10 grid items-center gap-8 rounded-xl p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-lg border border-[#D6CCB8] bg-[#EFE8D8] p-2 shadow-sm">
                <img
                  src="/sample-certificate.jpg"
                  alt="Official Indo-Japan Technology Collaboration Program Certificate"
                  className="w-full rounded object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <span className="hanko-stamp inline-block rounded-[4px] px-2.5 py-0.5 text-[10px] font-bold">
                Official Credential
              </span>
              <h3 className="mt-3 font-heading text-2xl font-bold text-[#22201E]">
                Indo-Japan Technology Collaboration Certificate
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C574F]">
                Every graduate receives an official, tamper-proof Certificate of Completion
                signed by Tovakie Technologies and verifiable instantaneously by recruiters
                via our Document Verification Portal.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/certificates"
                  className="rounded-lg bg-[#1B365D] px-5 py-2.5 text-xs font-semibold text-[#F6F1E7] hover:bg-[#C84B31] transition-colors"
                >
                  Explore Certificates
                </Link>
                <Link
                  to="/verify"
                  className="rounded-lg border border-[#D6CCB8] bg-[#FBF8F1] px-5 py-2.5 text-xs font-semibold text-[#22201E] hover:border-[#1B365D]"
                >
                  Verify Sample ID
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Platform Statistics (Aizome Indigo Banner) */}
      <section className="asanoha-bg-light border-y border-[#D6CCB8] bg-[#1B365D] py-16 text-[#F6F1E7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
            {platformData.stats.map((stat) => (
              <div
                key={stat.id}
                className="rounded-xl border border-[#F6F1E7]/20 bg-[#142947]/70 p-6 backdrop-blur-sm"
              >
                <div className="font-heading text-3xl font-bold text-[#D98A2B] sm:text-4xl">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-2 text-sm font-semibold text-[#F6F1E7]">{stat.label}</p>
                <p className="mt-1 text-xs text-[#D6CCB8]">{stat.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Testimonials */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#4A6B53]">
              Student Stories
            </span>
            <h2 className="mt-1 font-heading text-3xl font-bold text-[#22201E]">
              From Learners to Tech Artisans
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {platformData.testimonials.map((item) => (
              <article
                key={item.id}
                className="washi-card flex flex-col justify-between rounded-xl p-6"
              >
                <div>
                  <Quote className="h-6 w-6 text-[#C84B31]/45" />
                  <p className="mt-3 text-sm leading-relaxed text-[#5C574F]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-[#D6CCB8]/70 pt-4">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${item.avatarBg} text-xs font-bold text-[#F6F1E7]`}
                  >
                    {item.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#22201E]">{item.name}</p>
                    <p className="text-xs font-medium text-[#1B365D]">{item.role}</p>
                    <p className="text-[11px] text-[#5C574F]">{item.college}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="ink-divider mx-auto max-w-7xl" />

      {/* 9. FAQs */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#C84B31]">
              Got Questions?
            </span>
            <h2 className="mt-1 font-heading text-3xl font-bold text-[#22201E]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {platformData.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="washi-card overflow-hidden rounded-xl transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="font-heading text-base font-bold text-[#22201E]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#5C574F] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#C84B31]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#D6CCB8]/70 bg-[#EFE8D8]/35 px-6 py-4 text-sm leading-relaxed text-[#5C574F]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Call to Action Banner */}
      <section className="pb-16 pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="asanoha-bg-light relative overflow-hidden rounded-2xl border border-[#1B365D] bg-[#1B365D] px-6 py-12 text-center text-[#F6F1E7] shadow-lg sm:px-12 lg:py-16">
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="font-heading text-3xl font-bold sm:text-4xl">
                Ready to Craft Your Tech Career?
              </h2>
              <p className="mt-3 text-sm text-[#D6CCB8] sm:text-base">
                Create your free student profile in 60 seconds, earn Hanko-verified skill
                badges, and apply to 1,200+ paid internships.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/register')}
                  className="rounded-lg bg-[#C84B31] px-6 py-3.5 text-sm font-bold text-[#F6F1E7] shadow-md transition-transform hover:-translate-y-0.5 hover:bg-[#b03e26] cursor-pointer"
                >
                  Create Free Student Account
                </button>
                <Link
                  to="/contact"
                  className="rounded-lg border border-[#F6F1E7]/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-[#F6F1E7] backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  Talk to Career Advisor
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
