import Image from "next/image";
import { ContactCta } from "@/components/contact-cta";

const benefits = [
  "Enhanced Safety Assurance",
  "Market Trust",
  "Global Competitiveness",
  "Quality Excellence",
  "Regulatory Compliance",
];

export default function ServicePage() {
  return (
    <main>
      <section className="mx-auto w-full max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <h1>VIBRO-LASER Worldwide Support</h1>
        <p className="mt-6 max-w-3xl text-lg text-zinc-300">
          We guarantee product quality and offer service, support and calibration services
          worldwide.
        </p>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {benefits.map((item) => (
            <article key={item} className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
              <h2 className="text-2xl">{item}</h2>
            </article>
          ))}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="relative h-72 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
            <Image
              src="/images/photo-catalog/accessories/magnetic-base-brackets.webp"
              alt="Magnetic Base Brackets"
              fill
              className="object-contain p-4"
            />
          </div>
          <div className="relative h-72 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
            <Image
              src="/images/photo-catalog/cardan/case.webp"
              alt="Cardan Case"
              fill
              className="object-contain p-4"
            />
          </div>
        </div>
      </section>
      <ContactCta />
    </main>
  );
}
