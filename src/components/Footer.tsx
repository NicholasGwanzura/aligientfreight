"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import { ADDRESS, MAP_LINK } from "@/lib/contact";

const footerLinks = {
  services: [
    "Air Freight",
    "Ocean Freight",
    "Road Freight",
    "Customs Clearance",
    "Project Cargo",
    "Cold Chain Logistics",
    "Trade Finance",
    "Corridor Management",
  ],
  corridors: [
    "Durban Corridor",
    "Beira Corridor",
    "Walvis Bay Corridor",
    "Dar es Salaam Corridor",
  ],
};

// Mobile and landline lead; the grid fills the first column, then the second.
const phones = [
  ["+263 78 930 1172", "+263789301172"],
  ["+263 24 231 3707", "+263242313707"],
  ["+263 79 023 7002", "+263790237002"],
  ["+263 79 023 7004", "+263790237004"],
  ["+263 78 477 9835", "+263784779835"],
  ["+263 8644 041 973", "+2638644041973"],
  ["+263 8644 041 974", "+2638644041974"],
  ["+263 8644 041 975", "+2638644041975"],
];

const headingClass = "mb-4 font-heading text-[15px] font-semibold text-white";
const linkClass = "text-sm text-[#C9DAE7] underline-offset-4 hover:text-white hover:underline";

export default function Footer() {
  return (
    <footer className="on-accent bg-[#173B5A] text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.1fr_0.9fr_0.9fr_1.6fr] lg:gap-8">
          {/* Brand */}
          <div>
            <Image
              src="/agilient-freight-logo.svg"
              alt="Agilent Freight"
              className="-ml-[9px] mb-4 h-11 w-auto"
              width={220}
              height={54}
            />
            <p className="max-w-sm text-sm leading-relaxed text-[#C9DAE7]">
              The Corridor Managers. Delivering intelligent freight forwarding,
              corridor management, and trade logistics solutions across Southern
              Africa and global trade routes.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className={headingClass}>Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((service) => (
                <li key={service}>
                  <Link href="/#services" className={linkClass}>
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Corridors */}
          <div>
            <h4 className={headingClass}>Trade corridors</h4>
            <ul className="space-y-2">
              {footerLinks.corridors.map((corridor) => (
                <li key={corridor}>
                  <Link href="/#corridors" className={linkClass}>
                    {corridor}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className={headingClass}>Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9DAE7]" aria-hidden="true" />
                <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {ADDRESS}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C9DAE7]" aria-hidden="true" />
                <ul className="grid gap-x-4 gap-y-1.5 tabular-nums min-[360px]:grid-flow-col min-[360px]:grid-rows-4">
                  {phones.map(([label, number]) => (
                    <li key={number} className="whitespace-nowrap">
                      <a href={`tel:${number}`} className={linkClass}>
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C9DAE7]" aria-hidden="true" />
                <a href="mailto:info@agilentzw.com" className={linkClass}>
                  info@agilentzw.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar: padding keeps it clear of the floating WhatsApp button */}
      <div className="border-t border-white/20">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-4 px-6 pb-24 pt-6 md:flex-row md:flex-wrap md:justify-between md:pb-6 md:pr-24 min-[1440px]:pr-6">
          <p className="text-center text-[13px] text-[#C9DAE7] md:text-left">
            &copy; {new Date().getFullYear()} Agilent Freight. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <Link href="/privacy" className="text-[13px] text-[#C9DAE7] underline-offset-4 hover:text-white hover:underline">Privacy Policy</Link>
            <Link href="/terms" className="text-[13px] text-[#C9DAE7] underline-offset-4 hover:text-white hover:underline">Terms of Service</Link>
            <a
              href="https://spiritusglobal.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap rounded-full border border-white/30 px-4 py-2 text-[13px] text-white transition-colors hover:bg-white hover:text-[#173B5A]"
            >
              Developed by <span className="font-semibold">Spiritus</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
