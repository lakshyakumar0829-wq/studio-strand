"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, MessageCircle, MapPin } from "lucide-react";
import { studioContact } from "@/data/studio";
import { SplitLineText } from "@/components/motion/SplitLineText";
import { MagneticButton } from "@/components/core/MagneticButton";

interface AnimatedInputProps {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  required?: boolean;
  multiline?: boolean;
}

function AnimatedUnderlineInput({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
  multiline = false,
}: AnimatedInputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <div className="relative pb-2">
      <label
        htmlFor={id}
        className={`block font-sans text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
          focused ? "text-[#B08D57]" : "text-[#A79F93]"
        }`}
      >
        {label}
        {required && <span className="ml-1 text-[#B08D57]">*</span>}
      </label>

      {multiline ? (
        <textarea
          id={id}
          rows={3}
          required={required}
          value={value}
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          className="mt-2 w-full resize-none bg-transparent pb-2 font-sans text-base text-[#F5F1EA] placeholder:text-[#F5F1EA]/25 focus:outline-none"
        />
      ) : (
        <input
          id={id}
          type={type}
          required={required}
          value={value}
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          className="mt-2 w-full bg-transparent pb-2 font-sans text-base text-[#F5F1EA] placeholder:text-[#F5F1EA]/25 focus:outline-none"
        />
      )}

      <div className="relative h-[1px] w-full bg-[#F5F1EA]/20">
        <motion.div
          initial={false}
          animate={{ scaleX: focused || value.length > 0 ? 1 : 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 origin-left bg-[#B08D57]"
        />
      </div>
    </div>
  );
}

const projectScopes = [
  "Private Residence",
  "Penthouse / Loft",
  "Hospitality / Atelier",
  "Bespoke Furniture",
];

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [scope, setScope] = useState(projectScopes[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#1A1A1A] py-24 text-[#F5F1EA] md:py-36"
    >
      <div className="studio-container">
        <div className="mb-14 flex items-center justify-between border-b border-[#F5F1EA]/12 pb-6">
          <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#B08D57]">
            08 — Private Commissions
          </span>
          <span className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#A79F93]">
            Accepting 2027 Inquiries
          </span>
        </div>

        <SplitLineText
          id="contact-heading"
          as="h2"
          lines={["Let's design", "your space."]}
          className="max-w-4xl font-serif text-[clamp(3rem,7.2vw,6.75rem)] font-light leading-[0.95] tracking-[-0.03em] text-[#F5F1EA]"
        />

        <div className="mt-14 grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-[#B08D57]/35 bg-[#22201E] p-8 md:p-12"
              >
                <CheckCircle2 className="h-8 w-8 text-[#B08D57]" />
                <h3 className="mt-5 font-serif text-3xl font-light text-[#F5F1EA]">
                  Thank you, {name}.
                </h3>
                <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-[#D8D2C8]">
                  Your architectural brief for <span className="text-[#F5F1EA]">{scope}</span>{" "}
                  has been received by our Zurich & Milan partners. We respond to every
                  new commission within two business days.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setLocation("");
                    setMessage("");
                  }}
                  className="mt-8 border-b border-[#B08D57] pb-1 font-sans text-xs uppercase tracking-[0.2em] text-[#B08D57] transition-opacity hover:opacity-80"
                >
                  Send Another Brief
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <span className="mb-3 block font-sans text-[11px] uppercase tracking-[0.2em] text-[#A79F93]">
                    Commission Typology
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {projectScopes.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setScope(item)}
                        className={`rounded-full border px-4 py-2 font-sans text-xs tracking-[0.06em] transition-all duration-300 ${
                          scope === item
                            ? "border-[#B08D57] bg-[#B08D57] text-[#1A1A1A]"
                            : "border-[#F5F1EA]/20 text-[#F5F1EA]/80 hover:border-[#F5F1EA]/50"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <AnimatedUnderlineInput
                    id="contact-name"
                    label="Full Name"
                    required
                    value={name}
                    onChange={setName}
                    placeholder="Clara Lindqvist"
                  />
                  <AnimatedUnderlineInput
                    id="contact-email"
                    label="Email Address"
                    type="email"
                    required
                    value={email}
                    onChange={setEmail}
                    placeholder="clara@domain.com"
                  />
                </div>

                <AnimatedUnderlineInput
                  id="contact-location"
                  label="Site Location & Approximate Area"
                  value={location}
                  onChange={setLocation}
                  placeholder="Zurich · 380 sq m Residence"
                />

                <AnimatedUnderlineInput
                  id="contact-message"
                  label="Architectural Notes & Timeline"
                  multiline
                  value={message}
                  onChange={setMessage}
                  placeholder="Tell us about the architecture, atmosphere, and desired completion window..."
                />

                <div className="flex flex-wrap items-center gap-5 pt-4">
                  <MagneticButton
                    type="submit"
                    className="inline-flex items-center gap-3 rounded-full bg-[#F5F1EA] px-8 py-4 font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#1A1A1A] transition-colors hover:bg-[#B08D57]"
                  >
                    <span>Submit Architectural Brief</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>

                  <MagneticButton
                    href={`https://wa.me/${studioContact.whatsappNumber}?text=Hello%20Studio%20Strand%2C%20I%20would%20like%20to%20inquire%20about%20a%20new%20interior%20architecture%20commission.`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full border border-[#8A9A8B]/50 px-6 py-4 font-sans text-xs uppercase tracking-[0.18em] text-[#F5F1EA] transition-colors hover:border-[#8A9A8B] hover:bg-[#8A9A8B]/15"
                  >
                    <MessageCircle className="h-4 w-4 text-[#8A9A8B]" />
                    <span>WhatsApp Studio</span>
                  </MagneticButton>
                </div>
              </form>
            )}
          </div>

          {/* Studio Details & Google Maps Embed */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="grid grid-cols-1 gap-6 border-t border-[#F5F1EA]/12 pt-6 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#B08D57]">
                  Zurich Flagship Atelier
                </p>
                <p className="mt-2 font-serif text-xl text-[#F5F1EA]">
                  {studioContact.address}
                </p>
                <p className="mt-1 font-sans text-xs text-[#A79F93]">
                  {studioContact.hours}
                </p>
              </div>
              <div>
                <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#B08D57]">
                  Milan Material Studio
                </p>
                <p className="mt-2 font-serif text-xl text-[#F5F1EA]">
                  {studioContact.secondaryAtelier}
                </p>
                <a
                  href={`mailto:${studioContact.email}`}
                  className="mt-2 inline-block font-sans text-xs text-[#D8D2C8] underline decoration-[#B08D57]/50 underline-offset-4 transition-colors hover:text-[#B08D57]"
                >
                  {studioContact.email}
                </a>
              </div>
            </div>

            {/* Embedded Map */}
            <div className="relative overflow-hidden border border-[#F5F1EA]/15 bg-[#22201E]">
              <div className="flex items-center justify-between border-b border-[#F5F1EA]/10 px-4 py-3 font-sans text-[11px] uppercase tracking-[0.18em] text-[#A79F93]">
                <span className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#B08D57]" />
                  47.3717° N, 8.5364° E
                </span>
                <span>By Appointment</span>
              </div>
              <div className="relative h-60 w-full">
                <iframe
                  title="Studio Strand Zurich Atelier Location Map"
                  src="https://www.google.com/maps?q=Talstrasse+82,+8001+Zurich,+Switzerland&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale contrast-125 invert-[0.9] opacity-85"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
