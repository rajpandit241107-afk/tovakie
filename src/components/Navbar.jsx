import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  FileText,
  FileSearch,
  MessageSquare,
  Code2,
  Map,
  BarChart3,
  LogOut,
  LayoutDashboard,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

const TOOL_ROUTES = [
  { icon: FileText, to: '/career-tools?tab=resume' },
  { icon: FileSearch, to: '/career-tools?tab=ats' },
  { icon: MessageSquare, to: '/career-tools?tab=interview' },
  { icon: Code2, to: '/career-tools?tab=coding' },
  { icon: Map, to: '/career-tools?tab=roadmap' },
  { icon: BarChart3, to: '/career-tools?tab=evaluation' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { user, isAuthenticated, logout } = useAuth();
  const { lang, setLang, t } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setToolsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors whitespace-nowrap ${
      isActive
        ? 'text-[#B8332A] font-semibold'
        : 'text-[#5C5855] hover:text-[#1F1E1D]'
    }`;

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  const LanguageToggle = () => (
    <div
      className="inline-flex items-center rounded-full border border-[#D6CEC2] bg-[#F2EAE1] p-0.5 shadow-inner"
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`rounded-full px-2.5 py-1 text-xs font-bold transition-all cursor-pointer ${
          lang === 'en'
            ? 'bg-[#B8332A] text-white shadow-sm'
            : 'text-[#5C5855] hover:text-[#1F1E1D]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('ja')}
        className={`rounded-full px-2.5 py-1 text-xs font-bold transition-all cursor-pointer ${
          lang === 'ja'
            ? 'bg-[#B8332A] text-white shadow-sm'
            : 'text-[#5C5855] hover:text-[#1F1E1D]'
        }`}
      >
        日本語
      </button>
    </div>
  );

  return (
    <header className="sticky top-0 z-40 border-t-2 border-t-[#B8332A] border-b border-b-[#D6CEC2] bg-[#FAF7F2]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <img
            src="/logo.jpg"
            alt="Tovakie Technologies Logo"
            className="h-11 w-11 rounded-full border border-[#D6CEC2] bg-[#FFFDF9] object-contain p-0.5 shadow-sm transition-transform group-hover:scale-105"
          />
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-heading text-lg font-bold tracking-tight text-[#1F1E1D] leading-none">
                {t.brandName}
              </span>
              <span className="hanko-stamp rounded-[3px] px-1 py-0.5 text-[9px] font-bold leading-none">
                印
              </span>
            </div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5C5855]">
              {t.brandTagline}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-5">
          <NavLink to="/" end className={navLinkClass}>
            {t.nav.home}
          </NavLink>
          <NavLink to="/internships" className={navLinkClass}>
            {t.nav.internships}
          </NavLink>
          <NavLink to="/courses" className={navLinkClass}>
            {t.nav.courses}
          </NavLink>
          <NavLink to="/assessments" className={navLinkClass}>
            {t.nav.assessments}
          </NavLink>

          {/* Career Tools Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setToolsOpen((prev) => !prev)}
              className="flex items-center gap-1 text-sm font-medium text-[#5C5855] hover:text-[#1F1E1D] transition-colors cursor-pointer whitespace-nowrap"
              aria-expanded={toolsOpen}
            >
              {t.nav.careerTools}
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  toolsOpen ? 'rotate-180 text-[#B8332A]' : ''
                }`}
              />
            </button>

            {toolsOpen && (
              <div className="washi-card-elevated absolute left-0 mt-3 w-80 rounded-xl p-2">
                {t.nav.tools.map((tool, idx) => {
                  const Icon = TOOL_ROUTES[idx].icon;
                  const to = TOOL_ROUTES[idx].to;
                  return (
                    <Link
                      key={to}
                      to={to}
                      onClick={() => setToolsOpen(false)}
                      className="flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-[#F2EAE1]"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#D6CEC2] bg-[#FAF7F2] text-[#B8332A]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#1F1E1D]">{tool.name}</p>
                        <p className="text-xs text-[#5C5855]">{tool.desc}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <NavLink to="/certificates" className={navLinkClass}>
            {t.nav.certificates}
          </NavLink>

          <NavLink to="/verify" className={navLinkClass}>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="h-4 w-4 text-[#4A6B53]" />
              {t.nav.verify}
            </span>
          </NavLink>
        </nav>

        {/* Desktop Language Switcher & Auth Actions */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <LanguageToggle />

          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D6CEC2] bg-[#FFFDF9] px-3 py-2 text-xs font-semibold text-[#1F1E1D] transition-colors hover:border-[#B8332A] hover:bg-[#F2EAE1]"
              >
                <LayoutDashboard className="h-4 w-4 text-[#B8332A]" />
                <span>{user.name.split(' ')[0]}</span>
              </Link>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-xs font-medium text-[#5C5855] hover:bg-[#F2EAE1] hover:text-[#1F1E1D] transition-colors cursor-pointer"
                title={t.nav.logout}
              >
                <LogOut className="h-4 w-4" />
                {t.nav.logout}
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-3 py-2 text-sm font-semibold text-[#1F1E1D] transition-colors hover:bg-[#F2EAE1]"
              >
                {t.nav.login}
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-[#B8332A] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#96261E]"
              >
                {t.nav.register}
              </Link>
            </>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-[#1F1E1D] hover:bg-[#F2EAE1]"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#D6CEC2] bg-[#FFFDF9] px-4 py-4 lg:hidden">
          <div className="flex flex-col space-y-1">
            {[
              { to: '/', label: t.nav.home, end: true },
              { to: '/internships', label: t.nav.internships },
              { to: '/courses', label: t.nav.courses },
              { to: '/assessments', label: t.nav.assessments },
              { to: '/career-tools', label: t.nav.careerTools },
              { to: '/certificates', label: t.nav.certificates },
              { to: '/verify', label: t.nav.verify },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#1F1E1D] hover:bg-[#F2EAE1]"
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="mt-4 border-t border-[#D6CEC2] pt-4 flex flex-col gap-2">
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-lg bg-[#B8332A] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  {t.nav.dashboard}
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 rounded-lg border border-[#D6CEC2] px-4 py-2.5 text-sm font-semibold text-[#1F1E1D]"
                >
                  <LogOut className="h-4 w-4" />
                  {t.nav.logout}
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg border border-[#D6CEC2] px-4 py-2.5 text-center text-sm font-semibold text-[#1F1E1D]"
                >
                  {t.nav.login}
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg bg-[#B8332A] px-4 py-2.5 text-center text-sm font-semibold text-white"
                >
                  {t.nav.register}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
