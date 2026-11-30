import Image from "next/image";
import { Quote } from "lucide-react";
import { RecommendationDialog } from "@/components/recommendation-dialog";
import type { Locale } from "@/lib/locales";

const recommendationLabels = {
  en: {
    title: "Recommendations", more: "Show more", close: "Close recommendation",
    teammate: "Current teammate", formerTeammate: "Former teammate · We still meet to share knowledge",
    classmate: "Former classmate",
  },
  fr: {
    title: "Recommandations", more: "Voir plus", close: "Fermer la recommandation",
    teammate: "Collègue actuel", formerTeammate: "Ancien collègue · Nous nous retrouvons encore pour partager nos connaissances",
    classmate: "Ancien camarade d’études",
  },
  fa: {
    title: "توصیه‌نامه‌ها", more: "نمایش بیشتر", close: "بستن توصیه‌نامه",
    teammate: "هم‌تیمی فعلی", formerTeammate: "هم‌تیمی سابق · هنوز همدیگر را می‌بینیم و از هم یاد می‌گیریم",
    classmate: "هم‌دانشگاهی سابق",
  },
  ar: {
    title: "التوصيات", more: "عرض المزيد", close: "إغلاق التوصية",
    teammate: "زميل حالي في الفريق", formerTeammate: "زميل سابق في الفريق · ما زلنا نلتقي ونتبادل المعرفة",
    classmate: "زميل دراسة سابق",
  },
  de: {
    title: "Empfehlungen", more: "Mehr anzeigen", close: "Empfehlung schließen",
    teammate: "Aktueller Teamkollege", formerTeammate: "Ehemaliger Teamkollege · Wir treffen uns weiterhin zum Wissensaustausch",
    classmate: "Ehemaliger Kommilitone",
  },
};

type Recommendation = {
  name: string;
  portrait: string;
  relationship: "teammate" | "formerTeammate" | "classmate";
  quote: string;
  continuation?: string;
};

const recommendations: Recommendation[] = [
  {
    name: "Alireza Hariri",
    portrait: "alireza-hariri",
    relationship: "teammate",
    quote: "I’ve had the pleasure of working with Erfan, and I can confidently say he is an outstanding Senior Front-End Developer with deep expertise in React and Remix.",
    continuation: [
      "Erfan consistently demonstrates a strong ability to build high-performance, scalable front-end applications suitable for large, complex products. He pays exceptional attention to application performance, rendering efficiency, and overall user experience, and his work has had a clear, measurable impact on the stability and speed of the products he’s contributed to.",
      "One of Erfan’s standout strengths is his focus on Developer Experience (DX). He has played a key role in improving front-end architecture, establishing standards, and introducing tools and best practices that significantly improved code quality, maintainability, and team productivity. These efforts made onboarding smoother and enabled teams to move faster while maintaining a high bar for quality.",
      "In addition to his technical excellence, Erfan brings strong soft skills that set him apart at a senior level. He handles complex challenges calmly and effectively under pressure, approaches problems with a clear and structured mindset, and consistently takes ownership when things are difficult. He communicates clearly, collaborates well across teams, and earns trust through reliability and thoughtful decision-making.",
      "Erfan would be a strong asset to any large organization seeking a senior front-end engineer who combines technical depth, performance-driven thinking, and maturity in high-impact environments.",
    ].join("\n\n"),
  },
  {
    name: "Mohammad Kiyan",
    portrait: "mohammad-kiyan",
    relationship: "formerTeammate",
    quote: "Working with a friend can be challenging for many people, but true professionals know how to clearly separate friendship from responsibility. Erfan does this exceptionally well.",
    continuation: [
      "I had the opportunity to work closely with Erfan for over a year and a half on the Troweb product, and throughout this time he consistently demonstrated reliability, focus, and strong ownership. He brings confidence and calm to the team, especially when facing complex technical challenges or high-pressure situations. His problem-solving approach gives the team reassurance, and he can be trusted to deliver effective solutions even under pressure.",
      "Erfan is deeply committed to continuous learning and keeps his knowledge up to date. He regularly introduces new technologies, frameworks, and concepts from different areas, which has a direct and positive impact on the product and the team’s technical direction.",
      "Just as importantly, Erfan is an excellent listener and a strong collaborator. He values suggestions and ideas from others and creates an environment where everyone can comfortably contribute. Working with him makes it easy to brainstorm, refine ideas, and reach well-structured, optimized solutions together.",
    ].join("\n\n"),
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
          {recommendations.map(({ name, portrait, relationship, quote, continuation }) => (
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
                <Quote className="recommendation-mark" size={24} aria-hidden="true" />
              </div>
              <blockquote className="recommendation-text" lang="en" dir="ltr">{quote}</blockquote>
              {continuation && (
                <RecommendationDialog
                  name={name}
                  portrait={`/recommendations/${portrait}.webp`}
                  relationship={labels[relationship]}
                  text={`${quote}\n\n${continuation}`}
                  moreLabel={labels.more}
                  closeLabel={labels.close}
                />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
