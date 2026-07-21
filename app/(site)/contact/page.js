import Reveal from "@/components/motion/reveal";
import ParallaxBlob from "@/components/motion/parallax-blob";
import ContactForm from "@/components/contact-form";

export const metadata = { title: "Contact — Priyanshu Raj" };

export default function ContactPage() {
  return (
    <section className="container-page relative max-w-2xl overflow-hidden py-20">
      <ParallaxBlob className="-top-16 left-1/2 h-72 w-72 -translate-x-1/3 bg-[var(--color-accent)]/20" />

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
