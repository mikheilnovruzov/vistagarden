"use client";

import { useEffect, useState } from "react";

type Lang = "en" | "ka" | "ru" | "ar";
const copy: Record<Lang, Record<string,string>> = {
  en: { nav1:"The vision",nav2:"Lifestyle",nav3:"Residences",nav4:"Location",contact:"Get in touch",tag:"A place to feel at home",title:"Room to breathe.\nSpace to belong.",intro:"A thoughtful residential setting where greenery, architecture and everyday life come together.",explore:"Discover Vista Garden",scroll:"Scroll to explore",vision:"A calmer kind of living",visionText:"Come home to a setting shaped by nature. Open spaces, considered details and a sense of connection create a place to slow down and enjoy the everyday.",nature:"Closer to nature",natureText:"Green surroundings invite you to pause, recharge and find a little more balance in every day.",design:"Designed with care",designText:"A considered approach to architecture and shared spaces, made for comfort today and tomorrow.",community:"A sense of belonging",communityText:"Spaces that bring people together while leaving room for privacy, quiet and your own rhythm.",life:"Life, with more room",lifeText:"From a quiet morning to an evening with friends, discover a residential atmosphere made around the moments that matter.",residences:"Find your place",residencesText:"Explore the possibilities and speak with our team about the home that feels right for you.",plans:"Explore residences",location:"A connected setting",locationText:"Enjoy the balance of a peaceful residential atmosphere and convenient connections to the places you need.",contactTitle:"Let's start a conversation",contactText:"Tell us a little about what you are looking for. Our team will be happy to help you take the next step.",name:"Your name",phone:"Phone number",email:"Email address",message:"How can we help?",send:"Send enquiry",privacy:"By submitting, you agree that our team may contact you about your enquiry.",address:"Vista Garden · Georgia",rights:"All rights reserved.",success:"Thank you. If the enquiry email is configured, your email app will open. Otherwise, the form is awaiting the official sales email setup."},
  ka: { nav1:"კონცეფცია",nav2:"ცხოვრების სტილი",nav3:"საცხოვრებელი",nav4:"მდებარეობა",contact:"დაგვიკავშირდით",tag:"ადგილი, რომელსაც სახლს უწოდებთ",title:"სივრცე სუნთქვისთვის.\nადგილი თქვენთვის.",intro:"საცხოვრებელი გარემო, სადაც სიმწვანე, არქიტექტურა და ყოველდღიური ცხოვრება ჰარმონიულად ერთიანდება.",explore:"აღმოაჩინეთ Vista Garden",scroll:"დაათვალიერეთ",vision:"ცხოვრების უფრო მშვიდი რიტმი",visionText:"დაბრუნდით სახლში, სადაც ბუნება ყოველდღიურობის ნაწილია. ღია სივრცეები, გააზრებული დეტალები და გარემოსთან კავშირი ქმნის ადგილს დასვენებისა და ყოველდღიური მომენტებით ტკბობისთვის.",nature:"ბუნებასთან ახლოს",natureText:"მწვანე გარემო გთავაზობთ პაუზას, განტვირთვას და ყოველდღიურ ბალანსს.",design:"ზრუნვით შექმნილი დიზაინი",designText:"არქიტექტურისა და საერთო სივრცეების გააზრებული გადაწყვეტა დღევანდელი და მომავალი კომფორტისთვის.",community:"კუთვნილების შეგრძნება",communityText:"სივრცეები ადამიანების შესახვედრად და ამავდროულად პირადი სიმშვიდისა და თავისუფლებისთვის.",life:"მეტი სივრცე ცხოვრებისთვის",lifeText:"მშვიდი დილიდან მეგობრებთან გატარებულ საღამომდე — გარემო მნიშვნელოვანი მომენტებისთვის.",residences:"იპოვეთ თქვენი ადგილი",residencesText:"გაეცანით შესაძლებლობებს და ჩვენი გუნდის დახმარებით შეარჩიეთ თქვენთვის სასურველი სახლი.",plans:"საცხოვრებლების ნახვა",location:"კომფორტული მდებარეობა",locationText:"მშვიდი საცხოვრებელი გარემო და მოსახერხებელი კავშირი თქვენთვის საჭირო ადგილებთან.",contactTitle:"დავიწყოთ საუბარი",contactText:"მოგვიყევით, რას ეძებთ. ჩვენი გუნდი სიამოვნებით დაგეხმარებათ შემდეგი ნაბიჯის გადადგმაში.",name:"თქვენი სახელი",phone:"ტელეფონის ნომერი",email:"ელფოსტა",message:"რით შეგვიძლია დაგეხმაროთ?",send:"შეტყობინების გაგზავნა",privacy:"გაგზავნით ეთანხმებით, რომ დაგიკავშირდეთ ჩვენი გუნდი.",address:"Vista Garden · საქართველო",rights:"ყველა უფლება დაცულია.",success:"გმადლობთ. თქვენი ელფოსტის აპლიკაცია გაიხსნება შეტყობინებით.",pending:"ფორმა გააქტიურდება ოფიციალური საკონტაქტო ელფოსტის დადასტურების შემდეგ."},
  ru: { nav1:"Концепция",nav2:"Образ жизни",nav3:"Резиденции",nav4:"Расположение",contact:"Связаться",tag:"Место, которое станет домом",title:"Пространство для жизни.\nМесто для вас.",intro:"Продуманная жилая среда, где зелень, архитектура и повседневная жизнь соединяются в гармонии.",explore:"Откройте Vista Garden",scroll:"Листайте вниз",vision:"Более спокойный ритм жизни",visionText:"Возвращайтесь домой в окружение природы. Открытые пространства, продуманные детали и чувство единения создают место, где можно замедлиться и наслаждаться каждым днём.",nature:"Ближе к природе",natureText:"Зелёное окружение помогает остановиться, восстановить силы и обрести баланс.",design:"Продуманный дизайн",designText:"Внимательный подход к архитектуре и общим пространствам для комфорта сегодня и завтра.",community:"Чувство общности",communityText:"Пространства для общения, где также остаётся место для уединения и личного ритма.",life:"Больше пространства для жизни",lifeText:"От тихого утра до вечера с друзьями — атмосфера для моментов, которые важны.",residences:"Найдите своё место",residencesText:"Изучите возможности и обсудите с нашей командой выбор подходящего дома.",plans:"Смотреть резиденции",location:"Удобное расположение",locationText:"Сочетание спокойной жилой атмосферы и удобной связи с нужными вам местами.",contactTitle:"Давайте поговорим",contactText:"Расскажите, что вы ищете. Наша команда поможет сделать следующий шаг.",name:"Ваше имя",phone:"Телефон",email:"Электронная почта",message:"Чем мы можем помочь?",send:"Отправить запрос",privacy:"Отправляя форму, вы соглашаетесь на связь с вами по вашему запросу.",address:"Vista Garden · Грузия",rights:"Все права защищены.",success:"Спасибо. Откроется почтовое приложение с вашим запросом.",pending:"Форма будет активирована после подтверждения официального адреса электронной почты."},
  ar: { nav1:"الرؤية",nav2:"أسلوب الحياة",nav3:"المساكن",nav4:"الموقع",contact:"تواصل معنا",tag:"مكان تشعر فيه أنك في بيتك",title:"مساحة للتنفس.\nومكان تنتمي إليه.",intro:"مجتمع سكني مدروس يجمع بين المساحات الخضراء والهندسة المعمارية وتفاصيل الحياة اليومية.",explore:"اكتشفوا فيستا غاردن",scroll:"اكتشف المزيد",vision:"حياة بإيقاع أكثر هدوءاً",visionText:"عودوا إلى منزل تحيط به الطبيعة. مساحات مفتوحة وتفاصيل مدروسة وأجواء من الترابط تمنحكم مكاناً للاسترخاء والاستمتاع بكل يوم.",nature:"أقرب إلى الطبيعة",natureText:"مساحات خضراء تدعوكم للتوقف واستعادة النشاط وتحقيق التوازن.",design:"تصميم بعناية",designText:"رؤية مدروسة للهندسة المعمارية والمساحات المشتركة لراحة اليوم والغد.",community:"روح الانتماء",communityText:"مساحات تجمع الناس مع الحفاظ على الخصوصية والهدوء وإيقاعكم الخاص.",life:"مساحة أكبر للحياة",lifeText:"من صباح هادئ إلى أمسية مع الأصدقاء، أجواء تحتفي باللحظات المهمة.",residences:"اعثروا على مكانكم",residencesText:"استكشفوا الخيارات وتحدثوا مع فريقنا للعثور على المنزل المناسب لكم.",plans:"استكشفوا المساكن",location:"موقع يربطكم بكل شيء",locationText:"توازن بين أجواء سكنية هادئة وسهولة الوصول إلى الأماكن التي تحتاجون إليها.",contactTitle:"لنبدأ الحديث",contactText:"أخبرونا قليلاً عما تبحثون عنه. يسعد فريقنا بمساعدتكم في الخطوة التالية.",name:"الاسم",phone:"رقم الهاتف",email:"البريد الإلكتروني",message:"كيف يمكننا مساعدتكم؟",send:"إرسال الطلب",privacy:"بإرسال الطلب، توافقون على أن يتواصل معكم فريقنا بشأن استفساركم.",address:"فيستا غاردن · جورجيا",rights:"جميع الحقوق محفوظة.",success:"شكراً لكم. سيتم فتح تطبيق البريد الإلكتروني مع طلبكم.",pending:"سيتم تفعيل النموذج بعد تأكيد عنوان البريد الإلكتروني الرسمي للمبيعات."}
};

export default function Home() {
  const [lang,setLang]=useState<Lang>("en");
  const [menu,setMenu]=useState(false);
  const [sent,setSent]=useState(false);
  const t=copy[lang], rtl=lang==="ar";
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
  }, [lang, rtl]);
  const langs:Lang[]=["en","ka","ru","ar"];
  const mailto = (data:FormData) => {
    const subject=encodeURIComponent("Vista Garden website enquiry");
    const body=encodeURIComponent(`Name: ${data.get("name")}\nPhone: ${data.get("phone")}\nEmail: ${data.get("email")}\nMessage: ${data.get("message")}`);
    const salesEmail=process.env.NEXT_PUBLIC_SALES_EMAIL;
    if (!salesEmail) { setSent(true); return; }
    window.location.href=`mailto:${salesEmail}?subject=${subject}&body=${body}`;
    setSent(true);
  };
  return <main dir={rtl?"rtl":"ltr"} lang={lang}>
    <section className="hero" id="top">
      <header className="container nav-row" style={{position:"relative",zIndex:3,display:"flex",alignItems:"center",justifyContent:"space-between",paddingTop:28}}>
        <a href="#top" aria-label="Vista Garden home" style={{display:"flex",alignItems:"center",gap:11,color:"white"}}>
          <span style={{width:34,height:34,border:"1px solid #ffffffa0",display:"grid",placeItems:"center",fontFamily:"Georgia",fontSize:23}}>V</span>
          <span style={{fontFamily:"Manrope",fontSize:15,fontWeight:700,letterSpacing:".16em"}}>VISTA GARDEN</span>
        </a>
        <nav className="desktop-nav" style={{display:"flex",gap:30,alignItems:"center"}}>
          <a className="nav-link" href="#vision">{t.nav1}</a><a className="nav-link" href="#lifestyle">{t.nav2}</a><a className="nav-link" href="#residences">{t.nav3}</a><a className="nav-link" href="#location">{t.nav4}</a>
        </nav>
        <div style={{display:"flex",gap:14,alignItems:"center"}}>
          <select aria-label="Language" value={lang} onChange={e=>setLang(e.target.value as Lang)} style={{background:"transparent",color:"white",border:"1px solid #ffffff70",padding:"9px 8px",fontSize:11}}>
            {langs.map(l=><option key={l} value={l} style={{color:"#17251e"}}>{l.toUpperCase()}</option>)}
          </select>
          <a href="#contact" className="outline-btn desktop-nav">{t.contact}</a>
          <button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="Toggle menu" style={{background:"transparent",border:"1px solid #ffffff70",color:"white",padding:9}}>☰</button>
        </div>
      </header>
      {menu&&<nav style={{position:"absolute",zIndex:4,top:80,left:18,right:18,background:"#203e30",padding:22,display:"grid",gap:18}}><a href="#vision" onClick={()=>setMenu(false)}>{t.nav1}</a><a href="#lifestyle" onClick={()=>setMenu(false)}>{t.nav2}</a><a href="#residences" onClick={()=>setMenu(false)}>{t.nav3}</a><a href="#location" onClick={()=>setMenu(false)}>{t.nav4}</a><a href="#contact" onClick={()=>setMenu(false)}>{t.contact}</a></nav>}
      <div className="container hero-copy" style={{position:"relative",zIndex:2,height:"calc(100% - 85px)",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:rtl?"flex-end":"flex-start",maxWidth:1180}}>
        <p className="eyebrow" style={{color:"#d4dfc9",marginBottom:25}}>{t.tag}</p>
        <h1 className="display" style={{fontSize:"clamp(48px,7.4vw,92px)",lineHeight:1.02,letterSpacing:"-.055em",fontWeight:500,whiteSpace:"pre-line",maxWidth:850,margin:"0 0 25px"}}>{t.title}</h1>
        <p style={{fontSize:16,lineHeight:1.8,color:"#e5e9e2",maxWidth:520,margin:"0 0 34px"}}>{t.intro}</p>
        <a href="#vision" className="btn btn-light">{t.explore} <span aria-hidden>↗</span></a>
        <div style={{position:"absolute",bottom:38,left:rtl?"auto":0,right:rtl?0:"auto",fontSize:10,letterSpacing:".18em",textTransform:"uppercase",color:"#d6ded4"}}>↓ &nbsp; {t.scroll}</div>
      </div>
    </section>
    <section className="section" id="vision">
      <div className="container" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:70,alignItems:"center"}}>
        <div><p className="eyebrow">01 / VISTA GARDEN</p><h2 className="section-title" style={{margin:"22px 0 24px"}}>{t.vision}</h2><p style={{fontSize:16,lineHeight:1.9,color:"var(--muted)",maxWidth:490}}>{t.visionText}</p><a href="#lifestyle" style={{display:"inline-block",marginTop:24,borderBottom:"1px solid var(--forest)",paddingBottom:8,fontSize:12,letterSpacing:".1em",textTransform:"uppercase"}}>{t.explore} ↗</a></div>
        <div style={{height:490,background:'url("https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85") center/cover'}} aria-label="Warm modern residential interior"/>
      </div>
    </section>
    <section id="lifestyle" style={{background:"#eae9e1",padding:"90px 0"}}>
      <div className="container"><p className="eyebrow">02 / THE EVERYDAY</p><h2 className="section-title" style={{maxWidth:650,margin:"20px 0 48px"}}>{t.life}</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:18}}>
          {[
            ["https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80",t.nature,t.natureText],
            ["https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80",t.design,t.designText],
            ["https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=80",t.community,t.communityText]
          ].map(([img,title,desc])=><article key={title}><div style={{height:260,backgroundImage:`url("${img}")`,backgroundSize:"cover",backgroundPosition:"center"}}/><h3 style={{fontFamily:"Manrope",fontSize:20,fontWeight:600,margin:"22px 0 10px"}}>{title}</h3><p style={{fontSize:14,lineHeight:1.8,color:"var(--muted)",margin:0}}>{desc}</p></article>)}
        </div>
      </div>
    </section>
    <section className="section" id="residences">
      <div className="container" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:65,alignItems:"center"}}>
        <div style={{height:510,background:'url("https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85") center/cover'}}/>
        <div><p className="eyebrow">03 / YOUR HOME</p><h2 className="section-title" style={{margin:"20px 0"}}>{t.residences}</h2><p style={{fontSize:16,lineHeight:1.9,color:"var(--muted)"}}>{t.residencesText}</p><a href="#contact" className="btn" style={{marginTop:22}}>{t.plans} ↗</a></div>
      </div>
    </section>
    <section id="location" style={{background:"#243f31",color:"white",padding:"88px 0"}}>
      <div className="container" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:50,alignItems:"center"}}>
        <div><p className="eyebrow" style={{color:"#c3d1b9"}}>04 / LOCATION</p><h2 className="section-title" style={{margin:"20px 0"}}>{t.location}</h2><p style={{color:"#d2dbd3",fontSize:16,lineHeight:1.9,maxWidth:470}}>{t.locationText}</p></div>
        <div style={{minHeight:300,border:"1px solid #ffffff35",display:"grid",placeItems:"center",padding:30,textAlign:"center",background:"linear-gradient(135deg,#ffffff0d,#ffffff03)"}}><div><div style={{fontSize:32,marginBottom:12}}>⌖</div><p style={{fontFamily:"Manrope",letterSpacing:".16em",fontSize:14}}>VISTA GARDEN</p><p style={{fontSize:12,color:"#c5d0c7"}}>{t.address}</p><p style={{fontSize:11,color:"#aebdb1",maxWidth:260}}>Location details and map will be added once the official project address is confirmed.</p></div></div>
      </div>
    </section>
    <section className="section" id="contact">
      <div className="container" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:80}}>
        <div><p className="eyebrow">05 / CONTACT</p><h2 className="section-title" style={{margin:"20px 0"}}>{t.contactTitle}</h2><p style={{fontSize:16,lineHeight:1.9,color:"var(--muted)",maxWidth:420}}>{t.contactText}</p><p style={{marginTop:38,fontSize:13,color:"var(--muted)"}}>{t.address}</p></div>
        <form onSubmit={e=>{e.preventDefault();mailto(new FormData(e.currentTarget));}} style={{display:"grid",gap:20}}>
          <input className="input" name="name" placeholder={t.name} required/>
          <input className="input" name="phone" placeholder={t.phone} required/>
          <input className="input" name="email" type="email" placeholder={t.email}/>
          <textarea className="input" name="message" placeholder={t.message} rows={3}/>
          <button className="btn" type="submit" style={{justifySelf:"start",border:0,cursor:"pointer"}}>{t.send} ↗</button>
          <p style={{fontSize:11,color:"var(--muted)",lineHeight:1.6}}>{sent?(process.env.NEXT_PUBLIC_SALES_EMAIL?t.success:t.pending):t.privacy}</p>
        </form>
      </div>
    </section>
    <footer style={{background:"#172a20",color:"white",padding:"30px 0"}}>
      <div className="container" style={{display:"flex",justifyContent:"space-between",gap:20,flexWrap:"wrap",alignItems:"center"}}>
        <span style={{fontFamily:"Manrope",fontWeight:700,letterSpacing:".15em",fontSize:13}}>VISTA GARDEN</span><span style={{fontSize:11,color:"#b7c4b9"}}>© {new Date().getFullYear()} Vista Garden. {t.rights}</span><a href="#top" style={{fontSize:11,color:"#d1d8d0"}}>BACK TO TOP ↑</a>
      </div>
    </footer>
    <style jsx>{`@media(max-width:760px){#vision .container,#residences .container,#location .container,#contact .container{grid-template-columns:1fr!important;gap:35px!important}#vision .container>div:last-child,#residences .container>div:first-child{height:330px!important}#lifestyle .container>div:last-child{grid-template-columns:1fr!important;gap:35px!important}#lifestyle .container>div:last-child article>div{height:230px!important}#contact form{gap:15px!important}}`}</style>
  </main>;
}
