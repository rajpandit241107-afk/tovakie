import { Link, useNavigate } from 'react-router-dom';
import { Star, Clock, Users, Award, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

export default function CourseCard({ course }) {
  const { user, isAuthenticated, enrollInCourse } = useAuth();
  const { showToast } = useToast();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const isEnrolled = isAuthenticated && user?.enrolledCourses?.includes(course.id);

  const handleEnroll = () => {
    if (!isAuthenticated) {
      showToast('Please login to enroll in this course.', 'info');
      navigate('/login');
      return;
    }
    enrollInCourse(course.id);
    showToast(`Enrolled in "${course.title}"! Check your dashboard.`, 'success');
  };

  return (
    <article className="washi-card group flex flex-col justify-between overflow-hidden rounded-xl transition-all duration-200 hover:-translate-y-1 hover:border-[#B8332A]/60 hover:shadow-lg">
      <div>
        <Link
          to={`/courses/${course.id}`}
          className={`block relative bg-gradient-to-br ${course.badgeColor} p-5 text-[#FAF7F2]`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-md border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs font-semibold backdrop-blur-sm">
              {course.domain}
            </span>
            <span
              className={`rounded-md px-2.5 py-0.5 text-[11px] font-bold tracking-wide shadow-sm ${
                course.isFree
                  ? 'bg-[#4A6B53] text-white border border-white/20'
                  : 'bg-[#FAF7F2] text-[#1F1E1D]'
              }`}
            >
              {course.isFree ? t.cards.free : t.cards.paid}
            </span>
          </div>
          <h3 className="mt-4 font-heading text-xl font-bold leading-snug group-hover:underline">
            {course.title}
          </h3>
          <p className="mt-1.5 text-xs text-[#F2EAE1]/85">{course.instructor}</p>
        </Link>

        <div className="p-5">
          <div className="flex items-center justify-between text-xs text-[#5C5855]">
            <div className="flex items-center gap-1 font-semibold text-[#B8332A]">
              <Star className="h-4 w-4 fill-[#D98A2B] text-[#D98A2B]" />
              <span className="text-[#1F1E1D]">{course.rating}</span>
              <span className="font-normal text-[#5C5855]">({course.reviewsCount})</span>
            </div>
            <div className="flex items-center gap-1 text-[#5C5855]">
              <Users className="h-3.5 w-3.5" />
              <span>{course.enrolled} {t.cards.learners}</span>
            </div>
          </div>

          <ul className="mt-4 space-y-1.5">
            {course.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 text-xs text-[#5C5855]">
                <Award className="h-3.5 w-3.5 shrink-0 text-[#4A6B53]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-center justify-between border-t border-[#D6CEC2]/70 pt-3.5 text-xs text-[#5C5855]">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-[#1F1E1D]" />
              {course.duration} &bull; {course.level}
            </span>
            <Link
              to={`/courses/${course.id}`}
              className="font-semibold text-[#B8332A] hover:text-[#96261E]"
            >
              {t.cards.syllabus} &rarr;
            </Link>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#D6CEC2] bg-[#F2EAE1]/65 px-5 py-3.5">
        <div className="flex items-baseline gap-2">
          <span className="font-heading text-xl font-bold text-[#1F1E1D]">{course.price}</span>
          {course.originalPrice && (
            <span className="text-xs text-[#5C5855] line-through">{course.originalPrice}</span>
          )}
        </div>

        <button
          type="button"
          onClick={handleEnroll}
          disabled={isEnrolled}
          className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
            isEnrolled
              ? 'border border-[#4A6B53]/40 bg-[#4A6B53]/15 text-[#4A6B53] cursor-default'
              : 'bg-[#B8332A] text-white hover:bg-[#96261E]'
          }`}
        >
          {isEnrolled ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5" />
              {t.cards.enrolled}
            </>
          ) : course.isFree ? (
            t.cards.startFree
          ) : (
            t.cards.enrollNow
          )}
        </button>
      </div>
    </article>
  );
}
