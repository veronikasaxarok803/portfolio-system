import { NextResponse, type NextRequest } from "next/server";
import { BRANCH, REPO, getPreviewState } from "../../../lib/preview";

// Картинки для превʼю: обкладинка, щойно завантажена в адмінці, є в main на GitHub, але ще не в деплої.
// Віддаємо її з GitHub токеном з cookie Keystatic. Працює тільки в режимі превʼю і тільки для public/images/.
export async function GET(request: NextRequest) {
  const path = request.nextUrl.searchParams.get("path") ?? "";
  if (!path.startsWith("public/images/") || path.includes("..")) {
    return new NextResponse("Not found", { status: 404 });
  }

  const preview = await getPreviewState();
  if (preview.mode !== "github") {
    return new NextResponse("Not found", { status: 404 });
  }

  const encoded = path.split("/").map(encodeURIComponent).join("/");
  const res = await fetch(`https://raw.githubusercontent.com/${REPO}/${BRANCH}/${encoded}`, {
    headers: { Authorization: `Bearer ${preview.token}` },
    cache: "no-store",
  });
  if (!res.ok || !res.body) {
    return new NextResponse("Not found", { status: 404 });
  }

  const ext = path.split(".").pop()?.toLowerCase() ?? "";
  const types: Record<string, string> = {
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    webp: "image/webp",
    gif: "image/gif",
    avif: "image/avif",
  };

  return new NextResponse(res.body, {
    headers: {
      "Content-Type": types[ext] ?? "application/octet-stream",
      // Чернеткові картинки не кешуємо в спільних кешах.
      "Cache-Control": "private, no-store",
    },
  });
}
