"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, X } from "lucide-react";
import Image from "next/image";

type RecommendationDialogProps = {
  name: string;
  portrait: string;
  relationship: string;
  text: string;
  moreLabel: string;
  closeLabel: string;
};

export function RecommendationDialog({
  name, portrait, relationship, text, moreLabel, closeLabel,
}: RecommendationDialogProps) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="recommendation-action" type="button">
        {moreLabel}
        <span className="sr-only"> · <bdi>{name}</bdi></span>
        <ArrowUpRight size={16} aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="recommendation-overlay" />
        <Dialog.Content className="recommendation-dialog" aria-describedby={undefined}>
          <div className="recommendation-dialog-header">
            <Image className="recommendation-avatar" src={portrait} width={56} height={56} alt="" />
            <div className="recommendation-byline">
              <Dialog.Title asChild><h2><bdi>{name}</bdi></h2></Dialog.Title>
              <p>{relationship}</p>
            </div>
            <Dialog.Close className="recommendation-close" type="button" aria-label={closeLabel}>
              <X size={22} aria-hidden="true" />
            </Dialog.Close>
          </div>
          <blockquote className="recommendation-text recommendation-dialog-text" lang="en" dir="ltr" tabIndex={0}>
            {text.split("\n\n").map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </blockquote>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
