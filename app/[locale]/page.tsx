import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Asterisk, Download, FileText, Linkedin, Mail, Phone, Send, Twitter } from "lucide-react";
import welcomePortrait from "@/assets/erfan-suit.webp";
import welcomeWave from "@/assets/erfan-suit-wave.webp";
import workPortrait from "@/assets/erfan-working.webp";
import workTyping from "@/assets/erfan-working-typing.webp";
import officePortrait from "@/assets/erfan-office.webp";
import officeWalkthrough from "@/assets/erfan-office-walkthrough.webp";
import researchPortrait from "@/assets/erfan-research.webp";
import researchWriting from "@/assets/erfan-research-writing.webp";
import graduationPortrait from "@/assets/erfan-graduation.webp";
import { HobbyGallery } from "@/components/hobby-gallery";
import { getHobbies } from "@/lib/hobbies";
import { ProjectGrid } from "@/components/project-grid";
import { profile, showHobbies, videoQualityPaper } from "@/lib/content";
import { getLocale, getPortfolio } from "@/lib/i18n";
import { localizedPath } from "@/lib/locales";
import { pageMetadata } from "@/lib/seo";

const recommendationLabels = {
  en: { title: "Recommendations", pending: "Recommendation coming soon." },
  fr: { title: "Recommandations", pending: "Recommandation à venir." },
  fa: { title: "توصیه‌نامه‌ها", pending: "توصیه‌نامه به‌زودی اضافه می‌شود." },
  ar: { title: "التوصيات", pending: "ستُضاف التوصية قريبًا." },
  de: { title: "Empfehlungen", pending: "Die Empfehlung folgt in Kürze." },
};

const recommendations: Array<{ name: string; initials: string; photo?: string; quote?: string }> = [
  { name: "Alireza Hariri", initials: "AH" },
  { name: "Mohammad Kiyan", initials: "MK" },
  { name: "Amirmahdi Khosravi Tabrizi", initials: "AK" },
  {
    name: "Hossein Saberi",
    initials: "HS",
    quote: "Erfan is one of the most hardworking, dedicated, and technically skilled doubles partners for everyone. His ability in web, AI, and being a programmer is quite astonishing. The set of skills is enough to be a nightmare for bugs. Being an excellent tutor, a developer, and a student is not easy, but he can do them all perfectly, which shows that he is multi-task. I appreciate him because he chose a cut edge technology thesis, and it shows he is brave and futuristic. It’s my pleasure to recommend Erfan to everyone.",
  },
  {
    name: "Iman Akrami",
    initials: "IA",
    quote: [
      "When it comes to facing an issue methodically and with great persistence, I have always relayed on Erfan. We have been working for about 1.5 years, and in this short time, I have seen Erfan’s ability to self educate, self-organize and pull double his weight when it comes to it.",
      "I personally have never had a problem with him when it comes to delegating something, it has been proven to me times and times that he takes his duties seriously and gives it as much as he is able. I also have great respect for those who continue to learn and never assume mastery; suffice to say Erfan is a lifelong learner if I’ve ever seen one.",
      "In a short time, he was able to become an essential and powerful member of the team. I also appreciate his attitude in helping others and training the junior members of the team when he can.",
      "From a teamwork point of view, it has been a blast working with him. Never once have we had an argument about something that wasn’t purely technical. By which I mean he never takes criticism and notes personally and has the ability to listen and respond, and if necessary, self adjust.",
      "He is also friendly and very fun to work with. Someone whom you can talk to within a workplace is a rare phenomenon and Erfan is definitely it.",
      "All in all, Any project or team would be lucky to have him. I certainly look forward to working with him in the future.",
    ].join("\n\n"),
  },
];

