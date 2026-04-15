import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ContactCta } from "@/components/contact-cta";
import { blogItems, productTopics } from "@/data/site-content";

export default function Home() {
  return (
    <main>
      <section className="bg-zinc-950">
        <div className="mx-auto grid min-h-[74vh] w-full max-w-7xl items-end gap-8 px-4 py-18 md:grid-cols-2 md:px-8">
          <div className="pb-10">
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-zinc-400">
              VIBRO-LASER PRO
            </p>
            <h1 className="mt-4">
              World&apos;s first system with automatic distance measurement.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-zinc-300">
              Distance control at every point delivers maximum measurement accuracy.
            </p>
            <button className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black">
              View more <ArrowRight className="size-4" />
            </button>
          </div>
          <div className="relative h-[300px] overflow-hidden rounded-3xl bg-zinc-900 shadow-2xl md:h-[500px]">
            <Image
              src="/images/products/vibro-laser-pro.webp"
              alt="VIBRO-LASER PRO"
              fill
              priority
              className="object-contain p-4"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <p className="text-lg text-zinc-300">
          Our company creates intuitive and precise measurement and alignment systems designed to
          enhance the performance and efficiency of your equipment.
        </p>
        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {productTopics.map((topic) => (
            <div key={topic.title} className="overflow-hidden rounded-2xl border border-white/10">
              <div className="relative h-36 bg-zinc-900">
                <Image src={topic.image} alt={topic.title} fill className="object-contain p-3" />
              </div>
              <div className="p-6 text-lg font-medium">
                {topic.title} <ArrowRight className="ml-2 inline size-4" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-20 md:px-8">
        <h2 className="mb-8">News &amp; Events</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {blogItems.map((item) => (
            <article key={item.title} className="overflow-hidden rounded-2xl border border-white/10">
              <div className="h-44 bg-zinc-900" />
              <div className="p-5">
                <p className="text-xs uppercase tracking-wider text-zinc-400">{item.category}</p>
                <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-zinc-300">{item.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ContactCta />
    </main>
  );
}
