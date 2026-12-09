import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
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

export default function Footer() {
  const [legalType, setLegalType] = useState(null);

  return (
    <footer className="asanoha-bg-light border-t border-[#D6CCB8] bg-[#19283D] text-[#EFE8D8]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* About Us Summary */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3.5">
              <img
                src="/logo.jpg"
                alt="Tovakie Technologies Logo"
                className="h-16 w-16 shrink-0 rounded-full border border-[#D6CCB8]/70 bg-[#FBF8F1] object-contain p-0.5 shadow-sm"
              />
              <div>
                <span className="font-heading text-xl font-bold text-[#F6F1E7] block leading-tight">
                  Tovakie Technologies
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#D98A2B]">
                  Indo-Japan Collaboration
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[#D6CCB8]">
              An Indo-Japanese inspired skill-first career craftspace connecting ambitious
              students with artisan-curated cohorts, proctored assessments, and verified paid
              internships.
            </p>
            <div className="inline-flex items-center gap-1.5 rounded-md border border-[#4A6B53] bg-[#4A6B53]/25 px-3 py-1 text-xs font-medium text-[#CBE3D0]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Verified Credential Guild
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#D98A2B]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D6CCB8]">
              <li>
                <Link to="/about" className="hover:text-[#F6F1E7] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/internships" className="hover:text-[#F6F1E7] transition-colors">
                  Explore Internships
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-[#F6F1E7] transition-colors">
                  Popular Courses
                </Link>
              </li>
              <li>
                <Link to="/assessments" className="hover:text-[#F6F1E7] transition-colors">
                  Skill Assessments
                </Link>
              </li>
              <li>
                <Link to="/certificates" className="hover:text-[#F6F1E7] transition-colors">
                  Certificates Portal
                </Link>
              </li>
              <li>
                <Link to="/verify" className="hover:text-[#F6F1E7] transition-colors">
                  Verify Document
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F6F1E7] transition-colors">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#D98A2B]">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#D6CCB8]">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D98A2B]" />
                <a href="mailto:support@tovakie.com" className="hover:text-[#F6F1E7] transition-colors">
                  support@tovakie.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D98A2B]" />
                <span>+91 80 4123 8900 (Mon–Sat, 9 AM – 7 PM)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D98A2B]" />
                <span>4th Floor, Horizon Tech Park, Indiranagar, Bengaluru 560038</span>
              </li>
            </ul>
          </div>

          {/* Social & Legal */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#D98A2B]">
              Connect &amp; Legal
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
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#324968] bg-[#223550] text-[#D6CCB8] transition-colors hover:border-[#C84B31] hover:bg-[#C84B31] hover:text-[#F6F1E7]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>

            <div className="mt-6 space-y-2 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#A9A08F]">
                Policies
              </p>
              <div className="flex flex-col items-start gap-1.5 text-[#D6CCB8]">
                <button
                  type="button"
                  onClick={() => setLegalType('privacy')}
                  className="hover:text-[#F6F1E7] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => setLegalType('terms')}
                  className="hover:text-[#F6F1E7] transition-colors cursor-pointer"
                >
                  Terms &amp; Conditions
                </button>
                <button
                  type="button"
                  onClick={() => setLegalType('refund')}
                  className="hover:text-[#F6F1E7] transition-colors cursor-pointer"
                >
                  Refund Policy
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#324968] pt-8 text-xs text-[#A9A08F] sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Tovakie EdTech Pvt. Ltd. Handcrafted with precision.</p>
          <p>Connecting Indian campus talent with global craft standards.</p>
        </div>
      </div>

      <LegalModal type={legalType} onClose={() => setLegalType(null)} />
    </footer>
  );
}
