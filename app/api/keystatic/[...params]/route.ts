import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../keystatic.config";

// Обробник створюється під час першого запиту, а не під час імпорту:
// у GitHub-режимі без змінних KEYSTATIC_* Keystatic кидає помилку одразу при створенні,
// і тоді падала б збірка. Так збірка проходить, а без змінних падає лише сам запит до API.
let handlers: ReturnType<typeof makeRouteHandler> | undefined;

function getHandlers() {
  handlers ??= makeRouteHandler({ config });
  return handlers;
}

export function GET(request: Request) {
  return getHandlers().GET(request);
}

export function POST(request: Request) {
  return getHandlers().POST(request);
}
