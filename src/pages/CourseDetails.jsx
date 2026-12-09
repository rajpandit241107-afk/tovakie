import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Star,
  Clock,
  Users,
  Award,
  CheckCircle2,
  ChevronDown,
  PlayCircle,
  Lock,
  Sparkles,
  X,
  Maximize2,
} from 'lucide-react';
import coursesData from '../data/courses.json';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function CourseDetails() {
  const { id } = useParams();
  const [openModule, setOpenModule] = useState(0);
  const [certPreviewOpen, setCertPreviewOpen] = useState(false);
  const { user, isAuthenticated, enrollInCourse } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const course = coursesData.find((c) => c.id === id);

  if (!course) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-heading text-2xl font-bold text-[#22201E]">Course Not Found</h1>
        <Link
          to="/courses"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#1B365D] px-5 py-2.5 text-sm font-semibold text-[#F6F1E7]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Courses
        </Link>
      </div>
    );
  }

  const isEnrolled = isAuthenticated && user?.enrolledCourses?.includes(course.id);

  const handleEnrollOrStart = () => {
    if (isEnrolled) {
      showToast(`Resuming "${course.title}" — Module 1 loaded!`, 'info');
      return;
    }
    if (!isAuthenticated) {
      showToast('Please login to enroll in this course.', 'info');
      navigate('/login');
      return;
    }
    enrollInCourse(course.id);
    showToast(`Enrolled in "${course.title}"!`, 'success');
  };

  return (
    <div className="pb-16">
      {/* Hero Banner */}
      <section className={`asanoha-bg-light bg-gradient-to-br ${course.badgeColor} py-12 text-[#F6F1E7] lg:py-16`}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/courses"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EFE8D8] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Course Catalog
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-3 lg:items-center">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-md border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                  {course.domain}
                </span>
                <span
                  className={`rounded-md px-3 py-1 text-xs font-bold ${
                    course.isFree ? 'bg-[#4A6B53] text-[#F6F1E7]' : 'bg-[#F6F1E7] text-[#22201E]'
                  }`}
                >
                  {course.isFree ? 'FREE COURSE' : 'CERTIFIED COHORT'}
                </span>
              </div>

              <h1 className="mt-4 font-heading text-3xl font-bold sm:text-4xl">
                {course.title}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#EFE8D8] sm:text-base">
                {course.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#EFE8D8]">
                <span className="inline-flex items-center gap-1 font-semibold text-[#D98A2B]">
                  <Star className="h-4 w-4 fill-[#D98A2B]" />
                  {course.rating} ({course.reviewsCount} reviews)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4" />
                  {course.enrolled} learners
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {course.duration} &bull; {course.level}
                </span>
              </div>
            </div>

            {/* Washi Enrollment Card */}
            <div className="washi-card-elevated rounded-xl p-6 text-[#22201E]">
              <div className="flex items-baseline gap-2.5">
                <span className="font-heading text-3xl font-bold">{course.price}</span>
                {course.originalPrice && (
                  <span className="text-sm text-[#5C574F] line-through">
                    {course.originalPrice}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-[#4A6B53] font-semibold">
                Includes Verified Completion Certificate
              </p>

              <button
                type="button"
                onClick={handleEnrollOrStart}
                className={`mt-5 flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3.5 text-sm font-bold transition-all cursor-pointer ${
                  isEnrolled
                    ? 'bg-[#4A6B53] text-[#F6F1E7] hover:bg-[#3c5944]'
                    : 'bg-[#1B365D] text-[#F6F1E7] hover:bg-[#C84B31]'
                }`}
              >
                {isEnrolled ? (
                  <>
                    <PlayCircle className="h-4 w-4" />
                    Start Learning
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    {course.isFree ? 'Enroll for Free' : 'Enroll Now'}
                  </>
                )}
              </button>

              <ul className="mt-5 space-y-2 border-t border-[#D6CCB8] pt-4 text-xs text-[#5C574F]">
                {course.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#4A6B53] shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Curriculum Accordion */}
          <div className="lg:col-span-2 space-y-6">
            <section className="washi-card rounded-xl p-6">
              <h2 className="font-heading text-2xl font-bold text-[#22201E]">
                Course Curriculum
              </h2>
              <p className="mt-1 text-xs text-[#5C574F]">
                {course.curriculum.length} Modules &bull; Self-paced + Guided Labs
              </p>

              <div className="mt-5 space-y-3">
                {course.curriculum.map((mod, idx) => {
                  const isOpen = openModule === idx;
                  return (
                    <div
                      key={mod.moduleTitle}
                      className="overflow-hidden rounded-xl border border-[#D6CCB8] bg-[#EFE8D8]/40"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenModule(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        <div>
                          <p className="font-heading text-base font-bold text-[#22201E]">
                            {mod.moduleTitle}
                          </p>
                          <p className="mt-0.5 text-xs text-[#5C574F]">
                            {mod.lessons.length} lessons &bull; {mod.duration}
                          </p>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#5C574F] transition-transform ${
                            isOpen ? 'rotate-180 text-[#C84B31]' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="border-t border-[#D6CCB8] bg-[#FBF8F1] divide-y divide-[#D6CCB8]/60">
                          {mod.lessons.map((lesson) => {
                            const canPlay = lesson.isPreview || isEnrolled;
                            return (
                              <div
                                key={lesson.title}
                                className="flex items-center justify-between gap-3 px-5 py-3.5 text-sm"
                              >
                                <div className="flex items-center gap-3">
                                  {canPlay ? (
                                    <PlayCircle className="h-4 w-4 shrink-0 text-[#1B365D]" />
                                  ) : (
                                    <Lock className="h-4 w-4 shrink-0 text-[#5C574F]" />
                                  )}
                                  <span className="text-[#22201E]">{lesson.title}</span>
                                </div>
                                <div className="flex items-center gap-2.5 shrink-0">
                                  {lesson.isPreview && !isEnrolled && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        showToast(`Playing free preview: ${lesson.title}`, 'info')
                                      }
                                      className="rounded-md border border-[#1B365D]/30 bg-[#1B365D]/10 px-2 py-0.5 text-[11px] font-semibold text-[#1B365D] hover:bg-[#1B365D]/20 cursor-pointer"
                                    >
                                      Preview
                                    </button>
                                  )}
                                  <span className="text-xs text-[#5C574F]">{lesson.duration}</span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <section className="washi-card rounded-xl p-6">
              <h2 className="font-heading text-lg font-bold text-[#22201E]">
                Skills You&apos;ll Gain
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {course.skillsCovered.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-[#D6CCB8] bg-[#EFE8D8]/60 px-3 py-1.5 text-xs font-semibold text-[#1B365D]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            <section className="washi-card rounded-xl p-6">
              <h2 className="font-heading text-lg font-bold text-[#22201E]">
                About the Instructor
              </h2>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#1B365D] font-heading text-sm font-bold text-[#F6F1E7]">
                  {course.instructor
                    .split(' ')
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join('')}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#22201E]">
                    {course.instructor.split('·')[0].trim()}
                  </p>
                  <p className="text-xs font-medium text-[#C84B31]">
                    {course.instructor.split('·')[1]?.trim() || 'Lead Instructor'}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#5C574F]">
                {course.instructorBio}
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#4A6B53]">
                <Award className="h-4 w-4 text-[#4A6B53]" />
                Verified Industry Mentor
              </div>
            </section>

            {/* Sample Official Certificate Preview Card */}
            <section className="washi-card rounded-xl p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-lg font-bold text-[#22201E]">
                  Sample Official Certificate
                </h2>
                <button
                  type="button"
                  onClick={() => setCertPreviewOpen(true)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B365D] hover:text-[#C84B31] cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  Enlarge
                </button>
              </div>
              <button
                type="button"
                onClick={() => setCertPreviewOpen(true)}
                className="mt-3 block w-full overflow-hidden rounded-lg border border-[#D6CCB8] bg-[#EFE8D8] p-1.5 transition-transform hover:scale-[1.01] cursor-pointer"
              >
                <img
                  src="/sample-certificate.jpg"
                  alt="Sample Official Certificate"
                  className="w-full rounded object-cover"
                />
              </button>
              <p className="mt-2.5 text-xs text-[#5C574F]">
                Earn an Indo-Japan Collaboration Certificate verifiable via QR &amp; Credential ID.
              </p>
            </section>
          </div>
        </div>
      </div>

      {/* Enlarged Certificate Modal */}
      {certPreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#22201E]/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="washi-card-elevated relative max-w-3xl overflow-hidden rounded-xl p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-heading text-base font-bold text-[#22201E]">
                Official Course Completion Certificate
              </span>
              <button
                type="button"
                onClick={() => setCertPreviewOpen(false)}
                className="rounded-lg p-1 text-[#5C574F] hover:bg-[#EFE8D8] cursor-pointer"
                aria-label="Close certificate preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src="/sample-certificate.jpg"
              alt="Official Course Completion Certificate"
              className="w-full rounded-lg border border-[#D6CCB8]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
