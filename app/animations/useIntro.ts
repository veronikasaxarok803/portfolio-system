"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/app/lib/gsap";

/*
  Поява першого екрана сторінки. Секція позначає свої елементи атрибутом data-intro:
    data-intro="marker"  — мітка розділу;
    data-intro="heading" — заголовок, його слова загорнуті в <Words> і з'являються по черзі;
    data-intro="text"    — текст (кілька елементів з'являються один за одним);
    data-intro="actions" — обгортка кнопок, кнопки всередині з'являються по черзі;
    data-intro="photo"   — фото, розкривається згори вниз.
  Чого на сторінці немає, те пропускається. Час кожного кроку фіксований, тож увесь вихід
  закінчується до 1,5 с за будь-якої кількості слів і кнопок.

  Хто вимкнув анімації в системі (prefers-reduced-motion: reduce), бачить той самий порядок і час,
  але лише плавне проявлення: без зсувів, без обрізки фото.

  До старту елементи сховані в CSS (app/sections.css, блок «Поява»), тому екран не блимає.
*/

/** Коли починається кожен крок і скільки триває, у секундах. Останній крок закінчується на 1,3 с. */
const STEPS = {
  marker: { at: 0, duration: 0.4 },
  heading: { at: 0.15, duration: 0.5, stagger: 0.35 },
  photo: { at: 0.3, duration: 1 },
  text: { at: 0.5, duration: 0.5, stagger: 0.15 },
  actions: { at: 0.7, duration: 0.5, stagger: 0.1 },
} as const;

const EASE = "power3.out";

/** Звичайний режим і режим «зменшити рух» (у ньому лише проявлення, без руху). */
const MOTION = { full: "(prefers-reduced-motion: no-preference)", reduced: "(prefers-reduced-motion: reduce)" };

/** Запускає появу першого екрана в межах `scope` (корінь секції) один раз, коли сторінка відкривається. */
export function useIntro(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION, (context) => {
        const root = scope.current;
        if (!root) return;
        // У режимі «зменшити рух» зсув 0: елементи лише проявляються.
        const full = Boolean(context.conditions?.full);
        const shift = (value: number) => (full ? value : 0);
        const all = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));

        const build = () => {
          const marker = all('[data-intro="marker"]');
          const headings = all('[data-intro="heading"]');
          const words = all('[data-intro="heading"] [data-word]');
          const photos = all('[data-intro="photo"]');
          const texts = all('[data-intro="text"]');
          const actions = all('[data-intro="actions"]');
          const buttons = all('[data-intro="actions"] > *');
          const moved = [...marker, ...words, ...texts, ...buttons, ...photos];

          const tl = gsap.timeline({
            defaults: { ease: EASE },
            // Після появи прибираємо зсуви й обрізку: далі елементи поводяться як звичайно.
            onComplete: () => gsap.set(moved, { clearProps: "transform,clipPath" }),
          });

          if (marker.length) {
            tl.fromTo(marker, { autoAlpha: 0, y: shift(12) }, { autoAlpha: 1, y: 0, duration: STEPS.marker.duration }, STEPS.marker.at);
          }
          if (words.length) {
            tl.fromTo(
              words,
              { autoAlpha: 0, yPercent: shift(40) },
              { autoAlpha: 1, yPercent: 0, duration: STEPS.heading.duration, stagger: { amount: STEPS.heading.stagger } },
              STEPS.heading.at,
            );
          }
          if (photos.length && full) {
            tl.fromTo(
              photos,
              { autoAlpha: 1, clipPath: "inset(0% 0% 100% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", duration: STEPS.photo.duration, ease: "power2.inOut" },
              STEPS.photo.at,
            );
          } else if (photos.length) {
            tl.fromTo(photos, { autoAlpha: 0 }, { autoAlpha: 1, duration: STEPS.photo.duration }, STEPS.photo.at);
          }
          if (texts.length) {
            tl.fromTo(
              texts,
              { autoAlpha: 0, y: shift(16) },
              { autoAlpha: 1, y: 0, duration: STEPS.text.duration, stagger: { amount: STEPS.text.stagger } },
              STEPS.text.at,
            );
          }
          if (buttons.length) {
            tl.fromTo(
              buttons,
              { autoAlpha: 0, y: shift(16) },
              { autoAlpha: 1, y: 0, duration: STEPS.actions.duration, stagger: { amount: STEPS.actions.stagger } },
              STEPS.actions.at,
            );
          }

          // Слова й кнопки вже сховані самим GSAP, тож їхні обгортки можна показати.
          gsap.set([...headings, ...actions], { visibility: "visible" });
        };

        // Старт на наступному кадрі: до нього React встигає підставити мову з localStorage,
        // і анімуються вже остаточні слова. Елементи весь цей час сховані в CSS.
        // context.add записує анімації в matchMedia, тож вони прибираються разом із секцією.
        gsap.delayedCall(0, () => context.add(build));
      });
    },
    { scope },
  );
}
