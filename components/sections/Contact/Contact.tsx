"use client";

import { useLanguage } from "@/context/LanguageContext";

export const Contact = (): React.ReactNode => {
  const { direction, translate } = useLanguage();

  return (
    <section
      id="contact"
      dir={direction}
      aria-labelledby="contact-heading"
      className="relative bg-black px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-gold/5 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <h2
          id="contact-heading"
          className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
        >
          {translate("contact.heading")}
        </h2>
        <p className="mt-4 text-base text-zinc-400">
          {translate("contact.subheading")}
        </p>

        <div className="mt-10">
          <a
            href="mailto:hello@mzextraordinarydetails.com"
            className="inline-flex rounded-full bg-gold px-10 py-4 text-base font-semibold text-black transition-all hover:bg-gold-light hover:shadow-lg hover:shadow-gold/20"
          >
            {translate("contact.cta")}
          </a>
        </div>

        <p className="mt-8 text-sm text-zinc-500">
          {translate("contact.location")}
        </p>
      </div>
    </section>
  );
};
