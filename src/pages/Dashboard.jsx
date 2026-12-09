import { Link, Navigate } from 'react-router-dom';
import {
  BadgeCheck,
  Briefcase,
  BookOpen,
  Award,
  ArrowRight,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import internshipsData from '../data/internships.json';
import coursesData from '../data/courses.json';

export default function Dashboard() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const appliedList = internshipsData.filter((i) =>
    user.appliedInternships.includes(i.id)
  );
  const enrolledList = coursesData.filter((c) =>
    user.enrolledCourses.includes(c.id)
  );

  return (
    <div className="py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="asanoha-bg-light flex flex-col justify-between gap-4 rounded-xl border border-[#1B365D] bg-[#1B365D] p-6 text-[#F6F1E7] shadow-md sm:flex-row sm:items-center sm:p-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold">
              <BadgeCheck className="h-3.5 w-3.5 text-[#D98A2B]" />
              Student ID: {user.id}
            </span>
            <h1 className="mt-3 font-heading text-2xl font-bold sm:text-3xl">
              Welcome back, {user.name}
            </h1>
            <p className="mt-1 text-sm text-[#D6CCB8]">
              {user.college} &bull; {user.email}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/internships"
              className="rounded-lg bg-[#C84B31] px-4 py-2.5 text-xs font-bold text-[#F6F1E7] shadow-sm hover:bg-[#b03e26]"
            >
              Browse Internships
            </Link>
            <Link
              to="/courses"
              className="rounded-lg border border-white/30 bg-white/10 px-4 py-2.5 text-xs font-semibold text-[#F6F1E7] hover:bg-white/20"
            >
              Explore Courses
            </Link>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          <div className="washi-card rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D6CCB8] bg-[#EFE8D8] text-[#1B365D]">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#5C574F]">Applied Internships</p>
                <p className="font-heading text-2xl font-bold text-[#22201E]">
                  {appliedList.length}
                </p>
              </div>
            </div>
          </div>

          <div className="washi-card rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D6CCB8] bg-[#EFE8D8] text-[#C84B31]">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#5C574F]">Enrolled Courses</p>
                <p className="font-heading text-2xl font-bold text-[#22201E]">
                  {enrolledList.length}
                </p>
              </div>
            </div>
          </div>

          <div className="washi-card rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D6CCB8] bg-[#EFE8D8] text-[#4A6B53]">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#5C574F]">Verified Skill Badges</p>
                <p className="font-heading text-2xl font-bold text-[#22201E]">
                  {user.verifiedBadges.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <section className="washi-card rounded-xl p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-xl font-bold text-[#22201E]">
                My Internship Applications
              </h2>
              <Link
                to="/internships"
                className="text-xs font-semibold text-[#1B365D] hover:text-[#C84B31] inline-flex items-center gap-1"
              >
                Find more <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {appliedList.length > 0 ? (
              <div className="mt-4 space-y-3">
                {appliedList.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-lg border border-[#D6CCB8] bg-[#EFE8D8]/45 p-4"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#22201E]">{item.role}</p>
                      <p className="text-xs text-[#5C574F]">
                        {item.company} &bull; {item.stipend}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-md border border-[#4A6B53]/40 bg-[#4A6B53]/15 px-3 py-1 text-xs font-semibold text-[#4A6B53]">
                      <Clock className="h-3 w-3" />
                      Under Review
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-[#5C574F]">
                You haven&apos;t applied to any internships yet. Explore verified listings to get started!
              </p>
            )}
          </section>

          <section className="washi-card rounded-xl p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-xl font-bold text-[#22201E]">
                My Learning Progress
              </h2>
              <Link
                to="/courses"
                className="text-xs font-semibold text-[#1B365D] hover:text-[#C84B31] inline-flex items-center gap-1"
              >
                Browse courses <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {enrolledList.length > 0 ? (
              <div className="mt-4 space-y-3">
                {enrolledList.map((course) => (
                  <div
                    key={course.id}
                    className="rounded-lg border border-[#D6CCB8] bg-[#EFE8D8]/45 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-[#22201E]">{course.title}</p>
                      <span className="text-xs font-semibold text-[#1B365D]">45%</span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#D6CCB8]">
                      <div className="h-full w-[45%] rounded-full bg-[#1B365D]" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-[#5C574F]">
                No active course enrollments yet. Start with a free course today!
              </p>
            )}
          </section>
        </div>

        {/* Verified Badges */}
        <section className="washi-card mt-8 rounded-xl p-6">
          <h2 className="font-heading text-xl font-bold text-[#22201E]">
            Verified Skill Credentials
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {user.verifiedBadges.map((badge) => (
              <div
                key={badge}
                className="inline-flex items-center gap-2 rounded-lg border border-[#4A6B53]/40 bg-[#4A6B53]/12 px-4 py-2 text-xs font-semibold text-[#4A6B53]"
              >
                <CheckCircle2 className="h-4 w-4" />
                {badge}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
