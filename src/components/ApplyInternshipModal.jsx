import { useState, useEffect } from 'react';
import {
  X,
  Upload,
  Link as LinkIcon,
  CheckCircle2,
  Send,
  Briefcase,
  FileText,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function ApplyInternshipModal({ internship, isOpen, onClose }) {
  const { user, isAuthenticated, login, applyToInternship } = useAuth();
  const { showToast } = useToast();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [resumeLink, setResumeLink] = useState('');
  const [resumeFileName, setResumeFileName] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFullName(user?.name || '');
      setEmail(user?.email || '');
      setSubmitted(false);
      setErrors({});
    }
  }, [isOpen, user]);

  if (!isOpen || !internship) return null;

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setResumeFileName(file.name);
      if (errors.resume) setErrors((prev) => ({ ...prev, resume: undefined }));
    }
  };

  const validate = () => {
    const next = {};
    if (fullName.trim().length < 2) next.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!resumeLink.trim() && !resumeFileName) {
      next.resume = 'Provide a resume/portfolio link or upload a PDF resume.';
    }
    if (coverNote.trim().length < 20) {
      next.coverNote = 'Please write at least 20 characters explaining your fit.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!isAuthenticated) {
      login({ email: email.trim(), name: fullName.trim() });
    }
    applyToInternship(internship.id);
    setSubmitted(true);
    showToast(`Application submitted for ${internship.role}!`, 'success');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#22201E]/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
    >
      <div className="washi-card-elevated relative max-h-[90vh] w-full max-w-xl overflow-hidden rounded-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#D6CCB8] bg-[#EFE8D8]/70 px-6 py-4">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-lg ${internship.logoBg} text-xs font-bold text-[#F6F1E7]`}
            >
              {internship.initials}
            </div>
            <div>
              <h2 id="apply-modal-title" className="font-heading text-base font-bold text-[#22201E]">
                Apply for {internship.role}
              </h2>
              <p className="text-xs text-[#5C574F]">
                {internship.company} &bull; {internship.mode} &bull; {internship.stipend}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#5C574F] hover:bg-[#D6CCB8]/40 hover:text-[#22201E] cursor-pointer"
            aria-label="Close application modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[75vh] overflow-y-auto px-6 py-6">
          {submitted ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-[#4A6B53]/30 bg-[#4A6B53]/15 text-[#4A6B53]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="mt-4 font-heading text-xl font-bold text-[#22201E]">
                Application Submitted!
              </h3>
              <p className="mt-2 text-sm text-[#5C574F]">
                Your application for <span className="font-semibold text-[#22201E]">{internship.role}</span> at{' '}
                <span className="font-semibold text-[#22201E]">{internship.company}</span> has been received.
              </p>
              <div className="mt-5 rounded-lg border border-[#D6CCB8] bg-[#EFE8D8]/50 p-4 text-left text-xs text-[#5C574F] space-y-1">
                <p className="flex items-center gap-1.5 font-semibold text-[#22201E]">
                  <Briefcase className="h-3.5 w-3.5 text-[#1B365D]" />
                  Application Summary
                </p>
                <p>Applicant: {fullName} ({email})</p>
                <p>Resume: {resumeFileName || resumeLink}</p>
                <p>Status: Under Recruiter Review</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 w-full rounded-lg bg-[#1B365D] px-5 py-3 text-sm font-semibold text-[#F6F1E7] hover:bg-[#C84B31] cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="app-name" className="block text-xs font-semibold text-[#22201E]">
                    Full Name
                  </label>
                  <input
                    id="app-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Aarav Sharma"
                    className="mt-1 w-full rounded-lg border border-[#D6CCB8] bg-[#F6F1E7]/50 px-3.5 py-2.5 text-sm text-[#22201E] focus:border-[#1B365D] focus:outline-none"
                  />
                  {errors.fullName && <p className="mt-1 text-xs text-[#C84B31]">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="app-email" className="block text-xs font-semibold text-[#22201E]">
                    Email Address
                  </label>
                  <input
                    id="app-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="aarav@college.edu"
                    className="mt-1 w-full rounded-lg border border-[#D6CCB8] bg-[#F6F1E7]/50 px-3.5 py-2.5 text-sm text-[#22201E] focus:border-[#1B365D] focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-[#C84B31]">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="app-phone" className="block text-xs font-semibold text-[#22201E]">
                  Phone / GitHub / LinkedIn <span className="font-normal text-[#5C574F]">(Optional)</span>
                </label>
                <input
                  id="app-phone"
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210 or github.com/username"
                  className="mt-1 w-full rounded-lg border border-[#D6CCB8] bg-[#F6F1E7]/50 px-3.5 py-2.5 text-sm text-[#22201E] focus:border-[#1B365D] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#22201E]">
                  Resume (Link or PDF Upload)
                </label>
                <div className="mt-1.5 space-y-2.5">
                  <div className="relative">
                    <LinkIcon className="absolute left-3.5 top-3 h-4 w-4 text-[#5C574F]" />
                    <input
                      type="url"
                      value={resumeLink}
                      onChange={(e) => {
                        setResumeLink(e.target.value);
                        if (errors.resume) setErrors((p) => ({ ...p, resume: undefined }));
                      }}
                      placeholder="https://drive.google.com/your-resume.pdf"
                      className="w-full rounded-lg border border-[#D6CCB8] bg-[#F6F1E7]/50 py-2.5 pl-10 pr-3.5 text-sm text-[#22201E] focus:border-[#1B365D] focus:outline-none"
                    />
                  </div>

                  <label className="flex cursor-pointer items-center justify-between rounded-lg border border-dashed border-[#B8AD96] bg-[#EFE8D8]/40 px-4 py-3 text-xs text-[#5C574F] hover:border-[#1B365D] transition-colors">
                    <span className="flex items-center gap-2 font-medium">
                      {resumeFileName ? (
                        <>
                          <FileText className="h-4 w-4 text-[#4A6B53]" />
                          <span className="text-[#4A6B53] font-semibold">{resumeFileName}</span>
                        </>
                      ) : (
                        <>
                          <Upload className="h-4 w-4 text-[#1B365D]" />
                          <span>Or upload resume file (PDF, DOCX)</span>
                        </>
                      )}
                    </span>
                    <span className="rounded-md border border-[#D6CCB8] bg-[#FBF8F1] px-2.5 py-1 text-[11px] font-semibold text-[#22201E]">
                      Browse
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                </div>
                {errors.resume && <p className="mt-1 text-xs text-[#C84B31]">{errors.resume}</p>}
              </div>

              <div>
                <label htmlFor="app-cover" className="block text-xs font-semibold text-[#22201E]">
                  Cover Note — Why should we hire you?
                </label>
                <textarea
                  id="app-cover"
                  rows={4}
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  placeholder="Highlight relevant projects, coursework, and your availability..."
                  className="mt-1 w-full rounded-lg border border-[#D6CCB8] bg-[#F6F1E7]/50 px-3.5 py-2.5 text-sm text-[#22201E] focus:border-[#1B365D] focus:outline-none"
                />
                {errors.coverNote && <p className="mt-1 text-xs text-[#C84B31]">{errors.coverNote}</p>}
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-[#D6CCB8] px-4 py-2.5 text-sm font-semibold text-[#5C574F] hover:bg-[#EFE8D8] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1B365D] px-5 py-2.5 text-sm font-semibold text-[#F6F1E7] hover:bg-[#C84B31] transition-colors cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  Submit Application
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
