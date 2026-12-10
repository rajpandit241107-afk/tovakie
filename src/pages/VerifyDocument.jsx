import { useState } from 'react';
import {
  ShieldCheck,
  Search,
  CheckCircle2,
  AlertCircle,
  QrCode,
  Upload,
  FileCheck2,
  Award,
  Camera,
} from 'lucide-react';
import documentsData from '../data/documents.json';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

const TABS = [
  { id: 'certificate', label: 'Verify Certificate', icon: Award },
  { id: 'offer', label: 'Verify Offer Letter', icon: FileCheck2 },
  { id: 'qr', label: 'Verify Using QR / ID', icon: QrCode },
];

export default function VerifyDocument() {
  const [activeTab, setActiveTab] = useState('certificate');
  const [docId, setDocId] = useState('');
  const [result, setResult] = useState(null);
  const [qrFileName, setQrFileName] = useState('');
  const { showToast } = useToast();
  const { t } = useLanguage();

  const verifyId = (rawId, tab = activeTab) => {
    const normalized = rawId.trim().toUpperCase();
    if (!normalized) return;

    const match = documentsData.records.find((rec) => {
      if (rec.id !== normalized) return false;
      if (tab === 'certificate') return rec.type === 'certificate';
      if (tab === 'offer') return rec.type === 'offer';
      return true;
    });

    if (match) {
      setResult({ found: true, record: match });
    } else {
      setResult({ found: false, searchedId: normalized });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    verifyId(docId);
  };

  const handleTabSwitch = (tabId) => {
    setActiveTab(tabId);
    setResult(null);
    setDocId('');
    setQrFileName('');
  };

  const handleQrUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setQrFileName(file.name);
    const simulatedId = 'CERT-2026-001';
    setDocId(simulatedId);
    verifyId(simulatedId, 'qr');
    showToast(`QR code decoded from ${file.name} (${simulatedId})`, 'success');
  };

  const simulateCameraScan = () => {
    const simulatedId = 'OFFER-2026-101';
    setDocId(simulatedId);
    verifyId(simulatedId, 'qr');
    showToast(`QR scan complete! Verified ${simulatedId}.`, 'success');
  };

  const sampleIds =
    activeTab === 'certificate'
      ? ['TOV-AIML-2026-8942', 'CERT-2026-001', 'CERT-2026-002']
      : activeTab === 'offer'
      ? ['OFFER-2026-101', 'OFFER-2026-102']
      : ['TOV-AIML-2026-8942', 'CERT-2026-001', 'OFFER-2026-101', 'INVALID-999'];

  return (
    <div className="min-h-screen py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-[#4A6B53]/40 bg-[#4A6B53]/15 text-[#4A6B53]">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <h1 className="mt-4 font-heading text-3xl font-bold text-[#1F1E1D] sm:text-4xl">
            {t.pages.verifyTitle}
          </h1>
          <p className="mt-2 text-sm text-[#5C574F] sm:text-base">
            Instantly verify the authenticity of Tovakie certificates and partner internship offer letters.
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabSwitch(tab.id)}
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

        {/* Main Washi Card */}
        <div className="washi-card-elevated mt-6 rounded-xl p-6 sm:p-8">
          {activeTab === 'qr' && (
            <div className="mb-6 grid gap-4 sm:grid-cols-2">
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#B8AD96] bg-[#EFE8D8]/45 p-5 text-center hover:border-[#1B365D] transition-colors">
                <Upload className="h-6 w-6 text-[#1B365D]" />
                <span className="mt-2 text-xs font-bold text-[#22201E]">
                  {qrFileName ? `Uploaded: ${qrFileName}` : 'Upload QR Code Image'}
                </span>
                <span className="mt-0.5 text-[11px] text-[#5C574F]">
                  PNG, JPG, or PDF screenshot
                </span>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleQrUpload}
                  className="hidden"
                />
              </label>

              <button
                type="button"
                onClick={simulateCameraScan}
                className="flex flex-col items-center justify-center rounded-xl border border-[#D6CCB8] bg-[#F6F1E7] p-5 text-center hover:border-[#1B365D] transition-colors cursor-pointer"
              >
                <Camera className="h-6 w-6 text-[#C84B31]" />
                <span className="mt-2 text-xs font-bold text-[#22201E]">
                  Simulate QR Camera Scan
                </span>
                <span className="mt-0.5 text-[11px] text-[#5C574F]">
                  Demo instant scan with OFFER-2026-101
                </span>
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <label htmlFor="verify-doc-id" className="block text-xs font-bold uppercase tracking-wider text-[#5C574F]">
              {activeTab === 'certificate'
                ? 'Enter Certificate ID'
                : activeTab === 'offer'
                ? 'Enter Offer Letter ID'
                : 'Or Enter Document ID Manually'}
            </label>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-[#5C574F]" />
                <input
                  id="verify-doc-id"
                  type="text"
                  value={docId}
                  onChange={(e) => setDocId(e.target.value)}
                  placeholder={
                    activeTab === 'offer' ? 'e.g. OFFER-2026-101' : 'e.g. CERT-2026-001'
                  }
                  className="w-full rounded-lg border border-[#D6CCB8] bg-[#F6F1E7]/60 py-3 pl-10 pr-4 text-sm font-mono uppercase text-[#22201E] focus:border-[#1B365D] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-lg bg-[#B8332A] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#96261E] transition-colors cursor-pointer"
              >
                Verify Document
              </button>
            </div>
          </form>

          {/* Sample IDs Helper */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#5C574F]">Try sample IDs:</span>
            {sampleIds.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => {
                  setDocId(sample);
                  verifyId(sample);
                }}
                className="rounded-md border border-[#D6CCB8] bg-[#EFE8D8]/60 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#22201E] hover:border-[#1B365D] hover:text-[#1B365D] cursor-pointer"
              >
                {sample}
              </button>
            ))}
          </div>

          {/* Verification Result */}
          {result && (
            <div className="mt-6">
              {result.found ? (
                <div className="rounded-xl border border-[#4A6B53]/50 bg-[#4A6B53]/12 p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#4A6B53] text-[#F6F1E7]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="font-heading text-xl font-bold text-[#22201E]">
                        Verified Authentic Document
                      </h2>
                      <p className="text-xs font-medium text-[#4A6B53]">
                        ID: {result.record.id} &bull; {result.record.category}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-4 rounded-lg border border-[#D6CCB8] bg-[#FBF8F1] p-4 text-sm sm:grid-cols-2">
                    <div>
                      <p className="text-xs text-[#5C574F]">Student Name</p>
                      <p className="font-bold text-[#22201E]">{result.record.studentName}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#5C574F]">Status</p>
                      <p className="font-bold text-[#4A6B53]">{result.record.status}</p>
                    </div>
                    <div className="sm:col-span-2">
                      <p className="text-xs text-[#5C574F]">Domain / Program</p>
                      <p className="font-semibold text-[#22201E]">{result.record.domain}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#5C574F]">Issue Date</p>
                      <p className="font-semibold text-[#22201E]">{result.record.issueDate}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#5C574F]">Issued By</p>
                      <p className="font-semibold text-[#22201E]">{result.record.issuer}</p>
                    </div>
                  </div>

                  {result.record.type === 'certificate' && (
                    <div className="mt-5 overflow-hidden rounded-xl border border-[#D6CCB8] bg-[#FBF8F1] p-3">
                      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#5C574F]">
                        Official Certificate Record Preview
                      </p>
                      <img
                        src="/sample-certificate.jpg"
                        alt={`Verified certificate for ${result.record.studentName}`}
                        className="w-full rounded-lg border border-[#D6CCB8] object-cover"
                      />
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-start gap-3 rounded-xl border border-[#C84B31]/50 bg-[#C84B31]/10 p-5 text-[#22201E]">
                  <AlertCircle className="mt-0.5 h-6 w-6 shrink-0 text-[#C84B31]" />
                  <div>
                    <h2 className="font-heading text-lg font-bold text-[#C84B31]">Record Not Found</h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C574F]">
                      No authentic document matched ID{' '}
                      <span className="font-mono font-bold text-[#22201E]">&ldquo;{result.searchedId}&rdquo;</span>{' '}
                      under this category. Please double-check the ID or switch to &ldquo;Verify Using QR / ID&rdquo;.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
