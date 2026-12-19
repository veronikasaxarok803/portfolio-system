import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Storybook лежить у public/storybook і відкривається за адресою /storybook/.
  // Без завершального слеша його ресурси (./sb-common-assets…) шукаються не там і сторінка порожня.
  trailingSlash: true,
  // Keystatic у dev відкриває адмінку на 127.0.0.1 (так вимагає OAuth GitHub App).
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;
