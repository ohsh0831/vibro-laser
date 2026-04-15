import Image from "next/image";
import { ContactCta } from "@/components/contact-cta";
import { blogItems } from "@/data/site-content";

export default function BlogPage() {
  return (
    <main>
      <section className="mx-auto w-full max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <h1>Articles &amp; Cases</h1>
        <p className="mt-6 max-w-4xl text-lg text-zinc-300">
          The articles are maintained by well-known experts in precision shaft alignment, geometric
          measurement, balancing, vibration and condition monitoring.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {blogItems.map((item) => (
            <article key={item.title} className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
              <div className="relative h-44 w-full bg-zinc-900">
                <Image src={item.image} alt={item.title} fill className="object-cover" />
              </div>
              <div className="space-y-2 p-5">
                <p className="text-xs uppercase tracking-wider text-zinc-400">{item.category}</p>
                <h2 className="text-xl">{item.title}</h2>
                <p className="text-sm text-zinc-400">{item.date}</p>
                <p className="text-sm text-zinc-300">{item.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ContactCta />
    </main>
  );
}
