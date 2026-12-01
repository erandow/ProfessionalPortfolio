"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import { ArrowLeft, Maximize2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Messages } from "@/lib/i18n";

const screens = ["overview", "manuscript", "submission"] as const;

const versions = [
  { key: "legacy", extension: "jpg", width: 1280, height: 686 },
  { key: "rebuilt", extension: "png", width: 1866, height: 1001 },
] as const;

const comparisons = screens.map((screen) => ({
  screen,
  screenshots: versions.map(({ key, extension, width, height }) => ({
    id: `ekb-${screen}-${key}`,
    src: `/ekb/author-console/${screen}-${key}.${extension}`,
    screen,
    key,
    width,
    height,
  })),
}));
const screenshots = comparisons.flatMap((comparison) => comparison.screenshots);

export function AuthorConsoleComparison({ copy }: { copy: Messages["work"]["authorConsole"] }) {
  const [selected, setSelected] = useState<(typeof screenshots)[number]>();
  const [actualSize, setActualSize] = useState(false);
  const opener = useRef<string>(null);

  useEffect(() => {
    function restoreScreenshot() {
      const id = window.history.state?.ekbAuthorScreenshot;
      const screenshot = screenshots.find((item) => item.id === id);
      if (screenshot) opener.current = screenshot.id;
      setSelected(screenshot);
      setActualSize(false);
    }

    restoreScreenshot();
    window.addEventListener("popstate", restoreScreenshot);
    return () => window.removeEventListener("popstate", restoreScreenshot);
  }, []);

  function openScreenshot(screenshot: (typeof screenshots)[number]) {
    opener.current = screenshot.id;
    window.history.pushState({ ekbAuthorScreenshot: screenshot.id }, "");
    setActualSize(false);
    setSelected(screenshot);
  }

  function closeScreenshot() {
    if (selected && window.history.state?.ekbAuthorScreenshot === selected.id) {
      window.history.back();
    }
    setSelected(undefined);
  }

  return (
    <Dialog.Root
      open={Boolean(selected)}
      onOpenChange={(open) => {
        if (!open) closeScreenshot();
      }}
    >
      <section className="author-console" aria-labelledby="author-console-title">
        <header>
          <h2 id="author-console-title">{copy.title}</h2>
          <p>{copy.open}</p>
        </header>
        {comparisons.map(({ screen, screenshots }) => {
          const { title, caption } = copy.screens[screen];
          return (
            <figure className="author-console-pair" key={screen}>
              <figcaption>
                <h3>{title}</h3>
                <p>{caption}</p>
              </figcaption>
              <div className="author-console-screens">
                {screenshots.map((screenshot) => (
                  <button
                    className="author-console-shot"
                    id={screenshot.id}
                    key={screenshot.id}
                    type="button"
                    aria-label={`${copy[screenshot.key]} · ${title}`}
                    aria-haspopup="dialog"
                    onClick={() => openScreenshot(screenshot)}
                  >
                    <span className="author-console-version">
                      {copy[screenshot.key]}<Maximize2 size={16} aria-hidden="true" />
                    </span>
                    <Image src={screenshot.src} alt="" width={screenshot.width} height={screenshot.height} unoptimized />
                  </button>
                ))}
              </div>
            </figure>
          );
        })}
      </section>
      <Dialog.Portal>
        <Dialog.Overlay className="author-console-overlay" />
        <Dialog.Content
          className="author-console-viewer"
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            if (opener.current) document.getElementById(opener.current)?.focus({ preventScroll: true });
          }}
        >
          {selected && (
            <>
              <header className="author-console-viewer-bar">
                <Dialog.Close className="author-console-back" type="button">
                  <ArrowLeft size={18} aria-hidden="true" />{copy.back}
                </Dialog.Close>
                <div>
                  <Dialog.Title asChild><h2>{copy.screens[selected.screen].title}</h2></Dialog.Title>
                  <p>{copy[selected.key]}</p>
                </div>
                <button className="author-console-size" type="button" onClick={() => setActualSize((size) => !size)}>
                  {actualSize ? copy.fit : copy.actualSize}
                </button>
              </header>
              <div className="author-console-viewer-image" data-actual-size={actualSize} dir="ltr" tabIndex={actualSize ? 0 : undefined}>
                <Image
                  src={selected.src}
                  alt={`${copy[selected.key]} · ${copy.screens[selected.screen].title}`}
                  width={selected.width}
                  height={selected.height}
                  loading="eager"
                  unoptimized
                />
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
