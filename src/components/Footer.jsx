import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Github,
  Instagram,
  ShieldCheck,
} from 'lucide-react';
import LegalModal from './LegalModal';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const [legalType, setLegalType] = useState(null);
  const { t } = useLanguage();

  return (
    <footer className="asanoha-bg-light border-t-2 border-t-[#B8332A] bg-[#1F1E1D] text-[#F2EAE1]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* About Us Summary */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3.5">
              <img
                src="/logo.jpeg"
                alt="Tovakie Technologies Logo"
                className="h-16 w-16 shrink-0 rounded-full border border-[#D6CEC2]/60 bg-[#FFFDF9] object-contain p-0.5 shadow-sm"
              />
              <div>
                <span className="font-heading text-xl font-bold text-[#FAF7F2] block leading-tight">
                  {t.brandName}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#B8332A]">
                  {t.brandTagline}
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[#D6CEC2]">
              {t.footer.summary}
            </p>
            <div className="inline-flex items-center gap-1.5 rounded-md border border-[#4A6B53] bg-[#4A6B53]/25 px-3 py-1 text-xs font-medium text-[#D6EAE0]">
              <ShieldCheck className="h-3.5 w-3.5" />
              {t.footer.guildBadge}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#B8332A]">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D6CEC2]">
              <li>
                <Link to="/about" className="hover:text-[#FAF7F2] transition-colors">
                  {t.footer.aboutUs}
                </Link>
              </li>
              <li>
                <Link to="/internships" className="hover:text-[#FAF7F2] transition-colors">
                  {t.footer.exploreInternships}
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-[#FAF7F2] transition-colors">
                  {t.footer.popularCourses}
                </Link>
              </li>
              <li>
                <Link to="/assessments" className="hover:text-[#FAF7F2] transition-colors">
                  {t.footer.skillAssessments}
                </Link>
              </li>
              <li>
                <Link to="/certificates" className="hover:text-[#FAF7F2] transition-colors">
                  {t.footer.certificatesPortal}
                </Link>
              </li>
              <li>
                <Link to="/verify" className="hover:text-[#FAF7F2] transition-colors">
                  {t.footer.verifyDocument}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FAF7F2] transition-colors">
                  {t.footer.contactSupport}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#B8332A]">
              {t.footer.contactUs}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#D6CEC2]">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B8332A]" />
                <a href="mailto:support@tovakie.com" className="hover:text-[#FAF7F2] transition-colors">
                  support@tovakie.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B8332A]" />
                <span>+91 80 4123 8900 (Mon–Sat, 9 AM – 7 PM)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B8332A]" />
                <span>4th Floor, Horizon Tech Park, Indiranagar, Bengaluru 560038</span>
              </li>
            </ul>
          </div>

          {/* Social & Legal */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#B8332A]">
              {t.footer.connectLegal}
            </h3>
            <div className="mt-4 flex items-center gap-3">
              {[
                { icon: Linkedin, label: 'LinkedIn', href: '#linkedin' },
                { icon: Twitter, label: 'Twitter', href: '#twitter' },
                { icon: Github, label: 'GitHub', href: '#github' },
                { icon: Instagram, label: 'Instagram', href: '#instagram' },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    onClick={(e) => e.preventDefault()}
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#3E3B38] bg-[#2B2927] text-[#D6CEC2] transition-colors hover:border-[#B8332A] hover:bg-[#B8332A] hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>

            <div className="mt-6 space-y-2 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9A938B]">
                {t.footer.policies}
              </p>
              <div className="flex flex-col items-start gap-1.5 text-[#D6CEC2]">
                <button
                  type="button"
                  onClick={() => setLegalType('privacy')}
                  className="hover:text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  {t.footer.privacy}
                </button>
                <button
                  type="button"
                  onClick={() => setLegalType('terms')}
                  className="hover:text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  {t.footer.terms}
                </button>
                <button
                  type="button"
                  onClick={() => setLegalType('refund')}
                  className="hover:text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  {t.footer.refund}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#3E3B38] pt-8 text-xs text-[#9A938B] sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {t.footer.rights}</p>
          <p>{t.footer.taglineBottom}</p>
        </div>
      </div>

      <LegalModal type={legalType} onClose={() => setLegalType(null)} />
    </footer>
  );
}
