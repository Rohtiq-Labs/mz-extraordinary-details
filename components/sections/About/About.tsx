"use client";

import { useLanguage } from "@/context/LanguageContext";
import { SOCIAL_STATS } from "@/data/services";

export const About = (): React.ReactNode => {
  const { direction, translate } = useLanguage();

  const stats = [
    { value: SOCIAL_STATS.posts, labelKey: "about.stats.posts" },
    { value: SOCIAL_STATS.followers, labelKey: "about.stats.followers" },
    { value: SOCIAL_STATS.following, labelKey: "about.stats.following" },
  ];

  return (
    <section
      id="about"
      dir={direction}
      aria-labelledby="about-heading"
      className="bg-black px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h2
            id="about-heading"
            className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            {translate("about.heading")}
          </h2>

          <div className="mt-8 space-y-4">
            <p className="text-base leading-relaxed text-zinc-400">
              {translate("about.paragraph1")}
            </p>
            <p className="text-base leading-relaxed text-zinc-400">
              {translate("about.paragraph2")}
            </p>
          </div>

          <div
            className="mt-12 flex items-center justify-center gap-12"
            role="list"
            aria-label="Social media statistics"
          >
            {stats.map((stat) => (
              <div key={stat.labelKey} className="text-center" role="listitem">
                <p className="text-3xl font-bold text-gold">{stat.value}</p>
                <p className="mt-1 text-sm text-zinc-500">
                  {translate(stat.labelKey)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
