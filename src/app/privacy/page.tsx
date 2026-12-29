import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-16 text-[#173B5A] md:px-12">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm font-semibold text-[#245F8F]">← Back to Agilent Freight</Link>
        <p className="mt-12 text-sm font-semibold text-[#245F8F]">Legal</p>
        <h1 className="mt-3 text-4xl font-bold">Privacy Policy</h1>
        <p className="mt-6 leading-7 text-neutral-600">Agilent Freight respects your privacy. We use information you provide through this website, such as contact details and shipment requirements, only to respond to enquiries and improve our services.</p>
        <h2 className="mt-10 text-xl font-semibold">Information we collect</h2>
        <p className="mt-3 leading-7 text-neutral-600">We may collect your name, company, email address, phone number, shipment route, service needed, and message when you contact us. Basic cookies may be used to remember consent and support site functionality.</p>
        <h2 className="mt-10 text-xl font-semibold">Enquiries through WhatsApp</h2>
        <p className="mt-3 leading-7 text-neutral-600">Our quote forms and shipment tracking button open WhatsApp with a message prepared from the details you entered. Nothing reaches us until you press send in WhatsApp, and this website does not keep a copy of the form. Once sent, we receive your message, phone number and WhatsApp profile details, and use them to respond to your enquiry.</p>
        <p className="mt-3 leading-7 text-neutral-600">WhatsApp is run by Meta and handles your information under its own <a className="text-[#245F8F] underline" href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">privacy policy</a>. If you prefer not to use WhatsApp, you can email or call us instead.</p>
        <h2 className="mt-10 text-xl font-semibold">Maps</h2>
        <p className="mt-3 leading-7 text-neutral-600">Our contact section shows a Google map. When it loads, Google may receive technical details such as your IP address, under its own <a className="text-[#245F8F] underline" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a>.</p>
        <h2 className="mt-10 text-xl font-semibold">Contact</h2>
        <p className="mt-3 leading-7 text-neutral-600">Questions about privacy can be sent to <a className="text-[#245F8F] underline" href="mailto:info@agilentzw.com">info@agilentzw.com</a>.</p>
      </div>
    </main>
  );
}
