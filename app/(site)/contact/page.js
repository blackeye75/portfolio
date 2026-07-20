import Reveal from "@/components/motion/reveal";
import ContactForm from "@/components/contact-form";

export const metadata = { title: "Contact — Priyanshu Raj" };

export default function ContactPage() {
  return (
    <section className="container-page max-w-2xl py-20">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">Get in touch</p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-semibold sm:text-6xl">
          Let&apos;s talk
        </h1>
        <p className="mt-4 text-sm text-[var(--color-muted)] sm:text-base">
          Fill out the form and I&apos;ll get back to you within 24 hours.
        </p>
      </Reveal>

      <div className="mt-12">
        <ContactForm />
      </div>
    </section>
  );
}
