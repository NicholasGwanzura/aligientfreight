import { WHATSAPP_NUMBER } from "@/lib/contact";

/** Opens WhatsApp with a quote request filled in. Blank details are left out. */
export function openQuoteOnWhatsApp(details: [label: string, value: string][]) {
  const lines = details
    .map(([label, value]) => [label, value.trim()])
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`);

  const text = ["Hello Agilent Freight, I would like a quote.", "", ...lines].join("\n");
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  // If the browser blocks the new tab, open WhatsApp in this one instead.
  const whatsapp = window.open(url, "_blank");
  if (whatsapp) {
    whatsapp.opener = null;
  } else {
    window.location.href = url;
  }
}
