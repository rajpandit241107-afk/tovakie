import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  BadgeCheck,
  Download,
  Printer,
  ShieldCheck,
  GraduationCap,
  X,
} from 'lucide-react';
import documentsData from '../data/documents.json';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

function downloadCertificatePng(cert) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 840;
  const ctx = canvas.getContext('2d');

  // Warm Washi Paper Background
  ctx.fillStyle = '#F6F1E7';
  ctx.fillRect(0, 0, 1200, 840);

  // Outer Aizome Indigo Border
  ctx.strokeStyle = '#1B365D';
  ctx.lineWidth = 18;
  ctx.strokeRect(28, 28, 1144, 784);

  // Inner Terracotta Border
  ctx.strokeStyle = '#C84B31';
  ctx.lineWidth = 3;
  ctx.strokeRect(48, 48, 1104, 744);

  // Header
  ctx.fillStyle = '#1B365D';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('TOVAKIE CAREERS & SKILLS', 600, 130);

  ctx.fillStyle = '#5C574F';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText(cert.category.toUpperCase(), 600, 180);

  ctx.fillStyle = '#22201E';
  ctx.font = 'bold 48px Georgia, serif';
  ctx.fillText('Certificate of Achievement', 600, 260);

  ctx.fillStyle = '#5C574F';
  ctx.font = '24px sans-serif';
  ctx.fillText('This credential is proudly awarded to', 600, 340);

  // Student Name
  ctx.fillStyle = '#C84B31';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.fillText(cert.studentName, 600, 420);

  // Domain / Program
  ctx.fillStyle = '#5C574F';
  ctx.font = '24px sans-serif';
  ctx.fillText('for successfully completing', 600, 485);

  ctx.fillStyle = '#22201E';
  ctx.font = 'bold 28px Georgia, serif';
  ctx.fillText(cert.domain, 600, 540);

  // Footer Metadata
  ctx.fillStyle = '#5C574F';
  ctx.font = '20px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`Issued On: ${cert.issueDate}`, 110, 710);
  ctx.fillText(`Issuer: ${cert.issuer}`, 110, 745);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#4A6B53';
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText(`VERIFIED ID: ${cert.id}`, 1090, 710);
  ctx.fillStyle = '#5C574F';
  ctx.font = '18px sans-serif';
  ctx.fillText('Verify at tovakie.com/verify', 1090, 745);

  const link = document.createElement('a');
  link.download = `${cert.id}-${cert.studentName.replace(/\s+/g, '_')}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

const ACCENT_MAP = {
  course: 'from-[#1B365D] to-[#132644]',
  internship: 'from-[#4A6B53] to-[#344E3B]',
  assessment: 'from-[#8F3420] to-[#C84B31]',
};

export default function Certificates() {
  const { user, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const { t } = useLanguage();
  const [previewCert, setPreviewCert] = useState(null);

  const certificateRecords = documentsData.records.filter(
    (r) => r.type === 'certificate'
  );

  const handleDownload = (cert) => {
    downloadCertificatePng(cert);
    showToast(`Downloaded certificate ${cert.id} as PNG!`, 'success');
  };

  return (
    <div className="min-h-screen py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center print:hidden">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#D6CCB8] bg-[#FBF8F1] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#4A6B53]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Tamper-Proof Credentials
          </span>
          <h1 className="mt-4 font-heading text-3xl font-bold text-[#1F1E1D] sm:text-5xl">
            {t.pages.certificatesTitle}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#5C574F] sm:text-base">
            Every Tovakie certificate carries a unique Credential ID stamped with our digital
            Hanko seal so employers can validate it in seconds.
          </p>
        </div>

        {/* 3 Certificate Types Showcase */}
        <section className="mt-12 grid gap-6 lg:grid-cols-3 print:hidden">
          {documentsData.certificateTypes.map((item) => (
            <article
              key={item.id}
              className="washi-card flex flex-col justify-between overflow-hidden rounded-xl"
            >
              {item.id === 'course' ? (
                <div className="border-b border-[#D6CCB8] bg-[#EFE8D8]/60 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#1B365D]">
                      Official Course Template
                    </span>
                    <span className="hanko-stamp rounded-[3px] px-1.5 py-0.5 text-[9px] font-bold">
                      {item.badge}
                    </span>
                  </div>
                  <img
                    src="/sample-certificate.jpg"
                    alt="Official Indo-Japan Technology Collaboration Program Certificate"
                    className="w-full h-44 rounded-lg border border-[#D6CCB8] object-cover shadow-sm"
                  />
                </div>
              ) : (
                <div className={`bg-gradient-to-br ${ACCENT_MAP[item.id] || 'from-[#1B365D] to-[#132644]'} p-6 text-[#F6F1E7]`}>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EFE8D8]">
                      <GraduationCap className="h-4 w-4" />
                      Tovakie
                    </span>
                    <span className="rounded-md border border-white/25 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold">
                      {item.badge}
                    </span>
                  </div>

                  <div className="mt-6 rounded-lg border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
                    <p className="text-[10px] uppercase tracking-wider text-[#EFE8D8]/80">
                      Sample Credential
                    </p>
                    <p className="mt-1 font-heading text-lg font-bold">
                      {item.sampleHolder}
                    </p>
                    <p className="mt-0.5 text-xs text-[#EFE8D8]">{item.sampleTitle}</p>
                    <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-2 text-[11px] text-[#EFE8D8]/85">
                      <span>ID: {item.sampleId}</span>
                      <span>{item.sampleDate}</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="p-6">
                <h2 className="font-heading text-xl font-bold text-[#22201E]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5C574F]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </section>

        {/* Student Portal: Download Certificates */}
        <section className="washi-card-elevated mt-14 rounded-xl p-6 sm:p-8 print:hidden">
          <div className="flex flex-col justify-between gap-4 border-b border-[#D6CCB8] pb-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#22201E]">
                Download Your Earned Certificates
              </h2>
              <p className="mt-1 text-sm text-[#5C574F]">
                {isAuthenticated
                  ? `Showing earned & demo credentials for ${user.name} (${user.id}).`
                  : 'Viewing demo student credentials. Sign in to sync your personal profile.'}
              </p>
            </div>
            <Link
              to="/verify"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#4A6B53]/40 bg-[#4A6B53]/15 px-4 py-2.5 text-xs font-bold text-[#4A6B53] hover:bg-[#4A6B53]/25"
            >
              <BadgeCheck className="h-4 w-4" />
              Verify Any Credential
            </Link>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {certificateRecords.map((cert) => (
              <div
                key={cert.id}
                className="flex flex-col justify-between rounded-xl border border-[#D6CCB8] bg-[#EFE8D8]/45 p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-[#1B365D]/20 bg-[#1B365D]/10 px-2.5 py-1 text-xs font-semibold text-[#1B365D]">
                      {cert.category}
                    </span>
                    <span className="text-[11px] font-mono font-semibold text-[#4A6B53]">
                      {cert.id}
                    </span>
                  </div>
                  {cert.category === 'Course Certificate' && (
                    <img
                      src="/sample-certificate.jpg"
                      alt={`Certificate preview for ${cert.id}`}
                      className="mt-3 h-32 w-full rounded-lg border border-[#D6CCB8] object-cover"
                    />
                  )}
                  <h3 className="mt-3 font-heading text-lg font-bold text-[#22201E]">
                    {cert.domain}
                  </h3>
                  <p className="mt-1 text-xs text-[#5C574F]">
                    Holder: <span className="font-semibold text-[#22201E]">{cert.studentName}</span>
                  </p>
                  <p className="text-xs text-[#5C574F]">Issued: {cert.issueDate}</p>
                </div>

                <div className="mt-5 flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleDownload(cert)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#B8332A] px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-[#96261E] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D6CCB8] bg-[#FBF8F1] px-3.5 py-2.5 text-xs font-semibold text-[#22201E] hover:bg-[#EFE8D8] cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Print
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Printable Certificate Modal */}
      {previewCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#22201E]/60 p-4 backdrop-blur-sm print:static print:bg-white print:p-0"
          role="dialog"
          aria-modal="true"
        >
          <div className="washi-card-elevated w-full max-w-3xl overflow-hidden rounded-xl print:border-0 print:shadow-none">
            <div className="flex items-center justify-between border-b border-[#D6CCB8] bg-[#EFE8D8]/70 px-6 py-3 print:hidden">
              <span className="text-sm font-bold text-[#22201E]">
                Certificate Preview — {previewCert.id}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#1B365D] px-3.5 py-1.5 text-xs font-semibold text-[#F6F1E7] hover:bg-[#C84B31] cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  className="rounded-lg p-1.5 text-[#5C574F] hover:bg-[#D6CCB8]/40 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-10">
              <div className="border-8 border-[#1B365D] bg-[#F6F1E7] p-8 text-center">
                <div className="border-2 border-[#C84B31] p-6 sm:p-10">
                  <div className="inline-flex items-center gap-2 text-[#1B365D]">
                    <Award className="h-7 w-7" />
                    <span className="font-heading text-xl font-bold tracking-wide">
                      TOVAKIE CAREERS &amp; SKILLS
                    </span>
                  </div>
                  <p className="mt-4 text-xs font-bold uppercase tracking-widest text-[#5C574F]">
                    {previewCert.category}
                  </p>
                  <h2 className="mt-2 font-heading text-3xl font-bold text-[#22201E]">
                    Certificate of Achievement
                  </h2>
                  <p className="mt-4 text-sm text-[#5C574F]">
                    This credential is proudly awarded to
                  </p>
                  <p className="mt-2 font-heading text-3xl font-bold text-[#C84B31]">
                    {previewCert.studentName}
                  </p>
                  <p className="mt-3 text-sm text-[#5C574F]">
                    for successfully completing
                  </p>
                  <p className="mt-1 font-heading text-lg font-bold text-[#22201E]">
                    {previewCert.domain}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#D6CCB8] pt-5 text-xs text-[#5C574F]">
                    <span>Issued: {previewCert.issueDate}</span>
                    <span className="font-mono font-bold text-[#4A6B53]">
                      VERIFIED ID: {previewCert.id}
                    </span>
                    <span>Issuer: {previewCert.issuer}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
