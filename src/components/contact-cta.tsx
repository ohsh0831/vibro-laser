import { Button } from "@/components/ui/button";

const fields = ["Name", "Company name", "Country", "City", "Contact phone", "E-mail"];

export function ContactCta() {
  return (
    <section className="border-t border-white/10 bg-zinc-950 py-16 md:py-24">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 md:grid-cols-2 md:px-8">
        <div>
          <p className="text-sm font-medium text-zinc-400">Center of excellence</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            Let&apos;s build something awesome together!
          </h2>
          <p className="mt-4 max-w-xl text-zinc-300">
            By combining practical skills with in-depth knowledge, we help engineers optimize
            machinery performance and achieve unmatched precision in alignment.
          </p>
        </div>
        <form className="space-y-3 rounded-2xl border border-white/10 bg-zinc-900 p-5 md:p-7">
          {fields.map((field) => (
            <input
              key={field}
              aria-label={field}
              placeholder={field}
              className="h-11 w-full rounded-xl border border-white/15 bg-zinc-950 px-3 text-sm text-zinc-100 outline-none ring-0 transition placeholder:text-zinc-500 focus:border-zinc-400"
            />
          ))}
          <textarea
            placeholder="Description"
            className="min-h-28 w-full rounded-xl border border-white/15 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-500 focus:border-zinc-400"
          />
          <label className="flex items-center gap-2 text-xs text-zinc-400">
            <input type="checkbox" className="size-4 rounded border-zinc-300" />
            I agree to the privacy policy
          </label>
          <Button className="w-full rounded-full bg-white text-black hover:bg-zinc-200">Send</Button>
        </form>
      </div>
    </section>
  );
}
