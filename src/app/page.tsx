"use client";

import { useState, type FormEvent } from "react";

type Lang = "en" | "ka" | "ru" | "ar";

const content: Record<Lang, Record<string, string>> = {
  en: {
    vision: "The vision", lifestyle: "Lifestyle", homes: "Residences", location: "Location", contact: "Get in touch",
    tag: "A place to feel at home", title: "Room to breathe.\nSpace to belong.",
    intro: "A thoughtful residential setting where greenery, architecture and everyday life come together.",
    explore: "Discover Vista Garden", scroll: "Scroll to explore", chapter: "A calmer kind of living",
    chapterText: "Come home to a setting shaped by nature. Open spaces, considered details and a sense of connection create a place to slow down and enjoy the everyday.",
    life: "Life, with more room", nature: "Closer to nature", natureText: "Green surroundings invite you to pause, recharge and find a little more balance in every day.",
    design: "Designed with care", designText: "A considered approach to architecture and shared spaces, made for comfort today and tomorrow.",
    community: "A sense of belonging", communityText: "Spaces that bring people together while leaving room for privacy, quiet and your own rhythm.",
    homesTitle: "Find your place", homesText: "Explore the possibilities and speak with our team about the home that feels right for you.",
    enquire: "Enquire about residences", locationTitle: "A connected setting",
    locationText: "Enjoy the balance of a peaceful residential atmosphere and convenient connections to the places you need.",
    locationNote: "Speak with our team for project location details.",
    contactTitle: "Let's start a conversation", contactText: "Tell us a little about what you are looking for. Our team will be happy to help you take the next step.",
    name: "Your name", phone: "Phone number", email: "Email address", message: "How can we help?",
    send: "Send enquiry", privacy: "By submitting, you agree that our team may contact you about your enquiry.",
    address: "Vista Garden · Georgia", rights: "All rights reserved.", back: "Back to top",
    sent: "Your email app will open with your enquiry. If it does not, write to info@vistagarden.ge.",
    mail: "Email us", locationLabel: "THE SETTING", homesLabel: "YOUR NEXT CHAPTER", lifeLabel: "THE EVERYDAY"
  },
  ka: {
    vision: "კონცეფცია", lifestyle: "ცხოვრების სტილი", homes: "საცხოვრებელი", location: "მდებარეობა", contact: "დაგვიკავშირდით",
    tag: "ადგილი, რომელსაც სახლს უწოდებთ", title: "სივრცე სუნთქვისთვის.\nადგილი თქვენთვის.",
    intro: "საცხოვრებელი გარემო, სადაც სიმწვანე, არქიტექტურა და ყოველდღიური ცხოვრება ჰარმონიულად ერთიანდება.",
    explore: "აღმოაჩინეთ Vista Garden", scroll: "დაათვალიერეთ", chapter: "ცხოვრების უფრო მშვიდი რიტმი",
    chapterText: "დაბრუნდით სახლში, სადაც ბუნება ყოველდღიურობის ნაწილია. ღია სივრცეები, გააზრებული დეტალები და გარემოსთან კავშირი ქმნის ადგილს დასვენებისა და ყოველდღიური მომენტებით ტკბობისთვის.",
    life: "მეტი სივრცე ცხოვრებისთვის", nature: "ბუნებასთან ახლოს", natureText: "მწვანე გარემო გთავაზობთ პაუზას, განტვირთვას და ყოველდღიურ ბალანსს.",
    design: "ზრუნვით შექმნილი დიზაინი", designText: "არქიტექტურისა და საერთო სივრცეების გააზრებული გადაწყვეტა დღევანდელი და მომავალი კომფორტისთვის.",
    community: "კუთვნილების შეგრძნება", communityText: "სივრცეები ადამიანების შესახვედრად და ამავდროულად პირადი სიმშვიდისა და თავისუფლებისთვის.",
    homesTitle: "იპოვეთ თქვენი ადგილი", homesText: "გაეცანით შესაძლებლობებს და ჩვენი გუნდის დახმარებით შეარჩიეთ თქვენთვის სასურველი სახლი.",
    enquire: "საცხოვრებლების შესახებ", locationTitle: "კომფორტული მდებარეობა",
    locationText: "მშვიდი საცხოვრებელი გარემო და მოსახერხებელი კავშირი თქვენთვის საჭირო ადგილებთან.",
    locationNote: "პროექტის მდებარეობის დეტალებისთვის დაუკავშირდით ჩვენს გუნდს.",
    contactTitle: "დავიწყოთ საუბარი", contactText: "მოგვიყევით, რას ეძებთ. ჩვენი გუნდი სიამოვნებით დაგეხმარებათ შემდეგი ნაბიჯის გადადგმაში.",
    name: "თქვენი სახელი", phone: "ტელეფონის ნომერი", email: "ელფოსტა", message: "რით შეგვიძლია დაგეხმაროთ?",
    send: "შეტყობინების გაგზავნა", privacy: "გაგზავნით ეთანხმებით, რომ დაგიკავშირდეთ ჩვენი გუნდი.",
    address: "Vista Garden · საქართველო", rights: "ყველა უფლება დაცულია.", back: "ზემოთ დაბრუნება",
    sent: "თქვენი ელფოსტის აპლიკაცია გაიხსნება შეტყობინებით. თუ არ გაიხსნა, მოგვწერეთ info@vistagarden.ge.",
    mail: "მოგვწერეთ", locationLabel: "გარემო", homesLabel: "თქვენი ახალი ეტაპი", lifeLabel: "ყოველდღიურობა"
  },
  ru: {
    vision: "Концепция", lifestyle: "Образ жизни", homes: "Резиденции", location: "Расположение", contact: "Связаться",
    tag: "Место, которое станет домом", title: "Пространство для жизни.\nМесто для вас.",
    intro: "Продуманная жилая среда, где зелень, архитектура и повседневная жизнь соединяются в гармонии.",
    explore: "Откройте Vista Garden", scroll: "Листайте вниз", chapter: "Более спокойный ритм жизни",
    chapterText: "Возвращайтесь домой в окружение природы. Открытые пространства, продуманные детали и чувство единения создают место, где можно замедлиться и наслаждаться каждым днём.",
    life: "Больше пространства для жизни", nature: "Ближе к природе", natureText: "Зелёное окружение помогает остановиться, восстановить силы и обрести баланс.",
    design: "Продуманный дизайн", designText: "Внимательный подход к архитектуре и общим пространствам для комфорта сегодня и завтра.",
    community: "Чувство общности", communityText: "Пространства для общения, где также остаётся место для уединения и личного ритма.",
    homesTitle: "Найдите своё место", homesText: "Изучите возможности и обсудите с нашей командой выбор подходящего дома.",
    enquire: "Узнать о резиденциях", locationTitle: "Удобное расположение",
    locationText: "Сочетание спокойной жилой атмосферы и удобной связи с нужными вам местами.",
    locationNote: "Уточните расположение проекта у нашей команды.",
    contactTitle: "Давайте поговорим", contactText: "Расскажите, что вы ищете. Наша команда поможет сделать следующий шаг.",
    name: "Ваше имя", phone: "Телефон", email: "Электронная почта", message: "Чем мы можем помочь?",
    send: "Отправить запрос", privacy: "Отправляя форму, вы соглашаетесь на связь с вами по вашему запросу.",
    address: "Vista Garden · Грузия", rights: "Все права защищены.", back: "Наверх",
    sent: "Откроется почтовое приложение с вашим запросом. Если этого не произойдёт, напишите на info@vistagarden.ge.",
    mail: "Написать нам", locationLabel: "ОКРУЖЕНИЕ", homesLabel: "ВАША НОВАЯ ГЛАВА", lifeLabel: "ПОВСЕДНЕВНАЯ ЖИЗНЬ"
  },
  ar: {
    vision: "الرؤية", lifestyle: "أسلوب الحياة", homes: "المساكن", location: "الموقع", contact: "تواصل معنا",
    tag: "مكان تشعر فيه أنك في بيتك", title: "مساحة للتنفس.\nومكان تنتمي إليه.",
    intro: "مجتمع سكني مدروس يجمع بين المساحات الخضراء والهندسة المعمارية وتفاصيل الحياة اليومية.",
    explore: "اكتشفوا فيستا غاردن", scroll: "اكتشف المزيد", chapter: "حياة بإيقاع أكثر هدوءاً",
    chapterText: "عودوا إلى منزل تحيط به الطبيعة. مساحات مفتوحة وتفاصيل مدروسة وأجواء من الترابط تمنحكم مكاناً للاسترخاء والاستمتاع بكل يوم.",
    life: "مساحة أكبر للحياة", nature: "أقرب إلى الطبيعة", natureText: "مساحات خضراء تدعوكم للتوقف واستعادة النشاط وتحقيق التوازن.",
    design: "تصميم بعناية", designText: "رؤية مدروسة للهندسة المعمارية والمساحات المشتركة لراحة اليوم والغد.",
    community: "روح الانتماء", communityText: "مساحات تجمع الناس مع الحفاظ على الخصوصية والهدوء وإيقاعكم الخاص.",
    homesTitle: "اعثروا على مكانكم", homesText: "استكشفوا الخيارات وتحدثوا مع فريقنا للعثور على المنزل المناسب لكم.",
    enquire: "استفسروا عن المساكن", locationTitle: "موقع يربطكم بكل شيء",
    locationText: "توازن بين أجواء سكنية هادئة وسهولة الوصول إلى الأماكن التي تحتاجون إليها.",
    locationNote: "تواصلوا مع فريقنا للحصول على تفاصيل موقع المشروع.",
    contactTitle: "لنبدأ الحديث", contactText: "أخبرونا قليلاً عما تبحثون عنه. يسعد فريقنا بمساعدتكم في الخطوة التالية.",
    name: "الاسم", phone: "رقم الهاتف", email: "البريد الإلكتروني", message: "كيف يمكننا مساعدتكم؟",
    send: "إرسال الطلب", privacy: "بإرسال الطلب، توافقون على أن يتواصل معكم فريقنا بشأن استفساركم.",
    address: "فيستا غاردن · جورجيا", rights: "جميع الحقوق محفوظة.", back: "العودة للأعلى",
    sent: "سيتم فتح تطبيق البريد الإلكتروني مع طلبكم. إذا لم يحدث ذلك، راسلونا على info@vistagarden.ge.",
    mail: "راسلونا", locationLabel: "الموقع", homesLabel: "خطوتكم القادمة", lifeLabel: "الحياة اليومية"
  }
};

