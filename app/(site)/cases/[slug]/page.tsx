import { notFound } from "next/navigation";
import { getCase, getPublishedCases, getPublishedSlugs } from "../../../lib/cases";
import CaseView from "../../../sections/case-view";
import MoreWork from "../../../sections/more-work";

// Опубліковані кейси збираються статично. У режимі превʼю сторінка рендериться на кожен запит
// і читає main на GitHub, тож видно чернетки й зміни, яких ще немає в деплої.
export async function generateStaticParams() {
  const slugs = await getPublishedSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const result = await getCase(slug);
  if (!result) notFound();

  const { data, preview } = result;
  const otherCases = (await getPublishedCases()).filter((item) => item.slug !== slug);
  // Нова обкладинка в превʼю ще не лежить у public/ деплою, тому береться з GitHub через app/api/preview/file.
  const cover =
    data.cover && preview.mode === "github"
      ? `/api/preview/file/?path=${encodeURIComponent(`public${data.cover}`)}`
      : data.cover;

  return (
    <main>
      <CaseView data={data} cover={cover} unoptimizedCover={preview.mode === "github"} />
      <MoreWork cases={otherCases} />
    </main>
  );
}
