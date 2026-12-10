import { useState, useEffect, useCallback } from 'react';
import {
  Clock,
  Award,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Code2,
  Cpu,
  Layers,
  ListChecks,
  RotateCcw,
  Play,
} from 'lucide-react';
import assessmentsData from '../data/assessments.json';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

const CATEGORIES = [
  { id: 'All', label: 'All Assessments', icon: Layers },
  { id: 'Technical Assessments', label: 'Technical Assessments', icon: Cpu },
  { id: 'Coding Assessments', label: 'Coding Assessments', icon: Code2 },
  { id: 'Domain-Based Tests', label: 'Domain-Based Tests', icon: ShieldCheck },
  { id: 'MCQ Tests', label: 'MCQ Tests', icon: ListChecks },
];

export default function Assessments() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeAssessment, setActiveAssessment] = useState(null);
  const [stage, setStage] = useState('list');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const { showToast } = useToast();
  const { t } = useLanguage();

  const filtered = assessmentsData.filter(
    (a) => selectedCategory === 'All' || a.category === selectedCategory
  );

  const finishQuiz = useCallback(() => {
    setStage('result');
  }, []);

  useEffect(() => {
    if (stage !== 'quiz') return;
    if (secondsLeft <= 0) {
      showToast('Time is up! Submitting your assessment.', 'info');
      finishQuiz();
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [stage, secondsLeft, finishQuiz, showToast]);

  const openInfo = (assessment) => {
    setActiveAssessment(assessment);
    setStage('info');
  };

  const startQuiz = () => {
    setAnswers({});
    setCurrentIdx(0);
    setSecondsLeft(activeAssessment.durationMinutes * 60);
    setStage('quiz');
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (stage === 'info' && activeAssessment) {
    return (
      <div className="min-h-screen py-12">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <button
            type="button"
            onClick={() => setStage('list')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C574F] hover:text-[#1B365D] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Assessments
          </button>

          <div className="washi-card-elevated mt-5 rounded-xl p-8">
            <span className="inline-block rounded-md border border-[#D6CCB8] bg-[#EFE8D8] px-3 py-1 text-xs font-bold text-[#1B365D]">
              {activeAssessment.category}
            </span>
            <h1 className="mt-3 font-heading text-2xl font-bold text-[#22201E] sm:text-3xl">
              {activeAssessment.title}
            </h1>

            <div className="mt-6 grid grid-cols-3 gap-4 rounded-lg border border-[#D6CCB8] bg-[#EFE8D8]/50 p-4 text-center">
              <div>
                <p className="text-xs text-[#5C574F]">Duration</p>
                <p className="mt-1 font-heading text-lg font-bold text-[#22201E]">
                  {activeAssessment.durationMinutes} Mins
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5C574F]">Total Marks</p>
                <p className="mt-1 font-heading text-lg font-bold text-[#22201E]">
                  {activeAssessment.totalMarks} Marks
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5C574F]">Questions</p>
                <p className="mt-1 font-heading text-lg font-bold text-[#22201E]">
                  {activeAssessment.questions.length} MCQs
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-[#22201E]">
                Assessment Rules
              </h2>
              <ul className="mt-3 space-y-2.5">
                {activeAssessment.rules.map((rule) => (
                  <li key={rule} className="flex items-start gap-2.5 text-sm text-[#5C574F]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4A6B53]" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#D6CCB8] pt-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#4A6B53]">
                <Award className="h-4 w-4" />
                Earn: {activeAssessment.badge}
              </div>
              <button
                type="button"
                onClick={startQuiz}
                className="inline-flex items-center gap-2 rounded-lg bg-[#1B365D] px-6 py-3 text-sm font-semibold text-[#F6F1E7] shadow-sm hover:bg-[#C84B31] cursor-pointer"
              >
                <Play className="h-4 w-4" />
                Start Assessment
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'quiz' && activeAssessment) {
    const questions = activeAssessment.questions;
    const currentQ = questions[currentIdx];
    const answeredCount = Object.keys(answers).length;

    return (
      <div className="min-h-screen py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="washi-card flex flex-wrap items-center justify-between gap-4 rounded-xl px-6 py-4">
            <div>
              <p className="text-xs font-semibold text-[#C84B31]">{activeAssessment.category}</p>
              <h1 className="font-heading text-lg font-bold text-[#22201E]">
                {activeAssessment.title}
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-bold ${
                  secondsLeft < 60
                    ? 'border-[#C84B31] bg-[#C84B31]/10 text-[#C84B31]'
                    : 'border-[#D6CCB8] bg-[#EFE8D8] text-[#1B365D]'
                }`}
              >
                <Clock className="h-4 w-4" />
                {formatTime(secondsLeft)}
              </span>
              <button
                type="button"
                onClick={finishQuiz}
                className="rounded-lg bg-[#4A6B53] px-4 py-2 text-xs font-bold text-[#F6F1E7] hover:bg-[#3c5944] cursor-pointer"
              >
                Submit Test
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-4">
            <div className="washi-card-elevated rounded-xl p-6 lg:col-span-3">
              <div className="flex items-center justify-between text-xs font-semibold text-[#5C574F]">
                <span>
                  Question {currentIdx + 1} of {questions.length}
                </span>
                <span>{answeredCount} Answered</span>
              </div>

              <h2 className="mt-4 font-heading text-xl font-bold text-[#22201E] leading-snug">
                {currentQ.prompt}
              </h2>

              <div className="mt-6 space-y-3">
                {currentQ.options.map((option, optIdx) => {
                  const selected = answers[currentQ.id] === optIdx;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }))
                      }
                      className={`flex w-full items-center gap-3 rounded-lg border p-4 text-left text-sm transition-all cursor-pointer ${
                        selected
                          ? 'border-[#1B365D] bg-[#EFE8D8] font-semibold text-[#22201E] ring-1 ring-[#1B365D]'
                          : 'border-[#D6CCB8] bg-[#F6F1E7]/50 text-[#22201E] hover:border-[#1B365D]/50'
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                          selected
                            ? 'bg-[#1B365D] text-[#F6F1E7]'
                            : 'border border-[#D6CCB8] bg-[#FBF8F1] text-[#5C574F]'
                        }`}
                      >
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#D6CCB8] pt-5">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => i - 1)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D6CCB8] px-4 py-2 text-xs font-semibold text-[#22201E] hover:bg-[#EFE8D8] disabled:opacity-40 cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Previous
                </button>

                {currentIdx < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentIdx((i) => i + 1)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#B8332A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#96261E] cursor-pointer"
                  >
                    Next Question
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={finishQuiz}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#4A6B53] px-5 py-2 text-xs font-semibold text-[#F6F1E7] hover:bg-[#3c5944] cursor-pointer"
                  >
                    Finish &amp; View Score
                  </button>
                )}
              </div>
            </div>

            <div className="washi-card rounded-xl p-5 h-fit">
              <h3 className="font-heading text-sm font-bold text-[#22201E]">
                Question Palette
              </h3>
              <div className="mt-4 grid grid-cols-5 gap-2">
                {questions.map((q, idx) => {
                  const isAnswered = answers[q.id] !== undefined;
                  const isCurrent = idx === currentIdx;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      className={`h-9 rounded-md text-xs font-bold transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-[#1B365D] text-[#F6F1E7]'
                          : isAnswered
                          ? 'border border-[#4A6B53]/40 bg-[#4A6B53]/20 text-[#4A6B53]'
                          : 'border border-[#D6CCB8] bg-[#F6F1E7] text-[#5C574F]'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'result' && activeAssessment) {
    const questions = activeAssessment.questions;
    const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;
    const marksPerQ = activeAssessment.totalMarks / questions.length;
    const score = Math.round(correctCount * marksPerQ);
    const percentage = Math.round((correctCount / questions.length) * 100);
    const passed = percentage >= activeAssessment.passingPercentage;

    return (
      <div className="min-h-screen py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="washi-card-elevated rounded-xl p-8 text-center">
            <div
              className={`mx-auto flex h-16 w-16 items-center justify-center rounded-xl border ${
                passed
                  ? 'border-[#4A6B53]/40 bg-[#4A6B53]/15 text-[#4A6B53]'
                  : 'border-[#D98A2B]/40 bg-[#D98A2B]/15 text-[#D98A2B]'
              }`}
            >
              <Award className="h-9 w-9" />
            </div>

            <h1 className="mt-4 font-heading text-2xl font-bold text-[#22201E] sm:text-3xl">
              {passed ? 'Assessment Passed!' : 'Assessment Completed'}
            </h1>
            <p className="mt-1 text-sm text-[#5C574F]">{activeAssessment.title}</p>

            <div className="mt-6 grid grid-cols-3 gap-4 rounded-xl border border-[#D6CCB8] bg-[#EFE8D8]/50 p-5">
              <div>
                <p className="text-xs text-[#5C574F]">Score</p>
                <p className="mt-1 font-heading text-2xl font-bold text-[#22201E]">
                  {score} / {activeAssessment.totalMarks}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5C574F]">Accuracy</p>
                <p className="mt-1 font-heading text-2xl font-bold text-[#1B365D]">
                  {percentage}%
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5C574F]">Correct</p>
                <p className="mt-1 font-heading text-2xl font-bold text-[#4A6B53]">
                  {correctCount} / {questions.length}
                </p>
              </div>
            </div>

            {passed && (
              <div className="mt-5 inline-flex items-center gap-2 rounded-md border border-[#4A6B53]/40 bg-[#4A6B53]/12 px-4 py-2 text-xs font-bold text-[#4A6B53]">
                <CheckCircle2 className="h-4 w-4" />
                Unlocked: {activeAssessment.badge}
              </div>
            )}

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={startQuiz}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#D6CCB8] px-5 py-2.5 text-sm font-semibold text-[#22201E] hover:bg-[#EFE8D8] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Retake Test
              </button>
              <button
                type="button"
                onClick={() => setStage('list')}
                className="rounded-lg bg-[#1B365D] px-5 py-2.5 text-sm font-semibold text-[#F6F1E7] hover:bg-[#C84B31] cursor-pointer"
              >
                Back to Assessments
              </button>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <h2 className="font-heading text-xl font-bold text-[#22201E]">
              Answer Review
            </h2>
            {questions.map((q, idx) => {
              const userAns = answers[q.id];
              const isCorrect = userAns === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="washi-card rounded-xl p-5"
                >
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4A6B53]" />
                    ) : (
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C84B31]" />
                    )}
                    <div className="flex-1">
                      <p className="text-sm font-bold text-[#22201E]">
                        {idx + 1}. {q.prompt}
                      </p>
                      <p className="mt-2 text-xs text-[#5C574F]">
                        Your Answer:{' '}
                        <span className={isCorrect ? 'font-semibold text-[#4A6B53]' : 'font-semibold text-[#C84B31]'}>
                          {userAns !== undefined ? q.options[userAns] : 'Not answered'}
                        </span>
                      </p>
                      {!isCorrect && (
                        <p className="mt-1 text-xs text-[#4A6B53]">
                          Correct Answer:{' '}
                          <span className="font-semibold">{q.options[q.correctIndex]}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#D6CCB8] bg-[#FBF8F1] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#4A6B53]">
            <Award className="h-3.5 w-3.5" />
            Proctored &amp; Practice Tests
          </span>
          <h1 className="mt-3 font-heading text-3xl font-bold text-[#1F1E1D] sm:text-4xl">
            {t.pages.assessmentsTitle}
          </h1>
          <p className="mt-1.5 text-sm text-[#5C5855]">
            {t.pages.assessmentsSub}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2.5">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#B8332A] text-white shadow-sm'
                    : 'border border-[#D6CEC2] bg-[#FFFDF9] text-[#5C5855] hover:border-[#B8332A] hover:text-[#B8332A]'
                }`}
              >
                <Icon className="h-4 w-4" />
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="washi-card flex flex-col justify-between rounded-xl p-6 transition-all hover:-translate-y-0.5 hover:border-[#1B365D]/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md border border-[#D6CCB8] bg-[#EFE8D8]/70 px-3 py-1 text-xs font-semibold text-[#1B365D]">
                    {item.category}
                  </span>
                  <span className="rounded-md border border-[#D6CCB8] bg-[#F6F1E7] px-2.5 py-0.5 text-xs font-semibold text-[#5C574F]">
                    {item.difficulty}
                  </span>
                </div>

                <h2 className="mt-4 font-heading text-xl font-bold text-[#22201E]">
                  {item.title}
                </h2>

                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#5C574F]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[#1B365D]" />
                    {item.durationMinutes} mins
                  </span>
                  <span>&bull;</span>
                  <span>{item.questions.length} Questions</span>
                  <span>&bull;</span>
                  <span>{item.totalMarks} Marks</span>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#D6CCB8]/70 pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A6B53]">
                  <Award className="h-4 w-4" />
                  {item.badge}
                </span>
                <button
                  type="button"
                  onClick={() => openInfo(item)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#B8332A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#96261E] cursor-pointer"
                >
                  View Details &amp; Start
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
