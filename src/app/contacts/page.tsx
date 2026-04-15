import { ContactCta } from "@/components/contact-cta";
import { partners } from "@/data/site-content";

export default function ContactsPage() {
  return (
    <main>
      <section className="mx-auto w-full max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <h1>Free to Cooperate</h1>
        <p className="mt-6 max-w-3xl text-lg text-zinc-300">
          We intent to establish long-term partnerships founded on our shared success.
        </p>
        <div className="mt-10 rounded-2xl border border-white/10 bg-zinc-900 p-7">
          <h2 className="text-2xl">Global Headquarter</h2>
          <p className="mt-3 text-zinc-300">
            401, 4th fl, Busan Knowledge Industry Center 2, Sinseon-ro, Nam-gu, Busan, South Korea
            48480
          </p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {partners.map((partner) => (
            <article key={partner} className="rounded-2xl border border-white/10 bg-zinc-900 p-6 text-zinc-100">
              {partner}
            </article>
          ))}
        </div>
      </section>
      <ContactCta />
    </main>
  );
}
