import { useState, useMemo } from 'react';
import { Search, BookOpen, RotateCcw } from 'lucide-react';
import coursesData from '../data/courses.json';
import domainsData from '../data/domains.json';
import CourseCard from '../components/CourseCard';
import { useLanguage } from '../context/LanguageContext';

export default function Courses() {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [priceTab, setPriceTab] = useState('All');
  const [category, setCategory] = useState('All');

  const categories = ['All', ...domainsData.map((d) => d.id)];

  const filteredCourses = useMemo(() => {
    return coursesData.filter((c) => {
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.instructor.toLowerCase().includes(q) ||
        c.skillsCovered.some((s) => s.toLowerCase().includes(q));

      const matchesPrice =
        priceTab === 'All' ||
        (priceTab === 'Free' && c.isFree) ||
        (priceTab === 'Paid' && !c.isFree);

      const matchesCategory = category === 'All' || c.domain === category;

      return matchesSearch && matchesPrice && matchesCategory;
    });
  }, [search, priceTab, category]);

  return (
    <div className="min-h-screen py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#D6CCB8] bg-[#FBF8F1] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#1B365D]">
              <BookOpen className="h-3.5 w-3.5 text-[#C84B31]" />
              Course Catalog
            </span>
            <h1 className="mt-3 font-heading text-3xl font-bold text-[#1F1E1D] sm:text-4xl">
              {t.pages.coursesTitle}
            </h1>
            <p className="mt-1.5 text-sm text-[#5C5855]">
              {t.pages.coursesSub}
            </p>
          </div>

          {/* All / Free / Paid Tabs */}
          <div className="inline-flex rounded-lg border border-[#D6CCB8] bg-[#FBF8F1] p-1">
            {[
              { id: 'All', label: 'All Courses' },
              { id: 'Free', label: 'Free Courses' },
              { id: 'Paid', label: 'Paid Courses' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPriceTab(tab.id)}
                className={`rounded-md px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  priceTab === tab.id
                    ? 'bg-[#B8332A] text-white shadow-sm'
                    : 'text-[#5C5855] hover:text-[#1F1E1D]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Search & Category Pills */}
        <div className="washi-card mt-8 flex flex-col gap-4 rounded-xl p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-[#5C574F]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses, instructors, or skills..."
              className="w-full rounded-lg border border-[#D6CCB8] bg-[#F6F1E7]/60 py-2.5 pl-10 pr-4 text-sm text-[#22201E] focus:border-[#1B365D] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#B8332A] text-white'
                    : 'border border-[#D6CEC2] bg-[#F2EAE1]/70 text-[#5C5855] hover:border-[#B8332A]'
                }`}
              >
                {cat === 'All' ? 'All Categories' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Course Grid */}
        {filteredCourses.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="washi-card mt-10 rounded-xl border-dashed p-12 text-center">
            <h2 className="font-heading text-xl font-bold text-[#22201E]">
              No courses found
            </h2>
            <p className="mt-1 text-sm text-[#5C574F]">
              Try adjusting your search or category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setPriceTab('All');
                setCategory('All');
              }}
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#1B365D] px-5 py-2.5 text-xs font-semibold text-[#F6F1E7] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