const contactMethods = [
  { label: "Email", detail: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: "LinkedIn", detail: profile.name, href: profile.linkedin, Icon: Linkedin },
  { label: "Telegram", detail: `@${profile.telegram}`, href: `https://t.me/${profile.telegram}`, Icon: Send },
  { label: "Phone", detail: profile.phone, href: `tel:${profile.phone.replaceAll(" ", "")}`, Icon: Phone },
  { label: "Twitter", detail: `@${profile.twitter}`, href: `https://x.com/${profile.twitter}`, Icon: Twitter },
];

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const locale = await getLocale(params);
  const { messages: m } = await getPortfolio(locale);
  return pageMetadata(locale, "/", {
    title: `${m.name} | ${m.seoRole}`,
    description: m.description,
    siteName: m.siteName,
  });
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const locale = await getLocale(params);
  const [portfolio, hobbies] = await Promise.all([getPortfolio(locale), showHobbies ? getHobbies() : []]);
  const { messages: m, projects, experience, education, publications } = portfolio;
  const h = m.home;
  return (
    <>
      <section className="hero" aria-labelledby="intro-title">
        <div className="shell hero-inner">
          <div className="hero-copy">
            <h1 id="intro-title">{m.name}<span>.</span></h1>
            <p className="hero-intro">{h.intro}</p>
            <p className="hero-tagline">{h.tagline} <em>{h.taglineEmphasis}</em></p>
            <div className="hero-actions">
              <Link href="#selected-work" className="button button-primary">{h.viewWork}</Link>
              <a href={profile.resume} className="button button-outline"><FileText size={16} aria-hidden="true" /> {m.resume}</a>
            </div>
          </div>
          <a href="#selected-work" className="hero-scroll eyebrow">
            {h.scroll}
            <ArrowDown size={16} aria-hidden="true" />
          </a>
          <figure className="hero-welcome">
            <figcaption>{h.welcome}</figcaption>
            <picture>
              <source media="(prefers-reduced-motion: no-preference)" srcSet={welcomeWave.src} />
              <img src={welcomePortrait.src} width={welcomePortrait.width} height={welcomePortrait.height} alt="" />
            </picture>
          </figure>
        </div>
      </section>

      <section id="selected-work" className="light-section" aria-labelledby="selected-title">
        <div className="shell section-space">
          <div className="selected-work-heading">
            <div>
              <p className="eyebrow section-kicker"><Asterisk size={17} aria-hidden="true" /> {h.portfolio}</p>
              <h2 id="selected-title">{h.selectedWork}<span>.</span></h2>
              <div className="selected-work-actions">
                <Link href={localizedPath(locale, "/work")} className="button button-light">{m.work.all}</Link>
                <Link href={localizedPath(locale, "/work/ekb-ai-guide")} className="button button-light">{h.aiGuideLink}</Link>
              </div>
            </div>
            <picture className="selected-work-portrait">
              <source media="(prefers-reduced-motion: no-preference)" srcSet={workTyping.src} />
              <Image
                src={workPortrait}
                alt={h.workAlt}
                sizes="(max-width: 440px) calc(100vw - 2rem), 400px"
              />
            </picture>
          </div>
          <ProjectGrid
            locale={locale}
            projects={projects.filter(({ slug }) => !["ashti", "typewriter", "ekb-ai-guide", "lc-bvqa"].includes(slug))}
            labels={m.work}
            featureEkb
          />
        </div>
      </section>

      <section id="experience" className="shell section-space split-section" aria-labelledby="experience-title">
        <div>
          <p className="eyebrow section-kicker"><Asterisk size={17} aria-hidden="true" /> {h.career}</p>
          <h2 id="experience-title">{h.experience}<span>.</span></h2>
          <picture className="experience-portrait">
            <source media="(prefers-reduced-motion: no-preference)" srcSet={officeWalkthrough.src} />
            <Image
              src={officePortrait}
              alt={h.experienceAlt}
              sizes="(max-width: 480px) calc(100vw - 2rem), (max-width: 760px) 448px, 38vw"
            />
          </picture>
        </div>
        <ol className="experience-list">
          {experience.map((job) => (
            <li key={job.company}>
              <p className="eyebrow">{job.period}</p>
              <h3><bdi>{job.company}</bdi></h3>
              <p className="job-role">{job.role}</p>
              <p>{job.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="education" className="light-section" aria-labelledby="education-title">
        <div className="shell section-space education-layout">
          <div>
            <h2 id="education-title">{m.nav.education}<span>.</span></h2>
            <ol className="academic-entries">
              {education.map((entry) => (
                <li key={entry.institution}>
                  <p className="eyebrow academic-meta"><bdi>{entry.period}</bdi> · {entry.location}</p>
                  <h3>{entry.degree}</h3>
                  <p className="academic-byline">{entry.institution}</p>
                  <p>{h.thesis} · <cite>{entry.thesis}</cite></p>
                  <p>{entry.honor}</p>
                  <p>{entry.teaching}</p>
                </li>
              ))}
            </ol>
          </div>
          <Image
            className="graduation-portrait"
            src={graduationPortrait}
            alt={h.graduationAlt}
            sizes="(max-width: 760px) 121px, (max-width: 1050px) 181px, 224px"
          />
        </div>
      </section>

      <section id="publications" className="light-section publications-section" aria-labelledby="publications-title">
        <div className="shell section-space split-section publication-layout">
          <div>
            <h2 id="publications-title">{m.nav.publications}<span>.</span></h2>
            <picture className="publication-figure">
              <source media="(prefers-reduced-motion: no-preference)" srcSet={researchWriting.src} />
              <Image
                className="publication-portrait"
                src={researchPortrait}
                alt={h.researchAlt}
                sizes="(max-width: 760px) 92vw, (max-width: 1280px) 38vw, 480px"
              />
            </picture>
          </div>
          <ol className="academic-entries">
            {publications.map((paper) => {
              const [beforeName, afterName] = paper.authors.split(profile.name);
              return (
                <li key={paper.title}>
                  <p className="eyebrow academic-meta"><bdi>{paper.venue}</bdi>{paper.award && <> · {paper.award}</>}</p>
                  <h3 lang="en"><bdi>{paper.title}</bdi></h3>
                  <p className="academic-byline" lang="en"><bdi>{beforeName}<strong>{profile.name}</strong>{afterName}</bdi></p>
                  <p>{paper.summary}</p>
                  {paper.paperUrl && (
                    <div className="publication-links">
                      <a href={paper.paperUrl} target="_blank" rel="noopener noreferrer" className="academic-paper-link">
                        {h.readPaper}<span className="sr-only"> · <bdi lang="en">{paper.title}</bdi> ({h.newTab})</span>
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                      {paper.paperUrl === videoQualityPaper.paperUrl && (
                        <Link href={localizedPath(locale, "/work/lc-bvqa")} className="academic-paper-link">
                          {m.work.readFor.replace("{project}", "LC-BVQA")}
                        </Link>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="shell section-space about-grid">
          <div>
            <p className="eyebrow section-kicker"><Asterisk size={17} aria-hidden="true" /> {m.nav.about}</p>
            <h2>{h.aboutTitle}<span>.</span></h2>
          </div>
          <div>
            <p>{h.bio}</p>
            <p>{h.developmentFocus}</p>
            <p>{h.researchBio}</p>
            <section id="resume" className="resume-callout" aria-labelledby="resume-title">
              <h3 id="resume-title">{m.resume}</h3>
              <div className="flex flex-wrap gap-3">
                <a href={profile.resume} className="button button-outline" download><Download size={16} aria-hidden="true" /> {h.download}</a>
              </div>
            </section>
          </div>
        </div>
      </section>

      {showHobbies && (
        <section id="hobbies" className="light-section" aria-labelledby="hobbies-title">
          <div className="shell section-space split-section">
            <div>
              <h2 id="hobbies-title">{m.nav.hobbies}<span>.</span></h2>
              <p className="hobby-intro">{m.hobbies.description}</p>
            </div>
            <HobbyGallery entries={hobbies} labels={m.hobbies} locale={locale} />
          </div>
        </section>
      )}

      <section id="recommendations" className="light-section" aria-labelledby="recommendations-title">
        <div className="shell section-space">
          <h2 id="recommendations-title">{recommendationLabels[locale].title}<span>.</span></h2>
          <ul className="recommendation-list">
            {recommendations.map(({ name, initials, photo, quote }) => (
              <li key={name} className="recommendation-card">
                <div className="recommendation-author">
                  {photo ? (
                    <Image className="recommendation-avatar" src={photo} width={48} height={48} alt="" />
                  ) : (
                    <span className="recommendation-avatar" aria-hidden="true">{initials}</span>
                  )}
                  <h3><bdi>{name}</bdi></h3>
                </div>
                {quote ? <blockquote className="whitespace-pre-line" dir="auto">{quote}</blockquote> : <p>{recommendationLabels[locale].pending}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="shell section-space contact-section" aria-labelledby="contact-title">
        <p className="eyebrow section-kicker"><Asterisk size={17} aria-hidden="true" /> {m.nav.contact}</p>
        <h2 id="contact-title">{h.talk}<span>.</span></h2>
        <ul className="contact-links">
          {contactMethods.map(({ label, detail, href, Icon }) => (
            <li key={label}>
              <a href={href} className="contact-link" data-channel={label}>
                <span className="contact-icon"><Icon size={24} strokeWidth={1.75} aria-hidden="true" /></span>
                <span className="contact-details">
                  <span className="eyebrow">{label === "Email" ? h.email : label === "Phone" ? h.phone : label}</span>
                  <span><bdi dir={label === "LinkedIn" ? undefined : "ltr"}>{label === "LinkedIn" ? m.name : detail}</bdi></span>
                </span>
                <ArrowUpRight className="contact-arrow" size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
