import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Interactive Masterplan | Vista Garden",
  description: "Explore the Vista Garden interactive residential masterplan.",
};
export default async function MasterplanPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const ar = lang === "ar";
  return <section className="bg-[#17251e]">
    <p className="bg-[#f1e6cb] px-4 py-2 text-center text-[11px] leading-5 text-[#55452b]">
      {ar
        ? "تنبيه: الأسعار والتوافر وخطط الدفع الظاهرة في أداة الاختيار بيانات توضيحية غير مؤكدة. يرجى التواصل مع فريق فيستا جاردن للحصول على التفاصيل المعتمدة."
        : "Note: Prices, availability and payment plans shown in this selector are illustrative and unverified. Contact Vista Garden for confirmed details."}
    </p>
    <iframe title="Vista Garden interactive masterplan" src="/demo/selector/index.html"
      className="block h-[calc(100svh-96px)] min-h-[620px] w-full border-0" allow="fullscreen" />
  </section>;
}
