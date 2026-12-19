"use client";

import { useEffect, type RefObject } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/app/lib/gsap";
import { useLanguage } from "../i18n/LanguageProvider";

/*
  Поява елементів секції при скролі. Секція позначає елементи атрибутом data-reveal:
    data-reveal="heading" — заголовок, слова загорнуті в <Words> і виходять по черзі;
    data-reveal="line"    — лінія (обгортка Divider), малюється зліва направо;
    data-reveal="text"    — мітка, абзац, кнопка: виїжджає знизу;
    data-reveal="items"   — список або сітка: дочірні елементи (рядки, картки) виходять по черзі,
                            фото всередині картки розкривається згори вниз;
    data-reveal="photo"   — фото: розкривається згори вниз.
  Кожен елемент з'являється один раз, коли його верх доходить до 85% висоти екрана.
  Фото (тут і на першому екрані, data-intro="photo") ще й трохи зсуваються за скролом.

  До старту елементи сховані в CSS (app/sections.css, блок «Поява»), тому нічого не блимає.
*/

/** Коли елемент з'являється: його верх на 85% висоти екрана. */
const START = "top 85%";
const EASE = "power3.out";
/** Тривалість однієї появи, с. */
const DURATION = 0.7;
/** Наскільки далеко виїжджає текст, px. */
const SHIFT = 48;
/** Пауза між сусідніми словами й між сусідніми картками, с. */
const WORD_STAGGER = 0.07;
const ITEM_STAGGER = 0.15;
/** Фото за скролом: зсув у відсотках висоти й збільшення, щоб краї не відкривались. */
const PARALLAX_SHIFT = 7;
const PARALLAX_SCALE = 1.15;

/**
 * Фото, яке рухаємо й розкриваємо: картинка next/image з `fill` у рамці з overflow: hidden
 * (PortraitCard, WorkCard, обкладинка кейсу). Звичайні картинки в тексті кейсу не чіпаємо.
 */
const PHOTO_IMG = 'img[data-nimg="fill"]';

const HIDDEN_CLIP = "inset(0% 0% 100% 0%)";
const SHOWN_CLIP = "inset(0% 0% 0% 0%)";

/** Запускає появу при скролі для позначених елементів у межах `scope` (корінь секції). */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  const { lang } = useLanguage();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Хто попросив систему зменшити рух, бачить усе одразу: CSS у цьому разі нічого не ховає.
      mm.add("(prefers-reduced-motion: no-preference)", (context) => {
        const root = scope.current;
        if (!root) return;
        const all = (selector: string, from: ParentNode = root) => Array.from(from.querySelectorAll<HTMLElement>(selector));
        const once = (trigger: Element) => ({ trigger, start: START, once: true });

        const build = () => {
          for (const heading of all('[data-reveal="heading"]')) {
            const words = all("[data-word]", heading);
            gsap.set(heading, { visibility: "visible" });
            if (!words.length) continue;
            gsap.fromTo(
              words,
              { autoAlpha: 0, yPercent: 60 },
              {
                autoAlpha: 1,
                yPercent: 0,
                duration: DURATION,
                ease: EASE,
                stagger: WORD_STAGGER,
                clearProps: "transform",
                scrollTrigger: once(heading),
              },
            );
          }

          for (const line of all('[data-reveal="line"]')) {
            gsap.fromTo(
              line,
              { autoAlpha: 1, scaleX: 0, transformOrigin: "left center" },
              { scaleX: 1, duration: 0.8, ease: "power3.inOut", clearProps: "transform", scrollTrigger: once(line) },
            );
          }

          for (const text of all('[data-reveal="text"]')) {
            gsap.fromTo(
              text,
              { autoAlpha: 0, y: SHIFT },
              { autoAlpha: 1, y: 0, duration: DURATION, ease: EASE, clearProps: "transform", scrollTrigger: once(text) },
            );
          }

          for (const photo of all('[data-reveal="photo"]')) {
            gsap.fromTo(
              photo,
              { autoAlpha: 1, clipPath: HIDDEN_CLIP },
              { clipPath: SHOWN_CLIP, duration: 0.8, ease: "power3.inOut", clearProps: "clipPath", scrollTrigger: once(photo) },
            );
          }

          for (const list of all('[data-reveal="items"]')) {
            const items = Array.from(list.children) as HTMLElement[];
            gsap.set(list, { visibility: "visible" });
            if (!items.length) continue;
            // Рамка фото в картці: батьківський блок картинки next/image (у нього overflow: hidden).
            const frames = items.flatMap((item) => all(PHOTO_IMG, item).map((img) => img.parentElement as HTMLElement));
            gsap.set(items, { autoAlpha: 0, y: SHIFT });
            if (frames.length) gsap.set(frames, { clipPath: HIDDEN_CLIP });

            // Картки, що увійшли в екран разом (один ряд), виходять по черзі; наступний ряд — коли до нього догорнули.
            ScrollTrigger.batch(items, {
              start: START,
              once: true,
              onEnter: (batch) => {
                gsap.to(batch, { autoAlpha: 1, y: 0, duration: DURATION, ease: EASE, stagger: ITEM_STAGGER, clearProps: "transform" });
                const batchFrames = frames.filter((frame) => batch.some((item) => item.contains(frame)));
                if (!batchFrames.length) return;
                gsap.to(batchFrames, {
                  clipPath: SHOWN_CLIP,
                  duration: 0.8,
                  ease: "power3.inOut",
                  stagger: ITEM_STAGGER,
                  clearProps: "clipPath",
                });
              },
            });
          }

          // Фото трохи рухаються за скролом: картинка зсувається всередині своєї рамки.
          const parallax = all(`[data-reveal="photo"] ${PHOTO_IMG}, [data-reveal="items"] ${PHOTO_IMG}, [data-intro="photo"] ${PHOTO_IMG}`);
          for (const img of parallax) {
            gsap.fromTo(
              img,
              { yPercent: -PARALLAX_SHIFT, scale: PARALLAX_SCALE },
              {
                yPercent: PARALLAX_SHIFT,
                ease: "none",
                scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true },
              },
            );
          }
        };

        // Старт на наступному кадрі: до нього React встигає підставити мову з localStorage,
        // тож позиції рахуються вже для остаточних текстів. Елементи весь цей час сховані в CSS.
        gsap.delayedCall(0, () => context.add(build));
      });
    },
    { scope },
  );

  // Інша мова змінює висоту текстів: перераховуємо, де саме на сторінці стоять елементи.
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [lang]);
}