const images = {
  hero: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=90",
  nature: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=85",
  design: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
  community: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1000&q=85",
  home: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90"
};

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const t = content[lang];
  const rtl = lang === "ar";
  const nav = [
    ["#vision", t.vision], ["#lifestyle", t.lifestyle], ["#residences", t.homes], ["#location", t.location]
  ];
  function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent("Vista Garden website enquiry");
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nPhone: ${data.get("phone")}\nEmail: ${data.get("email")}\nMessage: ${data.get("message")}`
    );
    window.location.href = `mailto:info@vistagarden.ge?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <main lang={lang} dir={rtl ? "rtl" : "ltr"}>
      <section className="hero" id="top" style={{ backgroundImage: `linear-gradient(90deg,rgba(10,25,18,.72),rgba(10,25,18,.13)),linear-gradient(0deg,rgba(10,25,18,.42),transparent 52%),url("${images.hero}")` }}>
        <header className="site-header container">
          <a className="brand" href="#top" aria-label="Vista Garden home">
            <span className="brand-mark">V</span><span>VISTA GARDEN</span>
          </a>
          <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
            {nav.map(([href, label]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
            <a className="mobile-contact" href="#contact" onClick={() => setMenuOpen(false)}>{t.contact}</a>
          </nav>
          <div className="header-actions">
            <label className="language-picker">
              <span className="sr-only">Choose language</span>
              <select value={lang} onChange={e => setLang(e.target.value as Lang)} aria-label="Choose language">
                <option value="en">EN</option><option value="ka">KA</option><option value="ru">RU</option><option value="ar">AR</option>
              </select>
            </label>
            <a className="header-cta" href="#contact">{t.contact}<span>↗</span></a>
            <button className="menu-toggle" type="button" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
              <span></span><span></span>
            </button>
          </div>
        </header>
        <div className="hero-inner container">
          <p className="eyebrow light">{t.tag}</p>
          <h1>{t.title}</h1>
          <p className="hero-intro">{t.intro}</p>
          <a className="button button-light" href="#vision">{t.explore}<span>↗</span></a>
          <div className="hero-scroll"><span></span>{t.scroll}</div>
        </div>
        <div className="hero-index">01 <i></i> 04</div>
      </section>

      <section className="intro-section section-pad" id="vision">
        <div className="container intro-grid">
          <div className="intro-copy">
            <p className="eyebrow">01 / VISTA GARDEN</p>
            <h2>{t.chapter}</h2>
            <p className="body-copy">{t.chapterText}</p>
            <a className="text-link" href="#lifestyle">{t.explore}<span>↗</span></a>
          </div>
          <div className="intro-image image-frame">
            <img src={images.home} alt="Warm, light-filled contemporary residential interior" />
            <span className="image-caption">A PLACE TO FEEL AT HOME</span>
          </div>
        </div>
      </section>

      <section className="lifestyle-section section-pad" id="lifestyle">
        <div className="container">
          <div className="section-heading">
            <div><p className="eyebrow">02 / {t.lifeLabel}</p><h2>{t.life}</h2></div>
            <p>{t.intro}</p>
          </div>
          <div className="lifestyle-grid">
            <article className="lifestyle-card">
              <div className="card-image"><img src={images.nature} alt="Green woodland and natural surroundings" /></div>
              <div className="card-copy"><span>01</span><div><h3>{t.nature}</h3><p>{t.natureText}</p></div></div>
            </article>
            <article className="lifestyle-card">
              <div className="card-image"><img src={images.design} alt="Thoughtfully designed contemporary living space" /></div>
              <div className="card-copy"><span>02</span><div><h3>{t.design}</h3><p>{t.designText}</p></div></div>
            </article>
            <article className="lifestyle-card">
              <div className="card-image"><img src={images.community} alt="Family spending time together outdoors" /></div>
              <div className="card-copy"><span>03</span><div><h3>{t.community}</h3><p>{t.communityText}</p></div></div>
            </article>
          </div>
        </div>
      </section>

      <section className="residences-section section-pad" id="residences">
        <div className="container residences-grid">
          <div className="residences-image image-frame"><img src={images.hero} alt="Contemporary residential architecture and landscaped surroundings" /></div>
          <div className="residences-copy">
            <p className="eyebrow">03 / {t.homesLabel}</p>
            <h2>{t.homesTitle}</h2>
            <p className="body-copy">{t.homesText}</p>
            <a className="button button-dark" href="#contact">{t.enquire}<span>↗</span></a>
            <p className="small-note">VISTA GARDEN · GEORGIA</p>
          </div>
        </div>
      </section>

      <section className="location-section section-pad" id="location">
        <div className="container location-grid">
          <div><p className="eyebrow light">04 / {t.locationLabel}</p><h2>{t.locationTitle}</h2><p>{t.locationText}</p><a className="text-link light-link" href="#contact">{t.contact}<span>↗</span></a></div>
          <div className="location-panel">
            <span className="location-symbol">⌖</span>
            <span className="location-name">VISTA GARDEN</span>
            <p>{t.address}</p>
            <small>{t.locationNote}</small>
          </div>
        </div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="container contact-grid">
          <div className="contact-copy">
            <p className="eyebrow">05 / CONTACT</p><h2>{t.contactTitle}</h2><p className="body-copy">{t.contactText}</p>
            <a className="email-link" href="mailto:info@vistagarden.ge">info@vistagarden.ge <span>↗</span></a>
            <p className="contact-address">{t.address}</p>
          </div>
          <form className="contact-form" onSubmit={submitEnquiry}>
            <label>{t.name}<input name="name" autoComplete="name" required /></label>
            <label>{t.phone}<input name="phone" type="tel" autoComplete="tel" required /></label>
            <label>{t.email}<input name="email" type="email" autoComplete="email" /></label>
            <label>{t.message}<textarea name="message" rows={3} /></label>
            <button className="button button-dark submit-button" type="submit">{t.send}<span>↗</span></button>
            <p className="form-note" aria-live="polite">{sent ? t.sent : t.privacy}</p>
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="brand footer-brand" href="#top"><span className="brand-mark">V</span><span>VISTA GARDEN</span></a>
          <span className="footer-address">{t.address}</span>
          <span className="copyright">© {new Date().getFullYear()} Vista Garden. {t.rights}</span>
          <a className="back-top" href="#top">{t.back} ↑</a>
        </div>
      </footer>
    </main>
  );
}
