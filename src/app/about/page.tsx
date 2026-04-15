import { ContactCta } from "@/components/contact-cta";
import { values } from "@/data/site-content";

export default function AboutPage() {
  return (
    <main>
      <section className="mx-auto w-full max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <h1>There always is a human mind behind our products</h1>
        <p className="mt-6 max-w-3xl text-lg text-zinc-300">
          We develop our products based upon the needs and requests of our customers and deliver
          above expectations.
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {values.map((value) => (
            <article key={value.number} className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
              <p className="text-sm text-zinc-400">{value.number}</p>
              <h2 className="mt-2 text-2xl">{value.title}</h2>
              <p className="mt-3 text-zinc-300">{value.description}</p>
            </article>
          ))}
        </div>
      </section>
      <ContactCta />
    </main>
  );
}
