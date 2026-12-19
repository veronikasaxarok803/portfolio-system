/**
 * Єдина точка підключення GSAP на сайті.
 *
 * Тут реєструємо плагіни один раз, а всі анімації імпортують gsap звідси,
 * а не напряму з пакета: `import { gsap, ScrollTrigger, useGSAP } from "@/app/lib/gsap"`.
 *
 * Імпортувати лише з клієнтських компонентів ("use client"): GSAP працює в браузері.
 * Самі анімації запускаємо тільки всередині useGSAP — він сам прибирає їх, коли компонент зникає.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };
