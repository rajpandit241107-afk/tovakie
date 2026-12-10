import { useSearchParams } from 'react-router-dom';
import {
  FileText,
  FileSearch,
  MessageSquare,
  Code2,
  Map,
  BarChart3,
} from 'lucide-react';
import ResumeBuilder from '../components/tools/ResumeBuilder';
import AtsChecker from '../components/tools/AtsChecker';
import InterviewPrep from '../components/tools/InterviewPrep';
import CodingPractice from '../components/tools/CodingPractice';
import CareerRoadmaps from '../components/tools/CareerRoadmaps';
import SkillEvaluation from '../components/tools/SkillEvaluation';
import { useLanguage } from '../context/LanguageContext';

const TABS = [
  { id: 'resume', label: 'Resume Builder', icon: FileText },
  { id: 'ats', label: 'ATS Checker', icon: FileSearch },
  { id: 'interview', label: 'Interview Prep', icon: MessageSquare },
  { id: 'coding', label: 'Coding Practice', icon: Code2 },
  { id: 'roadmap', label: 'Career Roadmaps', icon: Map },
  { id: 'evaluation', label: 'Skill Evaluation', icon: BarChart3 },
];

export default function CareerTools() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'resume';
  const { t } = useLanguage();

  const setTab = (id) => {
    setSearchParams({ tab: id });
  };

  return (
    <div className="min-h-screen py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="print:hidden">
          <span className="inline-block rounded-md border border-[#D6CCB8] bg-[#FBF8F1] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#C84B31]">
            Career Tools Studio
          </span>
          <h1 className="mt-3 font-heading text-3xl font-bold text-[#1F1E1D] sm:text-4xl">
            {t.pages.careerToolsTitle}
          </h1>
          <p className="mt-1.5 text-sm text-[#5C5855]">
            {t.pages.careerToolsSub}
          </p>

          {/* Tool Navigation Tabs */}
          <div className="mt-8 flex flex-wrap gap-2">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#B8332A] text-white shadow-sm'
                      : 'border border-[#D6CEC2] bg-[#FFFDF9] text-[#5C5855] hover:border-[#B8332A] hover:text-[#B8332A]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8">
          {activeTab === 'resume' && <ResumeBuilder />}
          {activeTab === 'ats' && <AtsChecker />}
          {activeTab === 'interview' && <InterviewPrep />}
          {activeTab === 'coding' && <CodingPractice />}
          {activeTab === 'roadmap' && <CareerRoadmaps />}
          {activeTab === 'evaluation' && <SkillEvaluation />}
        </div>
      </div>
    </div>
  );
}
