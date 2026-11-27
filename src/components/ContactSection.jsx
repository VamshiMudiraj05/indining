import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, ExternalLink } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './SocialIcons';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name';
    if (!formData.organization.trim()) errs.organization = 'Please enter your company or college';
    if (!formData.email.trim()) {
      errs.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) {
      errs.message = 'Please provide a brief message';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleOpenEmail = () => {
    const subject = encodeURIComponent(`InDining & Co. Inquiry - ${formData.organization}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Organization: ${formData.organization}\n` +
      `Email: ${formData.email}\n\n` +
      `Message:\n${formData.message}`
    );
    window.location.href = `mailto:vmudiraj230@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#231B16] relative">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest font-feature text-[#FFD300] font-bold">
            Get in Touch
          </span>
          <h2 className="text-3xl sm:text-5xl font-headline text-[#FCF3ED] leading-tight">
            Contact Us.
          </h2>
          <p className="text-base text-[#EDD1BD]/85 font-light">
            Reach out directly for institutional dining inquiries, cafeteria management partnerships, or general questions.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left: Essential Contact Details (Col 1-5) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="card-clean rounded-3xl p-6 sm:p-8 bg-[#181818] border border-[#35221A] space-y-6">
              <h3 className="text-xl font-headline text-[#FCF3ED]">
                Official Contact Information
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#231B16] border border-[#35221A] flex items-center justify-center text-[#FFD300] shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider font-feature font-bold text-[#FFD300] block mb-0.5">
                      Email Address
                    </span>
                    <a href="mailto:vmudiraj230@gmail.com" className="text-xs sm:text-sm text-[#FCF3ED] hover:text-[#FFD300] transition-colors block">
                      vmudiraj230@gmail.com
                    </a>
                    <a href="mailto:partnerships@indining.co" className="text-xs text-[#EDD1BD]/70 hover:text-[#FFD300] transition-colors block">
                      partnerships@indining.co
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#231B16] border border-[#35221A] flex items-center justify-center text-[#FFD300] shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider font-feature font-bold text-[#FFD300] block mb-0.5">
                      Phone Number
                    </span>
                    <a href="tel:+918247593561" className="text-xs sm:text-sm text-[#FCF3ED] hover:text-[#FFD300] transition-colors">
                      +91-8247593561
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#231B16] border border-[#35221A] flex items-center justify-center text-[#FFD300] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider font-feature font-bold text-[#FFD300] block mb-0.5">
                      Office Address
                    </span>
                    <p className="text-xs sm:text-sm text-[#EDD1BD]/85 leading-relaxed font-light">
                      Financial District, Gachibowli, Hyderabad, Telangana 500032, India
                    </p>
                  </div>
                </div>
              </div>

              {/* Social / Professional Links */}
              <div className="pt-4 border-t border-[#35221A] flex items-center justify-between">
                <span className="text-xs font-feature text-[#EDD1BD]/70">Social & Professional:</span>
                <div className="flex items-center gap-2.5">
                  <a
                    href="https://www.linkedin.com/in/vamshi05/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg bg-[#231B16] border border-[#35221A] hover:border-[#FFD300] text-[#EDD1BD] hover:text-[#FFD300] flex items-center justify-center transition-colors"
                    aria-label="LinkedIn profile"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                  <a
                    href="https://github.com/VamshiMudiraj05"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg bg-[#231B16] border border-[#35221A] hover:border-[#FFD300] text-[#EDD1BD] hover:text-[#FFD300] flex items-center justify-center transition-colors"
                    aria-label="GitHub repository"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Simple Contact Form (Col 6-12) */}
          <div className="lg:col-span-7">
            <div className="card-clean rounded-3xl p-6 sm:p-10 bg-[#181818] border border-[#35221A]">
              <h3 className="text-2xl font-headline text-[#FCF3ED] mb-2">
                Send Us a Message
              </h3>
              <p className="text-xs sm:text-sm text-[#EDD1BD]/75 font-light mb-6">
                Fill in the basic details below to connect with our operations desk.
              </p>

              {submitted ? (
                <div className="bg-[#231B16] border border-[#FFD300]/50 rounded-2xl p-6 space-y-4 animate-in fade-in duration-300">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#FFD300] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-lg font-headline text-[#FCF3ED]">
                        Information Validated
                      </h4>
                      <p className="text-xs sm:text-sm text-[#EDD1BD]/85 font-light leading-relaxed mt-1">
                        Thank you, {formData.name}. You can send this inquiry directly via your email client using the button below.
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleOpenEmail}
                      className="btn-delta-yellow inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs shadow-md cursor-pointer"
                    >
                      <span>Send Email Now</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="border border-[#35221A] hover:border-[#EDD1BD] text-[#EDD1BD] px-5 py-3 rounded-full text-xs font-feature font-bold uppercase transition-all cursor-pointer"
                    >
                      Edit Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs uppercase tracking-wider font-feature font-bold text-[#EDD1BD] mb-1.5">
                        Your Name <span className="text-[#FFD300]">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Vikram Sharma"
                        className={`w-full bg-[#231B16] border ${
                          errors.name ? 'border-[#E70025]' : 'border-[#35221A] focus:border-[#FFD300]'
                        } rounded-xl px-4 py-3 text-sm text-[#FCF3ED] placeholder-[#E3C1AD]/40 focus:outline-none transition-colors`}
                      />
                      {errors.name && <p className="text-xs text-[#E70025] mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="organization" className="block text-xs uppercase tracking-wider font-feature font-bold text-[#EDD1BD] mb-1.5">
                        Organization / College <span className="text-[#FFD300]">*</span>
                      </label>
                      <input
                        type="text"
                        id="organization"
                        name="organization"
                        value={formData.organization}
                        onChange={handleChange}
                        placeholder="e.g. Apex Tech Campus"
                        className={`w-full bg-[#231B16] border ${
                          errors.organization ? 'border-[#E70025]' : 'border-[#35221A] focus:border-[#FFD300]'
                        } rounded-xl px-4 py-3 text-sm text-[#FCF3ED] placeholder-[#E3C1AD]/40 focus:outline-none transition-colors`}
                      />
                      {errors.organization && <p className="text-xs text-[#E70025] mt-1">{errors.organization}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs uppercase tracking-wider font-feature font-bold text-[#EDD1BD] mb-1.5">
                      Email Address <span className="text-[#FFD300]">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      className={`w-full bg-[#231B16] border ${
                        errors.email ? 'border-[#E70025]' : 'border-[#35221A] focus:border-[#FFD300]'
                      } rounded-xl px-4 py-3 text-sm text-[#FCF3ED] placeholder-[#E3C1AD]/40 focus:outline-none transition-colors`}
                    />
                    {errors.email && <p className="text-xs text-[#E70025] mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs uppercase tracking-wider font-feature font-bold text-[#EDD1BD] mb-1.5">
                      Message / Inquiry Details <span className="text-[#FFD300]">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe your dining space requirements, approximate head count, or questions..."
                      className={`w-full bg-[#231B16] border ${
                        errors.message ? 'border-[#E70025]' : 'border-[#35221A] focus:border-[#FFD300]'
                      } rounded-xl p-4 text-sm text-[#FCF3ED] placeholder-[#E3C1AD]/40 focus:outline-none transition-colors`}
                    />
                    {errors.message && <p className="text-xs text-[#E70025] mt-1">{errors.message}</p>}
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="btn-delta-yellow inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs shadow-md cursor-pointer"
                    >
                      <span>Submit Message</span>
                      <Send className="w-3.5 h-3.5 stroke-[2.5]" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
