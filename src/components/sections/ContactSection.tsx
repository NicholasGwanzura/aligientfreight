"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { ADDRESS, MAP_EMBED, MAP_LINK, SERVICES, WHATSAPP_NUMBER } from "@/lib/contact";
import { openQuoteOnWhatsApp } from "@/lib/whatsapp";

const fieldClass =
  "w-full rounded border border-[#B9CAD6] bg-white px-4 py-3 text-base text-foreground placeholder:text-[#5d7688] focus:border-[#2B78B8] focus:outline-none focus:ring-[3px] focus:ring-[#EAF3FA]";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openQuoteOnWhatsApp([
      ["Name", formData.name],
      ["Company", formData.company],
      ["Email", formData.email],
      ["Phone", formData.phone],
      ["Service", formData.service],
      ["Message", formData.message],
    ]);
  };

  return (
    <section id="contact" className="relative bg-white overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Left column */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="min-w-0"
          >
            <SectionHeading
              eyebrow="Get in touch"
              title="Let's Engineer Your Next Shipment"
              description="Speak with a logistics specialist about your freight requirements, corridor needs, or trade finance inquiries."
            />

            {/* Contact details */}
            <motion.div variants={itemVariants} className="space-y-5 mb-10">
              <a
                href="tel:+263789301172"
                className="flex items-center gap-4 group"
              >
                <Phone className="h-[26px] w-[26px] shrink-0 text-[#2B78B8]" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="text-sm text-[#526c7e]">Phone</p>
                  <p className="text-foreground font-semibold group-hover:text-[#245F8F] transition-colors">
                    +263 78 930 1172
                  </p>
                </div>
              </a>
              <a href="tel:+263242313707" className="flex items-center gap-4 group">
                <Phone className="h-[26px] w-[26px] shrink-0 text-[#2B78B8]" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="text-sm text-[#526c7e]">Landline</p>
                  <p className="text-foreground font-semibold group-hover:text-[#245F8F] transition-colors">+263 24 231 3707</p>
                </div>
              </a>
              <div className="flex items-start gap-4">
                <Phone className="h-[26px] w-[26px] shrink-0 text-[#2B78B8]" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="text-sm text-[#526c7e]">Additional numbers</p>
                  <div className="flex flex-col gap-1">
                    <a href="tel:+263790237002" className="text-foreground font-semibold hover:text-[#245F8F] transition-colors">+263 79 023 7002</a>
                    <a href="tel:+263790237004" className="text-foreground font-semibold hover:text-[#245F8F] transition-colors">+263 79 023 7004</a>
                    <a href="tel:+263784779835" className="text-foreground font-semibold hover:text-[#245F8F] transition-colors">+263 78 477 9835</a>
                    <a href="tel:+2638644041973" className="text-foreground font-semibold hover:text-[#245F8F] transition-colors">+263 8644 041 973</a>
                    <a href="tel:+2638644041974" className="text-foreground font-semibold hover:text-[#245F8F] transition-colors">+263 8644 041 974</a>
                    <a href="tel:+2638644041975" className="text-foreground font-semibold hover:text-[#245F8F] transition-colors">+263 8644 041 975</a>
                  </div>
                </div>
              </div>
              <a
                href="mailto:info@agilentzw.com"
                className="flex items-center gap-4 group"
              >
                <Mail className="h-[26px] w-[26px] shrink-0 text-[#2B78B8]" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="text-sm text-[#526c7e]">Email</p>
                  <p className="text-foreground font-semibold group-hover:text-[#245F8F] transition-colors">
                    info@agilentzw.com
                  </p>
                </div>
              </a>
              <a
                href={MAP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <MapPin className="h-[26px] w-[26px] shrink-0 text-[#2B78B8]" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="text-sm text-[#526c7e]">Location</p>
                  <p className="text-foreground font-semibold group-hover:text-[#245F8F] transition-colors">{ADDRESS}</p>
                </div>
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                className="flex items-center gap-4 group"
              >
                <MessageCircle className="h-[26px] w-[26px] shrink-0 text-[#2B78B8]" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="text-sm text-[#526c7e]">WhatsApp</p>
                  <p className="text-foreground font-semibold group-hover:text-[#245F8F] transition-colors">
                    +263 78 930 1172
                  </p>
                </div>
              </a>
            </motion.div>

            {/* Quick actions */}
            <motion.div variants={itemVariants} className="btn-pair flex flex-col gap-3 sm:flex-row sm:gap-0">
              <a href="#contact" className="btn btn-primary">
                Request a quote
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Agilent Freight, I would like to track a shipment. My reference is: ")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-tint btn-follow"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Track shipment
              </a>
            </motion.div>
          </motion.div>

          {/* Right column - Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="min-w-0"
          >
            <motion.form
              variants={itemVariants}
              onSubmit={handleSubmit}
              className="bg-white rounded p-5 sm:p-8 lg:p-10 border border-[#DCE6EC]"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-foreground mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    autoComplete="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={fieldClass}
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <label htmlFor="contact-company" className="block text-sm font-medium text-foreground mb-1.5">
                    Company
                  </label>
                  <input
                    type="text"
                    id="contact-company"
                    autoComplete="organization"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className={fieldClass}
                    placeholder="Company Ltd"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-foreground mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    autoComplete="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={fieldClass}
                    placeholder="john@company.com"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-foreground mb-1.5">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="contact-phone"
                    autoComplete="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={fieldClass}
                    placeholder="+263 78 930 1172"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label htmlFor="contact-service" className="block text-sm font-medium text-foreground mb-1.5">
                  Service Required
                </label>
                <select
                  id="contact-service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className={fieldClass}
                >
                  <option value="">Select a service</option>
                  {SERVICES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-6">
                <label htmlFor="contact-message" className="block text-sm font-medium text-foreground mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className={`${fieldClass} resize-none`}
                  placeholder="Tell us about your shipment requirements..."
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-full"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Send on WhatsApp
              </button>
              <p className="mt-3 text-center text-sm text-[#526c7e]">
                WhatsApp opens with your details filled in. Press send there to reach our team.
              </p>
            </motion.form>
          </motion.div>
        </div>

        <div className="mt-16 overflow-hidden rounded border border-[#DCE6EC] bg-[#F4F8FB]">
          <iframe
            src={MAP_EMBED}
            title={`Map showing Agilent Freight at ${ADDRESS}`}
            className="block h-80 w-full lg:h-[420px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <p className="mt-3 text-sm text-[#526c7e]">
          The pin marks Trinity Road and may not sit exactly on our gate. Call us
          for directions when you visit.
        </p>
      </div>
    </section>
  );
}
