import { notFound } from "next/navigation";
import { VistaHome } from "@/components/vista/VistaHome";
import { isLocale } from "@/lib/i18n/config";
import { JsonLd, siteJsonLd } from "@/lib/seo/jsonld";
type Props = { params: Promise<{ lang: string }> };
export default async function HomePage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <><JsonLd data={siteJsonLd(lang)} /><VistaHome lang={lang} /></>;
}
