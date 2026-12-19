import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Storybook лежить у public/storybook і відкривається за адресою /storybook/.
  // Без завершального слеша його ресурси (./sb-common-assets…) шукаються не там і сторінка порожня.
  trailingSlash: true,
  // Слеш додає proxy.ts: так адмінка Keystatic (/keystatic) лишається без нього.
  skipTrailingSlashRedirect: true,
  // Keystatic у dev відкриває адмінку на 127.0.0.1 (так вимагає OAuth GitHub App).
  allowedDevOrigins: ["127.0.0.1"],
  // Сторінка кейсу читає content/cases під час запиту (адреси, яких не було на збірці), тому файли кейсів
  // мають потрапити в серверну функцію на Vercel.
  outputFileTracingIncludes: {
    "/cases/[slug]": ["./content/cases/**/*"],
  },
};

export default nextConfig;
