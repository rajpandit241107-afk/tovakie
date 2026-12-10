import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  HelpCircle,
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

const INITIAL_FORM = {
  name: '',
  email: '',
  topic: 'Internship Support',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();
  const { t } = useLanguage();

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      nextErrors.message = 'Please enter a message of at least 15 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    showToast('Your message has been sent! Our support team will reply within 24 hours.', 'success');
    setForm(INITIAL_FORM);
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitted) setSubmitted(false);
  };

  return (
    <div className="py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-md border border-[#D6CCB8] bg-[#FBF8F1] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#C84B31]">
            Contact Us
          </span>
          <h1 className="mt-3 font-heading text-3xl font-bold text-[#1F1E1D] sm:text-4xl">
            {t.pages.contactTitle}
          </h1>
          <p className="mt-3 text-sm text-[#5C574F] sm:text-base">
            Have questions about internships, course enrollments, or document verification?
            Reach out and our student success team will get back to you promptly.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          {/* Contact Info & Support Hours */}
          <div className="space-y-6 lg:col-span-2">
            <div className="washi-card rounded-xl p-6">
              <h2 className="font-heading text-xl font-bold text-[#22201E]">
                Direct Channels
              </h2>
              <div className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D6CCB8] bg-[#EFE8D8] text-[#1B365D]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#22201E]">Email Support</p>
                    <p className="text-[#5C574F]">support@tovakie.com</p>
                    <p className="text-xs text-[#5C574F]/80">Hiring partners: partners@tovakie.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D6CCB8] bg-[#EFE8D8] text-[#4A6B53]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#22201E]">Phone Helpline</p>
                    <p className="text-[#5C574F]">+91 80 4123 8900</p>
                    <p className="text-xs text-[#5C574F]/80">Toll-free for registered students</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D6CCB8] bg-[#EFE8D8] text-[#C84B31]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#22201E]">Bengaluru HQ</p>
                    <p className="text-[#5C574F]">
                      4th Floor, Horizon Tech Park, 100 Feet Road, Indiranagar, Bengaluru 560038
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="washi-card rounded-xl p-6">
              <div className="flex items-center gap-2.5">
                <Clock className="h-5 w-5 text-[#1B365D]" />
                <h2 className="font-heading text-xl font-bold text-[#22201E]">
                  Support Hours &amp; Quick FAQ
                </h2>
              </div>
              <div className="mt-4 space-y-2 text-sm text-[#5C574F]">
                <div className="flex justify-between">
                  <span>Monday – Friday</span>
                  <span className="font-semibold text-[#22201E]">9:00 AM – 7:00 PM IST</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-semibold text-[#22201E]">10:00 AM – 4:00 PM IST</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-[#5C574F]/70">Email Only</span>
                </div>
              </div>

              <div className="mt-5 rounded-lg border border-[#D6CCB8] bg-[#EFE8D8]/60 p-4 text-xs text-[#5C574F]">
                <p className="flex items-center gap-1.5 font-semibold text-[#22201E]">
                  <HelpCircle className="h-4 w-4 text-[#C84B31]" />
                  Need faster answers?
                </p>
                <p className="mt-1 leading-relaxed">
                  Average email response time is under 4 business hours. For certificate checks,
                  use our instant Verify Document tool.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="washi-card-elevated rounded-xl p-6 sm:p-8 lg:col-span-3">
            <h2 className="font-heading text-2xl font-bold text-[#22201E]">
              Send Us a Message
            </h2>
            <p className="mt-1 text-sm text-[#5C574F]">
              Fill out the form below and we&apos;ll respond to your email.
            </p>

            {submitted && (
              <div className="mt-5 flex items-center gap-3 rounded-lg border border-[#4A6B53]/40 bg-[#4A6B53]/15 p-4 text-sm font-medium text-[#22201E]">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#4A6B53]" />
                <span>
                  Thank you for reaching out! Ticket #TVK-{Math.floor(1000 + Math.random() * 9000)} has been created.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-semibold text-[#22201E]">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Ananya Sharma"
                    className={`mt-1.5 w-full rounded-lg border bg-[#F6F1E7]/50 px-4 py-2.5 text-sm text-[#22201E] focus:outline-none ${
                      errors.name ? 'border-[#C84B31]' : 'border-[#D6CCB8] focus:border-[#1B365D]'
                    }`}
                  />
                  {errors.name && <p className="mt-1 text-xs text-[#C84B31]">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-semibold text-[#22201E]">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="ananya@college.edu"
                    className={`mt-1.5 w-full rounded-lg border bg-[#F6F1E7]/50 px-4 py-2.5 text-sm text-[#22201E] focus:outline-none ${
                      errors.email ? 'border-[#C84B31]' : 'border-[#D6CCB8] focus:border-[#1B365D]'
                    }`}
                  />
                  {errors.email && <p className="mt-1 text-xs text-[#C84B31]">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-sm font-semibold text-[#22201E]">
                  Inquiry Topic
                </label>
                <select
                  id="contact-topic"
                  value={form.topic}
                  onChange={(e) => handleChange('topic', e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#D6CCB8] bg-[#F6F1E7]/50 px-4 py-2.5 text-sm text-[#22201E] focus:border-[#1B365D] focus:outline-none"
                >
                  <option>Internship Support</option>
                  <option>Course Enrollment &amp; Billing</option>
                  <option>Certificate Verification</option>
                  <option>Employer / Campus Partnership</option>
                  <option>General Feedback</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-semibold text-[#22201E]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Tell us how we can help..."
                  className={`mt-1.5 w-full rounded-lg border bg-[#F6F1E7]/50 px-4 py-2.5 text-sm text-[#22201E] focus:outline-none ${
                    errors.message ? 'border-[#C84B31]' : 'border-[#D6CCB8] focus:border-[#1B365D]'
                  }`}
                />
                {errors.message && <p className="mt-1 text-xs text-[#C84B31]">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#B8332A] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#96261E] cursor-pointer sm:w-auto"
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
