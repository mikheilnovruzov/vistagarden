import { redirect } from "next/navigation";
export default async function SelectorAlias({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  redirect(`/${lang}/masterplan`);
}
