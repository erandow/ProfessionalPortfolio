import Image from "next/image";
import { ArrowUpRight, ChevronDown, Quote } from "lucide-react";
import type { Locale } from "@/lib/locales";

const recommendationLabels = {
  en: { title: "Recommendations", summary: "Summary", read: "Read the full recommendation on LinkedIn", more: "Show more", less: "Show less", teammate: "Former teammate", classmate: "Former classmate" },
  fr: { title: "Recommandations", summary: "Résumé", read: "Lire la recommandation complète sur LinkedIn", more: "Voir plus", less: "Voir moins", teammate: "Ancien collègue", classmate: "Ancien camarade d’études" },
  fa: { title: "توصیه‌نامه‌ها", summary: "خلاصه", read: "خواندن متن کامل در لینکدین", more: "نمایش بیشتر", less: "نمایش کمتر", teammate: "هم‌تیمی سابق", classmate: "هم‌دانشگاهی سابق" },
  ar: { title: "التوصيات", summary: "ملخّص", read: "اقرأ التوصية كاملة على LinkedIn", more: "عرض المزيد", less: "عرض أقل", teammate: "زميل عمل سابق", classmate: "زميل دراسة سابق" },
  de: { title: "Empfehlungen", summary: "Zusammenfassung", read: "Vollständige Empfehlung auf LinkedIn lesen", more: "Mehr anzeigen", less: "Weniger anzeigen", teammate: "Ehemaliger Teamkollege", classmate: "Ehemaliger Kommilitone" },
};

type Recommendation = {
  name: string;
  portrait: string;
  relationship: "teammate" | "classmate";
} & ({ quote: string; continuation?: string } | { summary: string });

const publicLinkedInProfile = "https://ir.linkedin.com/in/erandow";

const recommendations: Recommendation[] = [
  {
    name: "Alireza Hariri",
    portrait: "alireza-hariri",
    relationship: "teammate",
    summary: "Alireza highlights Erfan’s work on React and Remix applications, especially his attention to rendering speed and usability. He credits Erfan with improving frontend standards and making it easier for engineers to join the team and contribute. He also notes Erfan’s composure and ownership when difficult problems arise.",
  },
  {
    name: "Mohammad Kiyan",
    portrait: "mohammad-kiyan",
    relationship: "teammate",
    summary: "Mohammad worked with Erfan on Troweb for over a year and a half. He describes Erfan as dependable under pressure, interested in bringing new tools and ideas to the team, and open to colleagues’ suggestions when working through technical decisions.",
  },
  {
    name: "Amirmahdi Khosravi Tabrizi",
    portrait: "amirmahdi-khosravi-tabrizi",
    relationship: "classmate",
    quote: "Erfan is a hard-worker knowing exactly what he wants to do and a fast-learner person. He loves his field of study and has been always pursuing his goals. He also has a good influence on people around him.",
  },
  {
    name: "Hossein Saberi",
    portrait: "hossein-saberi",
    relationship: "classmate",
    quote: "Erfan is one of the most hardworking, dedicated, and technically skilled doubles partners for everyone. His ability in web, AI, and being a programmer is quite astonishing. The set of skills is enough to be a nightmare for bugs.",
    continuation: "Being an excellent tutor, a developer, and a student is not easy, but he can do them all perfectly, which shows that he is multi-task. I appreciate him because he chose a cut edge technology thesis, and it shows he is brave and futuristic. It’s my pleasure to recommend Erfan to everyone.",
  },
  {
    name: "Iman Akrami",
    portrait: "iman-akrami",
    relationship: "teammate",
    quote: "When it comes to facing an issue methodically and with great persistence, I have always relayed on Erfan. We have been working for about 1.5 years, and in this short time, I have seen Erfan’s ability to self educate, self-organize and pull double his weight when it comes to it.",
    continuation: [
      "I personally have never had a problem with him when it comes to delegating something, it has been proven to me times and times that he takes his duties seriously and gives it as much as he is able. I also have great respect for those who continue to learn and never assume mastery; suffice to say Erfan is a lifelong learner if I’ve ever seen one.",
      "In a short time, he was able to become an essential and powerful member of the team. I also appreciate his attitude in helping others and training the junior members of the team when he can.",
      "From a teamwork point of view, it has been a blast working with him. Never once have we had an argument about something that wasn’t purely technical. By which I mean he never takes criticism and notes personally and has the ability to listen and respond, and if necessary, self adjust.",
      "He is also friendly and very fun to work with. Someone whom you can talk to within a workplace is a rare phenomenon and Erfan is definitely it.",
      "All in all, Any project or team would be lucky to have him. I certainly look forward to working with him in the future.",
    ].join("\n\n"),
  },
];

export function Recommendations({ locale }: { locale: Locale }) {
  const labels = recommendationLabels[locale];

  return (
    <section id="recommendations" className="light-section recommendations" aria-labelledby="recommendations-title">
      <div className="shell section-space">
        <h2 id="recommendations-title">{labels.title}<span>.</span></h2>
        <ul className="recommendation-list">
          {recommendations.map((recommendation) => {
            const { name, portrait, relationship } = recommendation;
            return (
              <li key={name} className="recommendation-card">
                <div className="recommendation-author">
                  <Image
                    className="recommendation-avatar"
                    src={`/recommendations/${portrait}.webp`}
                    width={56}
                    height={56}
                    alt=""
                  />
                  <div className="recommendation-byline">
                    <h3><bdi>{name}</bdi></h3>
                    <p>{labels[relationship]}</p>
                  </div>
                  {"quote" in recommendation && (
                    <Quote className="recommendation-mark" size={24} aria-hidden="true" />
                  )}
                </div>
                {"quote" in recommendation ? (
                  <>
                    <blockquote className="recommendation-text" lang="en" dir="ltr">{recommendation.quote}</blockquote>
                    {recommendation.continuation && (
                      <details className="recommendation-details">
                        <summary className="recommendation-action">
                          <span className="recommendation-more">{labels.more}</span>
                          <span className="recommendation-less">{labels.less}</span>
                          <span className="sr-only"> · <bdi>{name}</bdi></span>
                          <ChevronDown size={16} aria-hidden="true" />
                        </summary>
                        <blockquote className="recommendation-text recommendation-continuation" lang="en" dir="ltr">
                          {recommendation.continuation}
                        </blockquote>
                      </details>
                    )}
                  </>
                ) : (
                  <>
                    <p className="recommendation-summary-label">{labels.summary}</p>
                    <p className="recommendation-text" lang="en" dir="ltr">{recommendation.summary}</p>
                    <a className="recommendation-action" href={publicLinkedInProfile}>
                      {labels.read}<span className="sr-only"> · <bdi>{name}</bdi></span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
