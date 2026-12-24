"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowUpRight, Map, Trees } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";

const views = { day: "/demo/selector/img/vg-masterplan-day-1920.avif", night: "/demo/selector/img/vg-masterplan-night-1920.avif" };

export function VistaHome({ lang }: { lang: Locale }) {
  const [scene, setScene] = useState<"day" | "night">("day");
  const ar = lang === "ar";
  const c = ar ? {
    eyebrow: "مجتمع سكني تحيط به الطبيعة", title: "حياة أكثر هدوءاً،", title2: "في مكان تنتمي إليه.",
    intro: "اكتشف فيستا جاردن — مخططاً سكنياً يجمع بين المساحات الخضراء والبيوت المصممة للحياة اليومية.",
    explore: "استكشف المخطط", homes: "اكتشف المنازل", masterplan: "المخطط الرئيسي",
    heading: "شاهد المجتمع من منظور جديد", detail: "استكشف توزيع المباني والمساحات المفتوحة، واختر المبنى والمنزل الذي تريد معرفة المزيد عنه.",
    day: "نهار", night: "ليل", design: "تصميم يفسح المجال للطبيعة",
    discover: "ابدأ الاستكشاف", contact: "تواصل معنا", contactText: "هل ترغب في معرفة المزيد عن فيستا جاردن؟ يسعد فريقنا بمساعدتك.",
  } : {
    eyebrow: "A residential community shaped by nature", title: "A calmer way to live,", title2: "a place to call home.",
    intro: "Discover Vista Garden — a considered residential masterplan bringing homes and green spaces together.",
    explore: "Explore the masterplan", homes: "Discover the homes", masterplan: "The masterplan",
    heading: "See the community from a new perspective", detail: "Explore the building layout and open spaces, then select a building and a home to discover more.",
    day: "Day", night: "Night", design: "Designed around the landscape",
    discover: "Start exploring", contact: "Talk to our team", contactText: "Would you like to know more about Vista Garden? Our team will be happy to help.",
  };
  const base = `/${lang}`;
  return <div className={ar ? "rtl" : ""}>
    <section className="relative isolate flex min-h-[min(850px,calc(100svh-64px))] items-end overflow-hidden bg-[#17251e] text-white">
      <Image src={views.day} alt="Vista Garden residential masterplan" fill priority sizes="100vw" className="absolute inset-0 -z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101d16]/85 via-[#101d16]/35 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101d16]/65 via-transparent to-[#101d16]/10" />
      <div className="wrap relative z-10 w-full pb-20 pt-24 md:pb-28">
        <p className="mb-6 text-[11px] font-semibold uppercase tracking-[.24em] text-[#d4ddc9]">{c.eyebrow}</p>
        <h1 className="display max-w-4xl text-[clamp(3.2rem,8vw,7.8rem)] leading-[.98] tracking-[-.055em]">{c.title}<br/><span className="text-[#d5dfca]">{c.title2}</span></h1>
        <p className="mt-7 max-w-xl text-base leading-8 text-white/80 md:text-lg">{c.intro}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href={`${base}/masterplan`} className="btn min-h-14 bg-[#dce5d2] px-6 text-[#1a3024] hover:bg-white">{c.explore}<ArrowUpRight size={17}/></Link>
          <Link href={`${base}/properties`} className="btn min-h-14 border border-white/55 bg-white/5 px-6 text-white hover:bg-white/15">{c.homes}</Link>
        </div>
        <a href="#masterplan-preview" className="mt-16 inline-flex items-center gap-3 text-[10px] uppercase tracking-[.2em] text-white/70"><ArrowDown size={15}/>{c.masterplan}</a>
      </div>
      <div className="pointer-events-none absolute bottom-7 end-8 hidden text-[10px] uppercase tracking-[.22em] text-white/55 md:block">VISTA GARDEN · RESIDENTIAL MASTERPLAN</div>
    </section>
    <section id="masterplan-preview" className="bg-[#f2f0e8] py-20 text-[#18271f] md:py-28">
      <div className="wrap">
        <div className="mb-10 grid gap-6 md:grid-cols-[1fr_.7fr] md:items-end">
          <div><p className="mb-4 text-[10px] font-bold uppercase tracking-[.22em] text-[#71866b]">{c.masterplan}</p><h2 className="display max-w-3xl text-[clamp(2.3rem,5vw,5rem)] leading-[1.02] tracking-[-.045em]">{c.heading}</h2></div>
          <div className="flex flex-col gap-6 md:items-end"><p className="max-w-md text-sm leading-7 text-[#59645b]">{c.detail}</p>
            <div className="inline-flex border border-[#c7cbbf] p-1" role="group" aria-label="Masterplan lighting">
              <button type="button" onClick={() => setScene("day")} aria-pressed={scene === "day"} className={`px-5 py-2 text-xs font-semibold ${scene === "day" ? "bg-[#254b39] text-white" : "text-[#425247]"}`}>{c.day}</button>
              <button type="button" onClick={() => setScene("night")} aria-pressed={scene === "night"} className={`px-5 py-2 text-xs font-semibold ${scene === "night" ? "bg-[#254b39] text-white" : "text-[#425247]"}`}>{c.night}</button>
            </div>
          </div>
        </div>
        <Link href={`${base}/masterplan`} className="group relative block overflow-hidden bg-[#d7d9ce]">
          <div className="relative aspect-[16/9] w-full"><Image key={scene} src={views[scene]} alt={`Vista Garden masterplan — ${scene} view`} fill sizes="(min-width: 1280px) 1180px, 94vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.015]" /></div>
          <span className="absolute bottom-5 end-5 inline-flex items-center gap-3 bg-[#17251e] px-5 py-4 text-xs font-semibold uppercase tracking-[.12em] text-white">{c.discover}<ArrowUpRight size={16}/></span>
        </Link>
        <div className="mt-5 flex flex-wrap justify-between gap-4 border-t border-[#c9cbbf] pt-5 text-[10px] uppercase tracking-[.16em] text-[#687367]"><span>62 · {ar ? "مبنى" : "building blocks"}</span><span>166 · {ar ? "منزل" : "homes in plan data"}</span><span>41 · {ar ? "مخطط طابق" : "floor plans"}</span></div>
      </div>
    </section>
    <section className="bg-[#e6e8df] py-20 md:py-28">
      <div className="wrap grid gap-12 md:grid-cols-[.85fr_1.15fr] md:items-center">
        <div><p className="mb-4 text-[10px] font-bold uppercase tracking-[.22em] text-[#71866b]">{ar ? "المجتمع" : "Community"}</p><h2 className="display text-[clamp(2.4rem,5vw,5rem)] leading-[1.02] tracking-[-.045em]">{c.design}</h2><p className="mt-6 max-w-lg text-sm leading-8 text-[#59645b]">{c.detail}</p><Link href={`${base}/masterplan`} className="mt-8 inline-flex items-center gap-3 border-b border-[#254b39] pb-2 text-xs font-bold uppercase tracking-[.12em] text-[#254b39]">{c.discover}<ArrowUpRight size={16}/></Link></div>
        <div className="grid grid-cols-2 gap-3">
          <div className="relative col-span-2 aspect-[16/8] overflow-hidden bg-[#cbd1c2]"><Image src={views.day} alt="Vista Garden masterplan landscape" fill sizes="(min-width: 768px) 55vw, 94vw" className="object-cover"/></div>
          <div className="flex min-h-36 flex-col justify-between bg-[#254b39] p-5 text-white md:p-7"><Trees size={22}/><span className="text-xs uppercase tracking-[.16em]">{ar ? "الطبيعة" : "Nature"}</span></div>
          <div className="flex min-h-36 flex-col justify-between bg-[#d6d9ce] p-5 text-[#254b39] md:p-7"><Map size={22}/><span className="text-xs uppercase tracking-[.16em]">{ar ? "المنازل" : "Homes"}</span></div>
        </div>
      </div>
    </section>
    <section className="bg-[#17251e] py-20 text-white md:py-24">
      <div className="wrap grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div><p className="mb-4 text-[10px] font-bold uppercase tracking-[.22em] text-[#a8b99f]">{c.contact}</p><h2 className="display max-w-2xl text-[clamp(2.5rem,5vw,5rem)] leading-[1.02] tracking-[-.045em]">{c.contactText}</h2></div>
        <Link href={`${base}/contact`} className="inline-flex min-h-14 items-center justify-center gap-3 bg-[#dce5d2] px-7 text-xs font-bold uppercase tracking-[.12em] text-[#1a3024] hover:bg-white">{c.contact}<ArrowUpRight size={17}/></Link>
      </div>
    </section>
  </div>;
}
