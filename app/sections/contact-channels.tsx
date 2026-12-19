"use client";

import { useEffect, useRef, useState } from "react";
import { useReveal } from "../animations/useReveal";
import { Button } from "../components/Button";
import { Divider } from "../components/Divider";
import { LinkButton } from "../components/LinkButton";
import { SectionMarker } from "../components/SectionMarker";
import { useLanguage } from "../i18n/LanguageProvider";

const EMAIL = "veronikamorozenko495@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/veronika-morozenko/";
const BEHANCE = "https://www.behance.net/veronikmorozen/";

type CopyState = "idle" | "copied" | "failed";

/** Запасний спосіб копіювання, коли Clipboard API недоступний. */
function copyWithSelection(text: string) {
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.className = "sr-only";
  document.body.appendChild(field);
  field.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    field.remove();
  }
}

export default function ContactChannels() {
  const { t } = useLanguage();
  const c = t.contactPage.channels;
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  const [copy, setCopy] = useState<CopyState>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopy("copied");
    } catch {
      setCopy(copyWithSelection(EMAIL) ? "copied" : "failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopy("idle"), 2000);
  }

  const copyLabel = copy === "copied" ? c.copied : copy === "failed" ? c.copyFailed : c.copy;

  return (
    <section ref={ref} id="contact-channels" className="bg-canvas text-ink">
      <div className="container">
        <div data-reveal="line">
          <Divider />
        </div>
        <div className="flex flex-col gap-8 py-section">
          <div data-reveal="text">
            <SectionMarker index="02">{c.marker}</SectionMarker>
          </div>
          <div data-reveal="items" className="flex flex-col gap-6 lg:flex-row lg:flex-wrap lg:items-center">
            <a
              href={`mailto:${EMAIL}`}
              className="font-body text-body text-ink underline outline-offset-2 hover:text-ink-muted focus-visible:outline-2 focus-visible:outline-ink"
            >
              {EMAIL}
            </a>
            <Button variant="secondary" onClick={copyEmail} className="w-full lg:w-auto">
              {copyLabel}
            </Button>
            <span role="status" className="sr-only">
              {copy === "idle" ? "" : copyLabel}
            </span>
            <LinkButton
              variant="secondary"
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full justify-between! lg:w-auto lg:justify-center!"
            >
              {c.linkedin}
            </LinkButton>
            <LinkButton
              variant="secondary"
              href={BEHANCE}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full justify-between! lg:w-auto lg:justify-center!"
            >
              {c.behance}
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
