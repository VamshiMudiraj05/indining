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
    <section id="contact" className="relative bg-gradient-to-b from-[#63001e] to-[#3d0012] text-[#f6efe6] py-24 lg:py-32 overflow-hidden">
      {/* Paper texture overlay from ui/assets */}
      <div className="grain pointer-events-none opacity-30" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-12 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="eyebrow text-[#ffc5e6]/80 eyebrow-dash inline-flex items-center justify-center">
            Get in Touch
          </span>
          <h2 className="font-display text-[#f6efe6] text-stroke uppercase tracking-normal leading-[1.1] text-4xl sm:text-5xl lg:text-6xl">
            Encuéntranos / <em className="display-italic">Contact Us.</em>
          </h2>
          <p className="font-body text-[#f6efe6]/85 text-base sm:text-lg">
            Reach out directly for cafeteria management proposals, university dining inquiries, or partnership discussions.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left: Map Preview & Official Details (Col 1-5) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-[28px] overflow-hidden border border-[#ffc5e6]/20 bg-[#2a0d10]/70 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-[0_20px_50px_rgba(20,0,8,0.5)]">
              
              {/* Map Preview Frame inspired by ui/index.html */}
              <div className="relative h-44 rounded-2xl overflow-hidden border border-[#ffc5e6]/15 group">
                <img
                  src="/ui-assets/asset-072.jpg"
                  alt="Hyderabad Location Map"
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2a0d10] via-transparent to-transparent" />
                
                {/* Map Pulsing Pin */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2">
                  <div className="relative flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff99d3] opacity-75" />
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-[#63001e] border-2 border-[#f6efe6]" />
                  </div>
                  <span className="eyebrow bg-[#2a0d10]/90 text-[#f6efe6] px-2.5 py-1 rounded-md text-[9px] border border-[#ffc5e6]/20 backdrop-blur-sm">
                    Gachibowli, Hyderabad
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#63001e] text-[#ff99d3] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="eyebrow text-[#ffc5e6] text-[10px] block mb-0.5">
                      Email Address
                    </span>
                    <a href="mailto:vmudiraj230@gmail.com" className="font-sans text-xs sm:text-sm text-[#f6efe6] hover:text-[#ff99d3] transition-colors block">
                      vmudiraj230@gmail.com
                    </a>
                    <a href="mailto:partnerships@indining.co" className="font-sans text-xs text-[#ffc5e6]/80 hover:text-[#ff99d3] transition-colors block">
                      partnerships@indining.co
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#63001e] text-[#ff99d3] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="eyebrow text-[#ffc5e6] text-[10px] block mb-0.5">
                      Phone Number
                    </span>
                    <a href="tel:+918247593561" className="font-sans text-xs sm:text-sm text-[#f6efe6] hover:text-[#ff99d3] transition-colors">
                      +91-8247593561
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#63001e] text-[#ff99d3] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="eyebrow text-[#ffc5e6] text-[10px] block mb-0.5">
                      Office Address
                    </span>
                    <p className="font-sans text-xs sm:text-sm text-[#f6efe6]/90 leading-relaxed font-light">
                      Financial District, Gachibowli, Hyderabad, Telangana 500032, India
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-4 border-t border-[#ffc5e6]/15 flex items-center justify-between">
                <span className="eyebrow text-[#ffc5e6]/80 text-[10px]">Professional Network:</span>
                <div className="flex items-center gap-2.5">
                  <a
                    href="https://www.linkedin.com/in/vamshi05/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg bg-[#3d0012] border border-[#ffc5e6]/25 hover:border-[#ff99d3] text-[#f6efe6] hover:text-[#ff99d3] flex items-center justify-center transition-colors"
                    aria-label="LinkedIn profile"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                  <a
                    href="https://github.com/VamshiMudiraj05"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg bg-[#3d0012] border border-[#ffc5e6]/25 hover:border-[#ff99d3] text-[#f6efe6] hover:text-[#ff99d3] flex items-center justify-center transition-colors"
                    aria-label="GitHub repository"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Right: Clean Inquiry Form (Col 6-12) */}
          <div className="lg:col-span-7">
            <div className="rounded-[28px] p-6 sm:p-10 bg-[#3d0012]/85 border border-[#ffc5e6]/20 backdrop-blur-md shadow-[0_20px_50px_rgba(20,0,8,0.5)]">
              <h3 className="font-display uppercase text-2xl sm:text-3xl text-[#f6efe6] mb-2">
                Send Us a Message
              </h3>
              <p className="font-body text-sm sm:text-base text-[#ffc5e6]/80 mb-6">
                Fill in the details below to connect with our operations desk.
              </p>

              {submitted ? (
                <div className="bg-[#2a0d10] border border-[#ff99d3]/40 rounded-2xl p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#ff99d3] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-display text-[#f6efe6] uppercase text-lg">
                        Inquiry Ready to Send
                      </h4>
                      <p className="font-body text-sm text-[#f6efe6]/90 mt-1">
                        Thank you, {formData.name}. You can dispatch this directly via your email client using the button below.
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleOpenEmail}
                      className="btn-rose"
                    >
                      <span>Send Email Now</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="eyebrow px-5 py-3 rounded-full border border-[#ffc5e6]/30 text-[#f6efe6] hover:border-[#f6efe6] transition-colors"
                    >
                      Edit Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block eyebrow text-[10px] text-[#ffc5e6] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Vikram Sharma"
                        className={`w-full bg-[#2a0d10]/80 border ${
                          errors.name ? 'border-[#ff4d6d]' : 'border-[#ffc5e6]/20 focus:border-[#ff99d3]'
                        } rounded-xl px-4 py-3 text-sm text-[#f6efe6] placeholder-[#ffc5e6]/30 focus:outline-none transition-colors`}
                      />
                      {errors.name && <p className="text-xs text-[#ff4d6d] mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="organization" className="block eyebrow text-[10px] text-[#ffc5e6] mb-1.5">
                        Organization / College *
                      </label>
                      <input
                        type="text"
                        id="organization"
                        name="organization"
                        value={formData.organization}
                        onChange={handleChange}
                        placeholder="e.g. Apex Tech Park"
                        className={`w-full bg-[#2a0d10]/80 border ${
                          errors.organization ? 'border-[#ff4d6d]' : 'border-[#ffc5e6]/20 focus:border-[#ff99d3]'
                        } rounded-xl px-4 py-3 text-sm text-[#f6efe6] placeholder-[#ffc5e6]/30 focus:outline-none transition-colors`}
                      />
                      {errors.organization && <p className="text-xs text-[#ff4d6d] mt-1">{errors.organization}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block eyebrow text-[10px] text-[#ffc5e6] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      className={`w-full bg-[#2a0d10]/80 border ${
                        errors.email ? 'border-[#ff4d6d]' : 'border-[#ffc5e6]/20 focus:border-[#ff99d3]'
                      } rounded-xl px-4 py-3 text-sm text-[#f6efe6] placeholder-[#ffc5e6]/30 focus:outline-none transition-colors`}
                    />
                    {errors.email && <p className="text-xs text-[#ff4d6d] mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="message" className="block eyebrow text-[10px] text-[#ffc5e6] mb-1.5">
                      Message / Requirements *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe your cafeteria space, estimated meal volume, or specific requirements..."
                      className={`w-full bg-[#2a0d10]/80 border ${
                        errors.message ? 'border-[#ff4d6d]' : 'border-[#ffc5e6]/20 focus:border-[#ff99d3]'
                      } rounded-xl p-4 text-sm text-[#f6efe6] placeholder-[#ffc5e6]/30 focus:outline-none transition-colors`}
                    />
                    {errors.message && <p className="text-xs text-[#ff4d6d] mt-1">{errors.message}</p>}
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="btn-rose"
                    >
                      <span>Submit Inquiry</span>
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
