import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ContactCta } from "@/components/contact-cta";
import { productTopics } from "@/data/site-content";
import { photoGallerySections } from "@/data/photo-gallery";

export default function ProductsPage() {
  return (
    <main>
      <section className="mx-auto w-full max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <h1>Products</h1>
        <p className="mt-6 max-w-4xl text-lg text-zinc-300">
          Discover VIBRO-LASER products designed to enhance efficiency, save resources, and extend
          equipment lifecycle.
        </p>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {productTopics.map((topic) => (
            <article key={topic.title} className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
              <div className="relative h-52 bg-zinc-900">
                <Image src={topic.image} alt={topic.title} fill className="object-contain p-4" />
              </div>
              <div className="p-8">
                <h2 className="text-2xl">{topic.title}</h2>
                <p className="mt-2 text-zinc-300">Precision workflow for industrial reliability.</p>
                <p className="mt-6 text-sm font-medium text-zinc-100">
                  Explore <ArrowRight className="ml-1 inline size-4" />
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 space-y-12">
          {photoGallerySections.map((section) => (
            <section key={section.title}>
              <h2 className="text-3xl text-zinc-100">{section.title}</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {section.items.map((item) => (
                  <article
                    key={item.image}
                    className="relative h-60 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900"
                  >
                    <Image src={item.image} alt={item.title} fill className="object-contain p-3" />
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
      <ContactCta />
    </main>
  );
}
