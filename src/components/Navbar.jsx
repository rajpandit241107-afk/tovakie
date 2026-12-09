import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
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

const CAREER_TOOLS = [
  {
    name: 'Resume Builder',
    desc: 'Split-screen live editor & printable PDF preview',
    icon: FileText,
    to: '/career-tools?tab=resume',
  },
  {
    name: 'ATS Resume Checker',
    desc: 'Match score, missing keywords & improvement tips',
    icon: FileSearch,
    to: '/career-tools?tab=ats',
  },
  {
    name: 'Interview Preparation',
    desc: 'HR, Technical & Behavioral Q&A flashcards',
    icon: MessageSquare,
    to: '/career-tools?tab=interview',
  },
  {
    name: 'Coding Practice',
    desc: 'Interactive problem list & code scratchpad',
    icon: Code2,
    to: '/career-tools?tab=coding',
  },
  {
    name: 'Career Roadmaps',
    desc: 'Step-by-step interactive learning tracks',
    icon: Map,
    to: '/career-tools?tab=roadmap',
  },
  {
    name: 'Skill Evaluation',
    desc: 'Self-assessment skill radar & gap finder',
    icon: BarChart3,
    to: '/career-tools?tab=evaluation',
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { user, isAuthenticated, logout } = useAuth();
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
    `text-sm font-medium transition-colors ${
      isActive
        ? 'text-[#C84B31] font-semibold'
        : 'text-[#5C574F] hover:text-[#1B365D]'
    }`;

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D6CCB8] bg-[#F6F1E7]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src="/logo.jpg"
            alt="Tovakie Technologies Logo"
            className="h-11 w-11 rounded-full border border-[#D6CCB8] bg-[#FBF8F1] object-contain p-0.5 shadow-sm transition-transform group-hover:scale-105"
          />
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-heading text-lg font-bold tracking-tight text-[#22201E] leading-none">
                Tovakie Technologies
              </span>
              <span className="hanko-stamp rounded-[3px] px-1 py-0.5 text-[9px] font-bold leading-none">
                印
              </span>
            </div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5C574F]">
              Indo-Japan Craft &amp; Careers
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/internships" className={navLinkClass}>
            Internships
          </NavLink>
          <NavLink to="/courses" className={navLinkClass}>
            Courses
          </NavLink>
          <NavLink to="/assessments" className={navLinkClass}>
            Assessments
          </NavLink>

          {/* Career Tools Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setToolsOpen((prev) => !prev)}
              className="flex items-center gap-1 text-sm font-medium text-[#5C574F] hover:text-[#1B365D] transition-colors cursor-pointer"
              aria-expanded={toolsOpen}
            >
              Career Tools
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  toolsOpen ? 'rotate-180 text-[#C84B31]' : ''
                }`}
              />
            </button>

            {toolsOpen && (
              <div className="washi-card-elevated absolute left-0 mt-3 w-80 rounded-xl p-2">
                {CAREER_TOOLS.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <Link
                      key={tool.name}
                      to={tool.to}
                      onClick={() => setToolsOpen(false)}
                      className="flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-[#EFE8D8]/70"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#D6CCB8] bg-[#F6F1E7] text-[#1B365D]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#22201E]">{tool.name}</p>
                        <p className="text-xs text-[#5C574F]">{tool.desc}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <NavLink to="/certificates" className={navLinkClass}>
            Certificates
          </NavLink>

          <NavLink to="/verify" className={navLinkClass}>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#4A6B53]" />
              Verify Document
            </span>
          </NavLink>
        </nav>

        {/* Desktop Auth Actions */}
        <div className="hidden lg:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D6CCB8] bg-[#FBF8F1] px-3.5 py-2 text-sm font-semibold text-[#22201E] transition-colors hover:border-[#1B365D] hover:bg-[#EFE8D8]/60"
              >
                <LayoutDashboard className="h-4 w-4 text-[#1B365D]" />
                <span>{user.name.split(' ')[0]}&apos;s Studio</span>
              </Link>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-[#5C574F] hover:bg-[#EFE8D8] hover:text-[#22201E] transition-colors cursor-pointer"
                title="Sign out"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-4 py-2 text-sm font-semibold text-[#22201E] transition-colors hover:bg-[#EFE8D8]"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-[#1B365D] px-4 py-2 text-sm font-semibold text-[#F6F1E7] shadow-sm transition-all hover:bg-[#142947]"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-[#22201E] hover:bg-[#EFE8D8] lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#D6CCB8] bg-[#FBF8F1] px-4 py-4 lg:hidden">
          <div className="flex flex-col space-y-1">
            {[
              { to: '/', label: 'Home', end: true },
              { to: '/internships', label: 'Internships' },
              { to: '/courses', label: 'Courses' },
              { to: '/assessments', label: 'Assessments' },
              { to: '/career-tools', label: 'Career Tools' },
              { to: '/certificates', label: 'Certificates' },
              { to: '/verify', label: 'Verify Document' },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#22201E] hover:bg-[#EFE8D8]/70"
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="mt-4 border-t border-[#D6CCB8] pt-4 flex flex-col gap-2">
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-lg bg-[#1B365D] px-4 py-2.5 text-sm font-semibold text-[#F6F1E7]"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Student Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 rounded-lg border border-[#D6CCB8] px-4 py-2.5 text-sm font-semibold text-[#22201E]"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg border border-[#D6CCB8] px-4 py-2.5 text-center text-sm font-semibold text-[#22201E]"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg bg-[#1B365D] px-4 py-2.5 text-center text-sm font-semibold text-[#F6F1E7]"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
