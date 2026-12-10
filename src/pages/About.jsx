import { Target, Eye, Award, Users, CheckCircle2 } from 'lucide-react';
import platformData from '../data/platform.json';
import AnimatedCounter from '../components/AnimatedCounter';
import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const { about, stats } = platformData;
  const { t } = useLanguage();

  return (
    <div>
      {/* Header */}
      <section className="asanoha-bg border-b border-[#D6CCB8] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-5 flex justify-center">
              <img
                src="/logo.jpeg"
                alt="Tovakie Technologies Official Emblem"
                className="h-24 w-24 rounded-full border-2 border-[#D6CCB8] bg-[#FBF8F1] object-contain p-1 shadow-md"
              />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#D6CCB8] bg-[#FBF8F1] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#C84B31]">
              About the Organization
            </span>
            <h1 className="mt-4 font-heading text-3xl font-bold text-[#1F1E1D] sm:text-5xl">
              {t.pages.aboutTitle}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#5C574F] sm:text-lg">
              {about.story}
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="washi-card rounded-xl p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#1B365D] text-[#F6F1E7]">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-heading text-2xl font-bold text-[#22201E]">
                Our Mission
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C574F] sm:text-base">
                {about.mission}
              </p>
              <ul className="mt-5 space-y-2 text-sm text-[#22201E]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#4A6B53]" />
                  Skill-first evaluation over pedigree bias
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#4A6B53]" />
                  Transparent, verified stipends for every listing
                </li>
              </ul>
            </div>

            <div className="washi-card rounded-xl p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#4A6B53] text-[#F6F1E7]">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-heading text-2xl font-bold text-[#22201E]">
                Our Vision
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C574F] sm:text-base">
                {about.vision}
              </p>
              <ul className="mt-5 space-y-2 text-sm text-[#22201E]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#4A6B53]" />
                  Tamper-proof QR credentials recognized globally
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#4A6B53]" />
                  Accessible mentorship for Tier-2 and Tier-3 campuses
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="asanoha-bg-light my-8 border-y border-[#D6CEC2] bg-[#1F1E1D] py-12 text-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 text-center sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.id}>
                <div className="font-heading text-3xl font-bold text-[#B8332A]">
                  <AnimatedCounter target={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-1 text-sm font-medium text-[#EFE8D8]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team Grid */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.15em] text-[#C84B31]">
              <Users className="h-4 w-4" />
              Leadership
            </span>
            <h2 className="mt-1 font-heading text-3xl font-bold text-[#22201E]">
              Meet the Team Behind Tovakie
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {about.team.map((member) => (
              <article
                key={member.name}
                className="washi-card rounded-xl p-6 text-center transition-all hover:-translate-y-1"
              >
                <div
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-xl ${member.bg} font-heading text-lg font-bold text-[#F6F1E7] shadow-sm`}
                >
                  {member.initials}
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-[#22201E]">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-[#C84B31]">{member.role}</p>
                <p className="mt-3 text-xs leading-relaxed text-[#5C574F]">{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Timeline */}
      <section className="border-t border-[#D6CCB8] bg-[#EFE8D8]/45 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.15em] text-[#4A6B53]">
              <Award className="h-4 w-4" />
              Milestones
            </span>
            <h2 className="mt-1 font-heading text-3xl font-bold text-[#22201E]">
              Our Journey &amp; Achievements
            </h2>
          </div>

          <div className="mt-10 space-y-6 border-l-2 border-[#D6CCB8] pl-6">
            {about.achievements.map((item) => (
              <div key={item.year} className="relative">
                <span className="absolute -left-[33px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#C84B31] ring-4 ring-[#F6F1E7]" />
                <div className="washi-card rounded-xl p-5">
                  <span className="inline-block rounded-md border border-[#1B365D]/30 bg-[#1B365D]/10 px-3 py-0.5 text-xs font-bold text-[#1B365D]">
                    {item.year}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-bold text-[#22201E]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#5C574F]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
