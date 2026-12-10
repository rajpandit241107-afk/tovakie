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
import { useLanguage } from '../context/LanguageContext';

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
  const { t } = useLanguage();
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
      {/* 1. Hero Section */}
      <section className="asanoha-bg relative overflow-hidden border-b border-[#D6CEC2] pt-14 pb-20 lg:pt-20 lg:pb-24">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-md border border-[#D6CEC2] bg-[#FFFDF9] px-4 py-1.5 text-xs font-semibold text-[#1F1E1D] shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#B8332A]" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="mt-6 font-heading text-4xl font-bold tracking-tight text-[#1F1E1D] sm:text-5xl lg:text-6xl">
              {t.hero.titleStart}{' '}
              <span className="italic text-[#B8332A] underline decoration-[#B8332A]/40 decoration-2 underline-offset-8">
                {t.hero.titleHighlight}
              </span>{' '}
              {t.hero.titleEnd}
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#5C5855] sm:text-lg">
              {t.hero.subtitle}
            </p>

            {/* Search Bar */}
            <form
              onSubmit={handleHeroSearch}
              className="washi-card-elevated mx-auto mt-8 flex max-w-2xl flex-col gap-2 rounded-xl p-2 sm:flex-row sm:items-center"
            >
              <div className="flex flex-1 items-center gap-2.5 px-3">
                <Search className="h-5 w-5 shrink-0 text-[#5C5855]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.hero.searchPlaceholder}
                  className="w-full bg-transparent py-2 text-sm text-[#1F1E1D] placeholder:text-[#5C5855]/70 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-lg bg-[#B8332A] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#96261E] cursor-pointer"
              >
                {t.hero.searchBtn}
              </button>
            </form>

            {/* Dual CTAs */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/internships"
                className="inline-flex items-center gap-2 rounded-lg bg-[#B8332A] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#96261E]"
              >
                {t.hero.ctaInternships}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/courses"
                className="washi-card inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold text-[#1F1E1D] transition-all hover:-translate-y-0.5 hover:border-[#B8332A]"
              >
                {t.hero.ctaCourses}
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#5C5855]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#4A6B53]" />
                {t.hero.trust1}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#4A6B53]" />
                {t.hero.trust2}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#4A6B53]" />
                {t.hero.trust3}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Platform Overview */}
      <section className="border-b border-[#D6CEC2] bg-[#F2EAE1]/75 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {platformData.overview.map((item, idx) => {
              const Icon = ICON_MAP[item.icon] || Briefcase;
              const translated = t.overviewItems[idx] || item;
              return (
                <div
                  key={item.title}
                  className="washi-card flex items-start gap-4 rounded-xl p-6 transition-colors hover:border-[#B8332A]/50"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#D6CEC2] bg-[#F2EAE1] text-[#B8332A]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="font-heading text-lg font-bold text-[#1F1E1D]">
                      {translated.title}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5C5855]">
                      {translated.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Learning Domains */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#B8332A]">
                {t.sections.exploreTrack}
              </span>
              <h2 className="mt-1 font-heading text-3xl font-bold text-[#1F1E1D]">
                {t.sections.learningDomains}
              </h2>
            </div>
            {selectedDomain !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedDomain('All')}
                className="rounded-lg border border-[#B8332A]/40 bg-[#B8332A]/10 px-4 py-2 text-xs font-semibold text-[#B8332A] hover:bg-[#B8332A]/20 cursor-pointer"
              >
                {t.sections.showing}: {selectedDomain} &times; {t.sections.clearFilter}
              </button>
            )}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {domainsData.map((domain) => {
              const Icon = ICON_MAP[domain.icon] || Code2;
              const isSelected = selectedDomain === domain.id;
              const tr = t.domainNames[domain.id];
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() =>
                    setSelectedDomain((prev) => (prev === domain.id ? 'All' : domain.id))
                  }
                  className={`washi-card flex items-start gap-4 rounded-xl p-5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#B8332A] bg-[#F2EAE1] ring-1 ring-[#B8332A]'
                      : 'hover:border-[#B8332A]/50'
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isSelected
                        ? 'border-[#B8332A] bg-[#B8332A] text-white'
                        : 'border-[#D6CEC2] bg-[#F2EAE1]/80 text-[#B8332A]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#1F1E1D]">
                      {tr ? tr.name : domain.fullName}
                    </h3>
                    <p className="mt-1 text-xs text-[#5C5855]">
                      {tr ? tr.desc : domain.description}
                    </p>
                    <span className="mt-2.5 inline-block text-xs font-semibold text-[#B8332A]">
                      {tr ? tr.count : domain.count}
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
                {t.sections.verifiedOpp}
              </span>
              <h2 className="mt-1 font-heading text-3xl font-bold text-[#1F1E1D]">
                {t.sections.featuredInternships}
              </h2>
              <p className="mt-1.5 text-sm text-[#5C5855]">
                {t.sections.featuredInternshipsSub}
              </p>
            </div>
            <Link
              to="/internships"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B8332A] hover:text-[#96261E]"
            >
              {t.sections.viewAllInternships}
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
              <p className="text-sm font-medium text-[#5C5855]">
                {t.sections.noInternships}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDomain('All');
                  setSearchQuery('');
                }}
                className="mt-3 rounded-lg bg-[#B8332A] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                {t.sections.resetFilters}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 5. Popular Courses */}
      <section className="border-y border-[#D6CEC2] bg-[#F2EAE1]/55 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#B8332A]">
                {t.sections.upskillCert}
              </span>
              <h2 className="mt-1 font-heading text-3xl font-bold text-[#1F1E1D]">
                {t.sections.popularCourses}
              </h2>
              <p className="mt-1.5 text-sm text-[#5C5855]">
                {t.sections.popularCoursesSub}
              </p>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B8332A] hover:text-[#96261E]"
            >
              {t.sections.browseAllCourses}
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
              <p className="text-sm font-medium text-[#5C5855]">
                {t.sections.noCourses}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 6. Why Choose Us + Official Certificate Spotlight */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#B8332A]">
              {t.sections.theCraft}
            </span>
            <h2 className="mt-1 font-heading text-3xl font-bold text-[#1F1E1D]">
              {t.sections.whyChooseUs}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {platformData.whyChooseUs.map((feature, idx) => {
              const Icon = ICON_MAP[feature.icon] || ShieldCheck;
              const tr = t.whyItems[idx] || feature;
              return (
                <div
                  key={feature.title}
                  className="washi-card rounded-xl p-6 transition-all hover:border-[#B8332A]/50"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#B8332A] text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#1F1E1D]">
                    {tr.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5855]">
                    {tr.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Official Certificate Credibility Showcase */}
          <div className="washi-card-elevated mt-10 grid items-center gap-8 rounded-xl p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-lg border border-[#D6CEC2] bg-[#F2EAE1] p-2 shadow-sm">
                <img
                  src="/sample-certificate.jpg"
                  alt="Official Indo-Japan Technology Collaboration Program Certificate"
                  className="w-full rounded object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <span className="hanko-stamp inline-block rounded-[4px] px-2.5 py-0.5 text-[10px] font-bold">
                {t.sections.officialCred}
              </span>
              <h3 className="mt-3 font-heading text-2xl font-bold text-[#1F1E1D]">
                {t.sections.collabCertTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C5855]">
                {t.sections.collabCertDesc}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/certificates"
                  className="rounded-lg bg-[#B8332A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#96261E] transition-colors"
                >
                  {t.sections.exploreCerts}
                </Link>
                <Link
                  to="/verify"
                  className="rounded-lg border border-[#D6CEC2] bg-[#FFFDF9] px-5 py-2.5 text-xs font-semibold text-[#1F1E1D] hover:border-[#B8332A]"
                >
                  {t.sections.verifySample}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Platform Statistics */}
      <section className="asanoha-bg-light border-y border-[#D6CEC2] bg-[#1F1E1D] py-16 text-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
            {platformData.stats.map((stat) => {
              const tr = t.statsLabels[stat.id] || stat;
              return (
                <div
                  key={stat.id}
                  className="rounded-xl border border-[#D6CEC2]/20 bg-[#2B2927]/80 p-6 backdrop-blur-sm"
                >
                  <div className="font-heading text-3xl font-bold text-[#B8332A] sm:text-4xl">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-2 text-sm font-semibold text-[#FAF7F2]">{tr.label}</p>
                  <p className="mt-1 text-xs text-[#D6CEC2]">{tr.sublabel}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Testimonials */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#4A6B53]">
              {t.sections.studentStories}
            </span>
            <h2 className="mt-1 font-heading text-3xl font-bold text-[#1F1E1D]">
              {t.sections.testimonialsTitle}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {platformData.testimonials.map((item) => (
              <article
                key={item.id}
                className="washi-card flex flex-col justify-between rounded-xl p-6"
              >
                <div>
                  <Quote className="h-6 w-6 text-[#B8332A]/45" />
                  <p className="mt-3 text-sm leading-relaxed text-[#5C5855]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-[#D6CEC2]/70 pt-4">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${item.avatarBg} text-xs font-bold text-white`}
                  >
                    {item.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1F1E1D]">{item.name}</p>
                    <p className="text-xs font-medium text-[#B8332A]">{item.role}</p>
                    <p className="text-[11px] text-[#5C5855]">{item.college}</p>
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
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#B8332A]">
              {t.sections.gotQuestions}
            </span>
            <h2 className="mt-1 font-heading text-3xl font-bold text-[#1F1E1D]">
              {t.sections.faqTitle}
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
                    <span className="font-heading text-base font-bold text-[#1F1E1D]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#5C5855] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#B8332A]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#D6CEC2]/70 bg-[#F2EAE1]/45 px-6 py-4 text-sm leading-relaxed text-[#5C5855]">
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
          <div className="asanoha-bg-light relative overflow-hidden rounded-2xl border border-[#D6CEC2] bg-[#1F1E1D] px-6 py-12 text-center text-[#FAF7F2] shadow-lg sm:px-12 lg:py-16">
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="font-heading text-3xl font-bold sm:text-4xl">
                {t.sections.ctaTitle}
              </h2>
              <p className="mt-3 text-sm text-[#D6CEC2] sm:text-base">
                {t.sections.ctaSub}
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/register')}
                  className="rounded-lg bg-[#B8332A] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#96261E] cursor-pointer"
                >
                  {t.sections.ctaBtn1}
                </button>
                <Link
                  to="/contact"
                  className="rounded-lg border border-[#FAF7F2]/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-[#FAF7F2] backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  {t.sections.ctaBtn2}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
