import { ContactCta } from "@/components/contact-cta";

const downloads = [
  "ALIGNMENT APP (iOS, Android, Windows)",
  "VIBRATION APP (iOS, Android, Windows)",
  "Quick Start Guides and Product Guidelines",
];

export default function DownloadPage() {
  return (
    <main>
      <section className="mx-auto w-full max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <h1>Software download</h1>
        <p className="mt-6 max-w-3xl text-lg text-zinc-600">
          Get the latest updates via easy web download or the app stores. Add features by updating
          your license code to unlock new functions.
        </p>
        <div className="mt-10 space-y-4">
          {downloads.map((item) => (
            <article key={item} className="rounded-2xl border border-zinc-200 p-6">
              {item}
            </article>
          ))}
        </div>
      </section>
      <ContactCta />
    </main>
  );
}
