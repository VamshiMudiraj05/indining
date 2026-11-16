import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, CheckCircle2, AlertCircle, Building2, User, Mail, Phone, MessageSquare, Briefcase, ExternalLink } from 'lucide-react';

export default function ContactForm() {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get('type') || 'corporate';

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    enquiryType: initialType === 'partner' ? 'partnership' : initialType === 'educational' ? 'educational' : 'corporate',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState(null); // 'validated' | 'error' | null
  const [validatedPayload, setValidatedPayload] = useState(null);

  useEffect(() => {
    const type = searchParams.get('type');
    if (type) {
      if (type === 'partner') setFormData(prev => ({ ...prev, enquiryType: 'partnership' }));
      else if (type === 'educational') setFormData(prev => ({ ...prev, enquiryType: 'educational' }));
      else if (type === 'corporate') setFormData(prev => ({ ...prev, enquiryType: 'corporate' }));
    }
  }, [searchParams]);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) {
      errs.name = 'Full name is required';
    } else if (formData.name.trim().length < 2) {
      errs.name = 'Please enter a valid name';
    }

    if (!formData.company.trim()) {
      errs.company = 'Company or Institution name is required';
    }

    if (!formData.email.trim()) {
      errs.email = 'Official work email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email address';
    }

    if (!formData.phone.trim()) {
      errs.phone = 'Contact phone number is required';
    } else if (!/^[+0-9\s-]{7,18}$/.test(formData.phone.trim())) {
      errs.phone = 'Please provide a valid phone number (min 7 digits)';
    }

    if (!formData.message.trim()) {
      errs.message = 'Please provide brief details about your dining requirements';
    } else if (formData.message.trim().length < 15) {
      errs.message = 'Please provide at least 15 characters describing your requirements';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setFormStatus(null);

    // Simulate validation pass and show transparent status
    setTimeout(() => {
      setIsSubmitting(false);
      setValidatedPayload({ ...formData, timestamp: new Date().toISOString() });
      setFormStatus('validated');
    }, 600);
  };

  const handleOpenMailClient = () => {
    const subject = encodeURIComponent(`[InDining & Co. Inquiry] ${formData.enquiryType.toUpperCase()} - ${formData.company}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Company/Institution: ${formData.company}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Enquiry Type: ${formData.enquiryType}\n\n` +
      `Requirements / Message:\n${formData.message}`
    );
    window.location.href = `mailto:partnerships@indining.co?subject=${subject}&body=${body}`;
  };

  return (
    <div className="bg-[#181818] border border-[#35221a] rounded-3xl p-6 sm:p-12 shadow-2xl relative overflow-hidden">
      {/* Subtle Delta Yellow accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ffd300] via-[#cd3905] to-[#ffd300]" />

      <div className="mb-10">
        <div className="flex items-center gap-2.5 mb-2">
          <span className="tag-flag-red px-2.5 py-0.5 rounded text-[10px]">
            Direct RFP
          </span>
          <span className="text-xs uppercase tracking-widest font-feature text-[#ffd300] font-bold">
            Consultation Desk
          </span>
        </div>
        <h3 className="text-3xl sm:text-4xl font-headline text-[#fcf3ed] mb-2">
          Request an Institutional Consultation
        </h3>
        <p className="text-sm text-[#edd1bd]/80 font-light">
          Our dining operations team reviews inquiries and prepares tailored cafeteria management proposals.
        </p>
      </div>

      {formStatus === 'validated' ? (
        <div className="bg-[#120a06] border border-[#ffd300]/60 rounded-2xl p-6 sm:p-8 animate-in fade-in duration-300">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="w-8 h-8 text-[#ffd300] shrink-0 mt-0.5" />
            <div className="space-y-4">
              <h4 className="text-2xl font-headline text-[#fcf3ed]">
                Inquiry Details Validated Successfully
              </h4>
              <p className="text-sm text-[#edd1bd] leading-relaxed font-light">
                Your inquiry has passed all validation checks. Since this is a production frontend build without a connected backend server or external API gateway, your inquiry is pre-packaged below.
              </p>

              <div className="bg-[#181818] border border-[#35221a] rounded-xl p-5 text-xs font-mono text-[#edd1bd] space-y-2">
                <div><strong className="text-[#ffd300]">Institution:</strong> {validatedPayload?.company}</div>
                <div><strong className="text-[#ffd300]">Contact Person:</strong> {validatedPayload?.name} ({validatedPayload?.email})</div>
                <div><strong className="text-[#ffd300]">Category:</strong> {validatedPayload?.enquiryType}</div>
                <div><strong className="text-[#ffd300]">Direct Phone:</strong> {validatedPayload?.phone}</div>
                <div className="pt-2 border-t border-[#35221a] text-[#e3c1ad]">
                  <strong>Message:</strong> {validatedPayload?.message}
                </div>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleOpenMailClient}
                  className="btn-delta-yellow inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs shadow-lg cursor-pointer"
                >
                  <span>Dispatch via Corporate Email</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => setFormStatus(null)}
                  className="inline-flex items-center gap-2 border border-[#35221a] hover:border-[#edd1bd] text-[#edd1bd] px-6 py-3.5 rounded-full text-xs font-feature font-bold uppercase tracking-wider transition-all cursor-pointer"
                >
                  Edit Information
                </button>
              </div>

              <p className="text-xs text-[#e3c1ad]/70 italic pt-1">
                Notice: In a deployed production setup, this form transmits directly to your CRM webhook or institutional ticketing endpoint.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {/* Row 1: Name and Company */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-xs uppercase tracking-wider font-bold text-[#edd1bd] mb-2 font-feature">
                Your Full Name <span className="text-[#ffd300]">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#e3c1ad]/60">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Vikram Sharma"
                  className={`w-full bg-[#231b16] border ${
                    errors.name ? 'border-[#e70025]' : 'border-[#35221a] focus:border-[#ffd300]'
                  } rounded-xl pl-10 pr-4 py-3.5 text-sm text-[#fcf3ed] placeholder-[#e3c1ad]/40 focus:outline-none transition-colors`}
                />
              </div>
              {errors.name && <p className="text-xs text-[#e70025] mt-1.5">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="company" className="block text-xs uppercase tracking-wider font-bold text-[#edd1bd] mb-2 font-feature">
                Company / University Name <span className="text-[#ffd300]">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#e3c1ad]/60">
                  <Building2 className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="e.g. Nexus Cyber Park / Apex University"
                  className={`w-full bg-[#231b16] border ${
                    errors.company ? 'border-[#e70025]' : 'border-[#35221a] focus:border-[#ffd300]'
                  } rounded-xl pl-10 pr-4 py-3.5 text-sm text-[#fcf3ed] placeholder-[#e3c1ad]/40 focus:outline-none transition-colors`}
                />
              </div>
              {errors.company && <p className="text-xs text-[#e70025] mt-1.5">{errors.company}</p>}
            </div>
          </div>

          {/* Row 2: Email and Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="email" className="block text-xs uppercase tracking-wider font-bold text-[#edd1bd] mb-2 font-feature">
                Work / Institutional Email <span className="text-[#ffd300]">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#e3c1ad]/60">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@company.com"
                  className={`w-full bg-[#231b16] border ${
                    errors.email ? 'border-[#e70025]' : 'border-[#35221a] focus:border-[#ffd300]'
                  } rounded-xl pl-10 pr-4 py-3.5 text-sm text-[#fcf3ed] placeholder-[#e3c1ad]/40 focus:outline-none transition-colors`}
                />
              </div>
              {errors.email && <p className="text-xs text-[#e70025] mt-1.5">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="phone" className="block text-xs uppercase tracking-wider font-bold text-[#edd1bd] mb-2 font-feature">
                Phone Number <span className="text-[#ffd300]">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#e3c1ad]/60">
                  <Phone className="w-4 h-4" />
                </div>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className={`w-full bg-[#231b16] border ${
                    errors.phone ? 'border-[#e70025]' : 'border-[#35221a] focus:border-[#ffd300]'
                  } rounded-xl pl-10 pr-4 py-3.5 text-sm text-[#fcf3ed] placeholder-[#e3c1ad]/40 focus:outline-none transition-colors`}
                />
              </div>
              {errors.phone && <p className="text-xs text-[#e70025] mt-1.5">{errors.phone}</p>}
            </div>
          </div>

          {/* Row 3: Enquiry Type */}
          <div>
            <label htmlFor="enquiryType" className="block text-xs uppercase tracking-wider font-bold text-[#edd1bd] mb-2 font-feature">
              Enquiry Type <span className="text-[#ffd300]">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#e3c1ad]/60">
                <Briefcase className="w-4 h-4" />
              </div>
              <select
                id="enquiryType"
                name="enquiryType"
                value={formData.enquiryType}
                onChange={handleChange}
                className="w-full bg-[#231b16] border border-[#35221a] focus:border-[#ffd300] rounded-xl pl-10 pr-4 py-3.5 text-sm text-[#fcf3ed] focus:outline-none transition-colors appearance-none cursor-pointer"
              >
                <option value="corporate">Corporate Office / IT Park Dining</option>
                <option value="educational">University / College Campus Dining</option>
                <option value="foodcourt">Centralized Food Court Management</option>
                <option value="partnership">Food Brand / Vendor Onboarding Partnership</option>
                <option value="audit">Food Hygiene & Operations Audit</option>
                <option value="other">General Hospitality Inquiry</option>
              </select>
            </div>
          </div>

          {/* Row 4: Message */}
          <div>
            <label htmlFor="message" className="block text-xs uppercase tracking-wider font-bold text-[#edd1bd] mb-2 font-feature">
              Dining Space Requirements / Scope <span className="text-[#ffd300]">*</span>
            </label>
            <div className="relative">
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Please describe your facility: approximate daily head count, current dining setup, target timeline, or special requirements (e.g. 1,200 daily tech campus meals, 24/7 night café, multi-brand food court)..."
                className={`w-full bg-[#231b16] border ${
                  errors.message ? 'border-[#e70025]' : 'border-[#35221a] focus:border-[#ffd300]'
                } rounded-xl p-4 text-sm text-[#fcf3ed] placeholder-[#e3c1ad]/40 focus:outline-none transition-colors`}
              />
            </div>
            {errors.message && <p className="text-xs text-[#e70025] mt-1.5">{errors.message}</p>}
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-xs text-[#e3c1ad]/70 font-light">
              Strict privacy: Your contact information is never shared with third parties.
            </p>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-delta-yellow inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-xs shadow-lg cursor-pointer"
            >
              <span>{isSubmitting ? 'Validating...' : 'Submit Institutional Inquiry'}</span>
              <Send className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
