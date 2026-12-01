import Image from "next/image";
import Link from "next/link";
import { Braces, Database, ScanEye, Server, Sparkle } from "lucide-react";
import workbench from "@/assets/technology-workbench.webp";
import { TechnologyTags } from "@/components/technology-tags";
import { technologies } from "@/lib/content";
import type { Messages } from "@/lib/i18n";
import { localizedPath, type Locale } from "@/lib/locales";

const groups = [
  { id: "frontend", Icon: Braces },
  { id: "data", Icon: Database },
  { id: "ai", Icon: ScanEye },
  { id: "delivery", Icon: Server },
] as const;

export function TechnologiesSection({ locale, messages }: { locale: Locale; messages: Messages }) {
  return (
    <section id="technologies" className="shell section-space technologies-section" aria-labelledby="technologies-title">
      <div className="technology-board">
        <header className="technology-header">
          <div className="technology-heading">
            <h2 id="technologies-title">{messages.technologies.title}<span>.</span></h2>
            <Link href={localizedPath(locale, "/work")} className="button technology-work-link">{messages.work.all}</Link>
          </div>
          <div className="technology-scene" aria-hidden="true">
            <Image src={workbench} alt="" sizes="(max-width: 540px) 232px, 352px" />
            <Sparkle className="technology-glint technology-glint-start" strokeWidth={1.4} />
            <Sparkle className="technology-glint technology-glint-end" strokeWidth={1.4} />
          </div>
        </header>
        <div className="technology-groups">
          {groups.map(({ id, Icon }) => (
            <div className="technology-group" data-group={id} key={id}>
              <div className="technology-group-heading">
                <span className="technology-group-icon"><Icon size={20} strokeWidth={1.65} aria-hidden="true" /></span>
                <h3>{messages.technologies[id]}</h3>
              </div>
              <TechnologyTags names={technologies[id]} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
