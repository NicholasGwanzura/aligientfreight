import Image from "next/image";
import HeroQuoteForm from "@/components/HeroQuoteForm";

export default function HeroSection() {
  return (
    <section className="bg-white pt-[76px] lg:pt-[108px]">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-9 md:pb-10 md:pt-12">
        <h1 className="text-balance font-heading text-[clamp(2.75rem,8vw,4rem)] font-bold leading-[1.02] tracking-[-0.04em] text-foreground lg:whitespace-nowrap lg:text-[clamp(3.25rem,5.3vw,4.75rem)]">
          Engineering cargo flow <span className="text-[#2B78B8]">across Africa.</span>
        </h1>
        <p className="mt-4 max-w-3xl text-pretty text-lg leading-relaxed text-[#526c7e] md:mt-5 md:text-xl md:leading-relaxed">
          Road, ocean and air freight, customs support and corridor coordination, planned as one
          connected movement from origin to delivery.
        </p>
      </div>

      <div className="relative h-[260px] w-full bg-[#DCE6EC] sm:h-[340px] lg:h-[clamp(340px,calc(100svh-460px),620px)]">
        <Image
          src="/global-logistics-port.webp"
          alt="Container ship, cargo aircraft and freight trucks at a port below a flat-topped mountain"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_55%] lg:object-[50%_44%]"
        />
      </div>

      <div className="relative mx-auto -mt-10 max-w-7xl px-6 md:-mt-12">
        <HeroQuoteForm />
        <p className="pb-8 pt-4 text-sm text-[#526c7e]">
          Opens WhatsApp with your route filled in. Prefer to give more detail?{" "}
          <a
            href="#contact"
            className="font-semibold text-[#245F8F] underline underline-offset-4 hover:text-foreground"
          >
            Use the full enquiry form
          </a>
        </p>
      </div>
    </section>
  );
}
