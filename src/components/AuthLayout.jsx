import { CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="asanoha-bg min-h-[calc(100vh-4rem)] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="washi-card-elevated grid w-full max-w-4xl overflow-hidden rounded-xl md:grid-cols-5">
        {/* Left Aizome Indigo Craft Panel */}
        <div className="asanoha-bg-light hidden md:flex md:col-span-2 flex-col justify-between border-r border-[#D6CEC2] bg-[#1F1E1D] p-8 text-[#FAF7F2]">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/logo.jpeg"
                alt="Tovakie Technologies Logo"
                className="h-12 w-12 rounded-full border border-[#D6CCB8]/70 bg-[#FBF8F1] object-contain p-0.5 shadow-sm"
              />
              <div>
                <span className="font-heading text-lg font-bold block leading-tight">Tovakie</span>
                <span className="text-[10px] uppercase tracking-widest text-[#B8332A]">
                  Technologies
                </span>
              </div>
            </Link>
            <h2 className="mt-8 font-heading text-2xl font-bold leading-snug">
              Your Skill-First Career Craftspace
            </h2>
            <p className="mt-3 text-sm text-[#D6CCB8] leading-relaxed">
              Access 1,200+ verified internships, artisan-led cohorts, and tamper-proof
              Hanko-verified credentials.
            </p>
          </div>

          <ul className="space-y-3 text-xs text-[#EFE8D8]">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#D98A2B] shrink-0" />
              100% Verified Internship Stipends
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#D98A2B] shrink-0" />
              One-Click Application Tracking
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#D98A2B] shrink-0" />
              QR-Verified Certificates
            </li>
          </ul>
        </div>

        {/* Right Form Panel */}
        <div className="p-6 sm:p-10 md:col-span-3">
          <h1 className="font-heading text-2xl font-bold text-[#22201E]">{title}</h1>
          <p className="mt-1.5 text-sm text-[#5C574F]">{subtitle}</p>
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
