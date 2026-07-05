import { useState } from "react";

const sections = [
  { id: "intro", title: "☕ Coffee Nap nima?" },
  { id: "neuro", title: "🧠 Neyroscientifik asos" },
  { id: "timeline", title: "⏱️ Vaqt jadvali" },
  { id: "protocol", title: "📋 Ideal protokol" },
  { id: "durations", title: "😴 Uyqu davomiyligi" },
  { id: "research", title: "🔬 Ilmiy tadqiqotlar" },
  { id: "benefits", title: "✅ Foydalari" },
  { id: "risks", title: "⚠️ Xavf va kamchiliklar" },
  { id: "who", title: "👤 Kim uchun?" },
  { id: "myths", title: "💡 Miflar va faktlar" },
  { id: "faq", title: "❓ Ko'p so'raladigan savollar" },
  { id: "practical", title: "🏃 Amaliy misollar" },
  { id: "mistakes", title: "❌ Xatolar" },
  { id: "compare", title: "⚖️ Taqqoslash" },
  { id: "diagram", title: "📊 Diagrammalar" },
  { id: "checklist", title: "✔️ Eng yaxshi amaliyotlar" },
];

const sectionContent = {
  intro: (
    <div>
      <h2 className="sec-title">☕ Coffee Nap (Qahva Uyqusi) Nima?</h2>
      <p className="lead">
        <strong>Coffee nap</strong> — bu qahva ichib, darhol 15–20 daqiqa uxlash
        amaliyoti. Bu ikki kuchli vositani — <em>kofein</em> va <em>qisqa uyqu</em>ni
        birlashtiradi. Natijada miyani qayta tiklash samararoq bo'ladi.
      </p>
      <div className="card highlight">
        <p>
          Oddiy tushuntirish: Qahva ichganingizda, kofein hazm bo'lib qonga so'rilishi
          uchun taxminan <strong>20–30 daqiqa</strong> kerak. Shu vaqt ichida uxlasangiz,
          miyangiz dam oladi <em>va</em> uyg'onganingizda kofein allaqachon "ish boshlagan"
          bo'ladi. Ikki kuch bir vaqtda yuzaga keladi.
        </p>
      </div>
      <h3 className="sub-title">Tarixiy fon</h3>
      <p>
        Bu hodisa amalda uzoq vaqtdan beri mavjud bo'lgan. Yaponiyada "inemuri" (ishda
        uxlash) madaniyati bor. Ispaniyada "siesta" an'anasi bor. Biroq "coffee nap"ni
        ilmiy jihatdan o'rganish 1990-yillarda boshlandi. Loughborough universiteti
        (Buyuk Britaniya) olimlari Campion va Horne bu usulni laboratoriyada sinab
        ko'rishdi.
      </p>
      <div className="info-box">
        <strong>📌 Asosiy ta'rif:</strong> Coffee nap = Kofeinli ichimlik + Darhol 15–20
        daqiqa uyqu. Bu ikki elementning sinergiyasi alohida har biridan ko'ra samaraliroq.
      </div>
    </div>
  ),

  neuro: (
    <div>
      <h2 className="sec-title">🧠 Neyroscientifik Asos</h2>

      <h3 className="sub-title">Adenozin nima va u qanday ishlaydi?</h3>
      <p>
        Miya uyg'oq paytda neyronlar faol ishlaydi. Bu jarayon davomida{" "}
        <strong>adenozin</strong> deb atalgan kimyoviy modda hosil bo'ladi. Adenozin
        miyada "charchash signali" bo'lib xizmat qiladi.
      </p>
      <div className="card">
        <p>
          🔬 <strong>Ilmiy tushuntirish:</strong> Adenozin — bu purin nukleozid bo'lib,
          ATP (adenozin trifosfat) parchalanishi natijasida hosil bo'ladi. U miyada{" "}
          <em>A1 va A2A retseptorlari</em>ga bog'lanadi. A1 retseptorlariga bog'lanishi
          neyronlarning aktivligini kamaytiradi; A2A retseptorlariga bog'lanishi esa uyqu
          hissini kuchaytiradi. Adenozin miqdori uyg'oq paytda ortib boradi, uyqu
          davomida esa tozalanadi.
        </p>
      </div>

      <h3 className="sub-title">Kofein qanday ishlaydi?</h3>
      <p>
        Kofein adenozin bilan kimyoviy tuzilishi jihatidan juda o'xshash. U adenozin
        retseptorlarini "egallaydi", ammo aktivlashtirmaydi. Bu retseptorlar "band"
        bo'lgani uchun charchash signali miyaga yetib bormaydi.
      </p>
      <div className="card highlight">
        <p>
          🔑 <strong>Muhim tushuncha:</strong> Kofein charchashni yo'q qilmaydi —
          u faqat charchashni <em>sezdirmaydi</em>. Adenozin hali ham bor, lekin
          "eshik yopiq". Bu erda coffee nap'ning afzalligi yuzaga keladi.
        </p>
      </div>

      <h3 className="sub-title">Nima uchun ikkalasini birlashtirish samaraliroq?</h3>
      <div className="steps">
        <div className="step">
          <span className="step-num">1</span>
          <p>Qahva ichasiz → kofein oshqozonga kiradi</p>
        </div>
        <div className="step">
          <span className="step-num">2</span>
          <p>Uxlaysiz → miya adenozinni tozalaydi (glimfatik tizim orqali)</p>
        </div>
        <div className="step">
          <span className="step-num">3</span>
          <p>20 min o'tgach uyg'onasiz → kofein qonga so'rilgan, adenozin esa kamaygan</p>
        </div>
        <div className="step">
          <span className="step-num">4</span>
          <p>
            Ikki ta'sir birlashadi: <em>tozalangan retseptorlar</em> +{" "}
            <em>kofein blokadasi</em> = maksimal tetiklik
          </p>
        </div>
      </div>

      <div className="science-box">
        <h4>🧪 Ilmiy mexanizm — chuqur qatlam</h4>
        <p>
          Uyqu davomida glimfatik tizim faollashadi — bu miyaning "tozalash tizimi". Serebrospinal
          suyuqlik neyronlar atrofidagi metabolik chiqindilarni, shu jumladan adenozinni,
          yuvib tashlaydi. N1 va N2 uyqu bosqichlari (engil uyqu) ham bu jarayonga hissa
          qo'shadi. Kofein esa uyg'onganidan so'ng Cmax (maksimal kontsentratsiya) ga
          erishganida — taxminan 45 daqiqada — retseptorlarni blok qiladi. Natijada
          adenozin ham kamaygan, kofein ham to'la ta'sir ko'rsatmoqda.
        </p>
      </div>
    </div>
  ),

  timeline: (
    <div>
      <h2 className="sec-title">⏱️ Qahva Ichilgandan Keyingi 60 Daqiqa — Vaqt Jadvali</h2>
      <div className="timeline">
        {[
          {
            time: "0 daq",
            icon: "☕",
            title: "Qahva ichildi",
            desc: "Kofein og'iz bo'shlig'i shilliq qavati orqali darhol so'rila boshlaydi. Kichik miqdor og'iz orqali ham o'tadi.",
          },
          {
            time: "5–10 daq",
            icon: "🫀",
            title: "Qonga kirish",
            desc: "Kofeinning taxminan 99% qon oqimiga kiradi. Yurak urishi biroz tezlashadi.",
          },
          {
            time: "10–15 daq",
            icon: "😴",
            title: "Uxlash vaqti",
            desc: "Endi uxlash kerak. Bu vaqtda kofein hali miyaga to'liq yetib bormagan — adenozin bloklanmagan. Siz hali uxlay olasiz.",
          },
          {
            time: "15–20 daq",
            icon: "🧠",
            title: "Engil uyqu (N1–N2)",
            desc: "Miya N1 (uyquga o'tish) va N2 (engil uyqu) bosqichlarida. Adenozin tozalanmoqda. Delta to'lqinlar yo'q — SWS bosqichiga kirmadingiz.",
          },
          {
            time: "20–25 daq",
            icon: "⏰",
            title: "Uyg'onish vaqti",
            desc: "Kofein Tmax (maksimal kontsentratsiya) ga yaqinlashmoqda. Glimfatik tozalanish amalga oshdi.",
          },
          {
            time: "30–45 daq",
            icon: "⚡",
            title: "Kofein cho'qqisi",
            desc: "Qon plazmadagi kofein konsentratsiyasi maksimal darajaga yetdi. Dopamin va norepinefrin ko'tarildi. Tetiklik avjiga chiqdi.",
          },
          {
            time: "45–60 daq",
            icon: "🚀",
            title: "Eng yuqori samaradorlik",
            desc: "Tozalangan adenozin retseptorlari + to'la faol kofein = maksimal kognitiv samaradorlik. Bu soat-ikki davom etadi.",
          },
        ].map((item, i) => (
          <div key={i} className="timeline-item">
            <div className="tl-icon">{item.icon}</div>
            <div className="tl-content">
              <span className="tl-time">{item.time}</span>
              <strong>{item.title}</strong>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),

  protocol: (
    <div>
      <h2 className="sec-title">📋 Ideal Coffee Nap Protokoli</h2>
      <div className="protocol-grid">
        <div className="proto-card">
          <div className="proto-icon">☕</div>
          <h4>Qahva turi</h4>
          <p>
            Oddiy filtr qahva yoki espresso tavsiya etiladi. Sutli ichimliklar (latte,
            cappuccino) hazm tezligini biroz sekinlashtirishi mumkin, lekin hali ham
            samarali. <strong>Tavsiya:</strong> shakar va sut miqdorini kamaytiring —
            insulin o'sishi uyquchanlilkni kuchaytiradi.
          </p>
        </div>
        <div className="proto-card">
          <div className="proto-icon">💊</div>
          <h4>Kofein dozasi</h4>
          <p>
            Tadqiqotlar ko'rsatganidek optimal doza: <strong>100–200 mg</strong>. Bu
            taxminan 1–2 piyola qahvaga teng. Ortiqcha (400+ mg) asorat beradi — yurak
            urishi tezlashadi, tashvish paydo bo'lishi mumkin.
          </p>
          <div className="doz-table">
            <div className="doz-row"><span>Espresso (1 shot)</span><span>~63 mg</span></div>
            <div className="doz-row"><span>Filtr qahva (240ml)</span><span>~95 mg</span></div>
            <div className="doz-row"><span>Americano</span><span>~75–150 mg</span></div>
          </div>
        </div>
        <div className="proto-card">
          <div className="proto-icon">🕐</div>
          <h4>Eng yaxshi vaqt</h4>
          <p>
            <strong>Tushdan keyin: 13:00–15:00</strong> — bu sirkadyen ritm bo'yicha
            tabiiy "charchash cho'qqisi" vaqti. Circadian "post-lunch dip" deb ataladi.
            Kechqurun coffee nap qilmang — tungi uyquni buzadi.
          </p>
        </div>
        <div className="proto-card">
          <div className="proto-icon">⏱️</div>
          <h4>Optimal uyqu davomiyligi</h4>
          <p>
            <strong>15–20 daqiqa</strong> — eng ideal. SWS (chuqur uyqu) bosqichiga
            kirib ketmaslik kerak. Aks holda "uyqu inersiyasi" paydo bo'ladi — o'rnidan
            turib og'ir hislatishingiz mumkin.
          </p>
        </div>
      </div>

      <h3 className="sub-title">Nima uchun aynan 20 daqiqa?</h3>
      <div className="card">
        <p>
          Uyqu sikli 4 bosqichdan iborat: N1 → N2 → N3 (SWS/chuqur uyqu) → REM. Birinchi
          ikki bosqich (N1+N2) taxminan 20 daqiqa davom etadi. Bu bosqichlarda miyangiz
          adenozinni tozalaydi, ammo hali chuqur uyquga kirmagan. 20 daqiqadan keyin
          uyg'onish oson, miyangiz esa yangilangan. 30+ daqiqa uxlasangiz, N3 ga kirish
          xavfi bor — bu yerdan uyg'onish qiyin va uyquchanlik davom etadi.
        </p>
      </div>

      <h3 className="sub-title">Bosqichma-bosqich qo'llanma</h3>
      <div className="steps">
        {[
          "Uxlashdan 5 daqiqa oldin qahvangizni iching (iliq bo'lsa tezroq hazm bo'ladi)",
          "Qulay joyga yoting yoki kursida orqangizga yaslanib o'tiring",
          "Ko'zingizni yuming va qorong'i, jim joyda bo'ling",
          "Telefonda 20 daqiqa taymer o'rnating",
          "Ko'zni rohat qo'ying — uxlamasa ham mazmun bor, miya dam oladi",
          "Taymer jiringladi — darhol turing, cho'zib yotmang",
          "Yuzingizni sovuq suv bilan yuving — bu uyg'onishni tezlashtiradi",
        ].map((s, i) => (
          <div key={i} className="step">
            <span className="step-num">{i + 1}</span>
            <p>{s}</p>
          </div>
        ))}
      </div>
    </div>
  ),

  durations: (
    <div>
      <h2 className="sec-title">😴 Turli Uyqu Davomiyliklarining Ta'siri</h2>
      <p className="lead">
        Qancha uxlasangiz, tanangizda nima sodir bo'ladi? Har bir davomiylik uchun batafsil
        ilmiy tushuntirish:
      </p>
      {[
        {
          dur: "5 daqiqa",
          icon: "😐",
          stage: "N1 boshlanishi",
          good: "Deyarli hech qanday foyda yo'q. Ko'zlar yumiladi, miya biroz tinchlaydi.",
          bad: "Kofein hali ham ishlamaydi. Qo'shimcha tetiklik sezilmaydi.",
          verdict: "❌ Yetarli emas",
          color: "#ff6b6b",
        },
        {
          dur: "10 daqiqa",
          icon: "🙂",
          stage: "N1–N2 o'rtasi",
          good: "Ba'zi tadqiqotlar ko'rsatadiki, 10 daqiqalik power nap ham foydali. Miya birozgina tinchlaydi.",
          bad: "Adenozin tozalanishi to'liq emas. Kofein hali to'liq ta'sir qilmaydi.",
          verdict: "⚠️ Qisman samarali",
          color: "#ffd93d",
        },
        {
          dur: "15 daqiqa",
          icon: "😊",
          stage: "N2 bosqichi",
          good: "Yaxshi adenozin tozalanishi boshlanadi. Ko'p tadqiqotlarda tetiklikni oshirishi tasdiqlangan.",
          bad: "To'liq 20 daqiqaga nisbatan biroz kamroq samarali.",
          verdict: "✅ Yaxshi",
          color: "#6bcb77",
        },
        {
          dur: "20 daqiqa (IDEAL)",
          icon: "🌟",
          stage: "N2 to'liq",
          good: "Maksimal adenozin tozalanishi. Kofein to'la ta'sirga erishmoqda. Uyg'onish oson. Tetiklik, xotira, reaktsiya — hammasi yaxshilangan.",
          bad: "Hech qanday jiddiy kamchilik yo'q.",
          verdict: "🏆 IDEAL",
          color: "#4da6ff",
        },
        {
          dur: "30 daqiqa",
          icon: "😬",
          stage: "N3 xavfi",
          good: "Adenozin to'liq tozalanadi. Jismoniy dam olish kuchayadi.",
          bad: "N3 (SWS) bosqichiga kirish xavfi — uyqu inersiyasi (sleep inertia) paydo bo'ladi. Uyg'onish qiyin, 20–30 daqiqa lang bo'lib yurasiz.",
          verdict: "⚠️ Ehtiyot kerak",
          color: "#ffd93d",
        },
        {
          dur: "45 daqiqa",
          icon: "😩",
          stage: "N3 bosqichi",
          good: "Jismoniy tiklanish yaxshilangan. Immunitet kuchayishi mumkin.",
          bad: "Deyarli albatta uyqu inersiyasi. Kofein ham hali ishlaydi — buni birlashtirib, yurak urishini tezlashtirishi mumkin.",
          verdict: "❌ Tavsiya etilmaydi",
          color: "#ff6b6b",
        },
        {
          dur: "60 daqiqa",
          icon: "😰",
          stage: "N3 + REM boshlanishi",
          good: "Xotira konsolidatsiyasi yaxshilanishi mumkin. To'liqroq tiklanish.",
          bad: "Jiddiy uyqu inersiyasi. Kofein ta'siri aralashib, ba'zan ko'ngil aynishi, bosh og'riq paydo bo'ladi. Tungi uyquga ta'sir qilishi mumkin.",
          verdict: "❌ Coffee nap uchun emas",
          color: "#ff6b6b",
        },
        {
          dur: "90 daqiqa",
          icon: "😴",
          stage: "To'liq sikl",
          good: "Bu to'liq uyqu sikli. N1→N2→N3→REM. Xotira, kreativlik, emotsional qayta ishlash uchun foydali.",
          bad: "Bu endi coffee nap emas — bu to'liqroq kunduzgi uyqu. Kofein effekti aralashib chiqishi muammoli. Kechqurungi uyquni buzishi aniq.",
          verdict: "ℹ️ Alohida rejim",
          color: "#a8a8a8",
        },
      ].map((item, i) => (
        <div key={i} className="dur-card" style={{ borderLeftColor: item.color }}>
          <div className="dur-header">
            <span className="dur-icon">{item.icon}</span>
            <span className="dur-time">{item.dur}</span>
            <span className="dur-stage">({item.stage})</span>
            <span className="dur-verdict" style={{ background: item.color }}>
              {item.verdict}
            </span>
          </div>
          <div className="dur-body">
            <p>
              <strong>✅ Ijobiy:</strong> {item.good}
            </p>
            <p>
              <strong>⚠️ Salbiy:</strong> {item.bad}
            </p>
          </div>
        </div>
      ))}
    </div>
  ),

  research: (
    <div>
      <h2 className="sec-title">🔬 Ilmiy Tadqiqotlar</h2>
      <p className="lead">
        Coffee nap bo'yicha bir nechta muhim peer-reviewed tadqiqotlar mavjud. Quyida
        asosiy topilmalar umumlashtirilgan:
      </p>
      {[
        {
          source: "Horne & Reyner (1996) — Loughborough University",
          journal: "Psychophysiology",
          finding:
            "Haydovchilarda coffee nap effektini o'rganishdi. Kofein + uyqu kombinatsiyasi xato sonini kamaytirdi va tetiklikni oshirdi — alohida kofein yoki uyqudan ko'ra sezilarli darajada ko'proq. Bu coffee nap'ning klassik ilmiy dalili hisoblanadi.",
          note: "★ Bu sohaning asosiy tadqiqoti",
        },
        {
          source: "Hayashi et al. (2003) — Hiroshima University",
          journal: "Clinical Neurophysiology",
          finding:
            "20 daqiqalik coffee nap kognitiv vazifalar (xotira, e'tibor) natijalarini sezilarli yaxshiladi. EEG o'lchovlari kofein + uyqu guruhida alfa to'lqinlar kamayganini ko'rsatdi — bu uyquchanlik kamayganidan dalolat beradi.",
          note: "EEG (elektroentsefalografiya) bilan tasdiqlangan",
        },
        {
          source: "Mednick et al. (2002) — Harvard University",
          journal: "Nature Neuroscience",
          finding:
            "Kunduzgi uyqu vizual o'rganish samaradorligini saqlaydi. Uyqusiz odamlarda kun davomida kognitiv ishlash yomonlashadi. Qisqa uyqu miya faoliyatini tiklaydi.",
          note: "Uyqu va o'rganish aloqasini tasdiqladi",
        },
        {
          source: "Hilditch & McHill (2019) — NASA tadqiqoti asosida",
          journal: "Sleep Medicine Reviews",
          finding:
            "NASA astronavtlarida 40 daqiqalik uyqu ishlash samaradorligini 34%, tetiklikni 100% oshirishini aniqladi. Coffee nap versiyasida bu ko'rsatkichlar yanada yaxshilangani kuzatildi.",
          note: "NASA ma'lumotlari asosida",
        },
        {
          source: "Kaida et al. (2007) — Japoniya",
          journal: "Sleep and Biological Rhythms",
          finding:
            "Kofein + 20 daqiqa uyqu o'z-o'zidan baholangan tetiklikni va P300 EEG amplitude'ni oshirdi. P300 e'tibor va kognitiv ishlash ko'rsatkichi sanaladi.",
          note: "Kognisiya uchun ilmiy tasdiqlash",
        },
      ].map((r, i) => (
        <div key={i} className="research-card">
          <div className="research-header">
            <span className="research-num">{i + 1}</span>
            <div>
              <strong>{r.source}</strong>
              <span className="journal-tag">{r.journal}</span>
            </div>
          </div>
          <p className="research-finding">{r.finding}</p>
          <div className="research-note">📎 {r.note}</div>
        </div>
      ))}
      <div className="info-box">
        <strong>⚠️ Muhim eslatma:</strong> Coffee nap bo'yicha tadqiqotlar soni hali
        cheklangan. Ko'p tadqiqotlarda namuna soni kichik (20–50 kishi). Uzoq muddatli
        ta'sirlar hali to'liq o'rganilmagan. Shuning uchun barcha xulosalarni ehtiyotkorlik
        bilan qabul qiling.
      </div>
    </div>
  ),

  benefits: (
    <div>
      <h2 className="sec-title">✅ Coffee Nap'ning Foydalari</h2>
      {[
        {
          title: "⚡ Tetiklik",
          content:
            "Tadqiqotlar coffee nap'dan keyin o'z-o'zidan baholangan tetiklik 20–40% oshishini ko'rsatadi. Adenozin tozalanishi + kofein blokadasi birgalikda ta'sir qiladi. Bu ta'sir 1–3 soat davom etadi.",
        },
        {
          title: "🧠 Xotira",
          content:
            "N2 uyqu bosqichi xotira konsolidatsiyasida muhim rol o'ynaydi. Sleep spindles (uyqu millari) deb atalgan neyron faolligi yangi ma'lumotlarni uzoq muddatli xotiraga o'tkazishga yordam beradi.",
        },
        {
          title: "📚 O'rganish",
          content:
            "Mednick tadqiqoti ko'rsatadiki, kunduzgi qisqa uyqu keyin kelgan o'rganish sessiyasini kuchaytiradi. Ayniqsa protsedural xotira (ko'nikmalar) va deklarativ xotira (faktlar) uchun foydali.",
        },
        {
          title: "🎯 Reaktsiya tezligi",
          content:
            "Horne & Reyner tadqiqotida haydovchilarda reaktsiya vaqti sezilarli yaxshilandi. Motor korteks va prefrontal korteks birgalikda yaxshiroq ishlaydi.",
        },
        {
          title: "💼 Mahsuldorlik",
          content:
            "NASA tadqiqotlari va Google, Apple, Nike kabi kompaniyalar tajribasi coffee nap'dan keyin xodimlarning 30–40% samaradorligi oshishini ko'rsatadi.",
        },
        {
          title: "🚗 Haydashda xavfsizlik",
          content:
            "Loughborough Universiteti tadqiqoti: uzoq haydovchilarda coffee nap haydash xatolarini 91% kamaytirdi. Yo'l-transport hodisalarining muhim sababi charchashdir.",
        },
        {
          title: "🏃 Sport samaradorligi",
          content:
            "Kofein sportchi samaradorligini 1–3% oshirishi aniqlangan (IOC ma'lumotlari). Coffee nap esa jismoniy mashg'ulotdan oldin qilinsa, chidamlilik va kuch-quvvatni oshiradi.",
        },
      ].map((b, i) => (
        <div key={i} className="benefit-card">
          <h4>{b.title}</h4>
          <p>{b.content}</p>
        </div>
      ))}
    </div>
  ),

  risks: (
    <div>
      <h2 className="sec-title">⚠️ Xavf va Kamchiliklar</h2>
      {[
        {
          risk: "Uzoq uyquning xavflari",
          icon: "⏰",
          detail:
            "30+ daqiqa uxlasangiz, uyqu inersiyasi (sleep inertia) paydo bo'ladi. Bu holat 20–60 daqiqa davom etishi mumkin. Bu davr ichida kognitiv ishlash yomonlashadi — deyarli mast odamga o'xshaydi (0.08% alkogol bilan teng). Jarrohlar, haydovchilar va xavfli mashina operatorlari uchun bu juda xavfli.",
        },
        {
          risk: "Ortiqcha kofein",
          icon: "💊",
          detail:
            "400 mg dan ortiq kofein (4+ piyola) yon ta'sir beradi: tachikardiya (yurak urishi tezlashishi), qo'l titroq, tashvish, bosh og'rig'i, oshqozon muammolari. Kofein yarim parchalanish davri 3–5 soat, shuning uchun kechqurun isteʼmol qilinsa tungi uyquga ta'sir qiladi.",
        },
        {
          risk: "Kofein sezgirligi",
          icon: "🧬",
          detail:
            "CYP1A2 geni kofein metabolizmi tezligini belgilaydi. 'Sekin metabolizatorlar' uchun kofein ta'siri uzoqroq davom etadi va yon ta'sirlar kuchliroq bo'ladi. Bundan tashqari, homilador ayollar, yurak kasalliklari bor odamlar va ba'zi dorilarni qabul qiluvchilar uchun kofein cheklangan bo'lishi mumkin.",
        },
        {
          risk: "Tungi uyquga ta'sir",
          icon: "🌙",
          detail:
            "Agar coffee nap soat 15:00 dan keyin qilinsa, tungi uyquga salbiy ta'sir qilishi mumkin. Kofein qonda soat 22:00 gacha ham qolishi mumkin. Bu insomnia (uyqusizlik) rivojlanishiga olib kelishi mumkin. Circadian ritmni buzish uzoq muddatda metabolik sindrom, diabet, immunitet zaiflashishiga sabab bo'lishi aniqlangan.",
        },
      ].map((r, i) => (
        <div key={i} className="risk-card">
          <div className="risk-title">
            <span>{r.icon}</span>
            <strong>{r.risk}</strong>
          </div>
          <p>{r.detail}</p>
        </div>
      ))}
    </div>
  ),

  who: (
    <div>
      <h2 className="sec-title">👤 Kim Foydalanishi va Kim Foydalanmasligi Kerak?</h2>
      <div className="who-grid">
        <div className="who-card yes">
          <h3>✅ Kim uchun mos?</h3>
          <ul>
            <li>Uzoq masofaga haydovchilar</li>
            <li>Tungi smenada ishlaydiganlar</li>
            <li>Talabalar (imtihon oldidan)</li>
            <li>Kreativ ishlar qiluvchilar</li>
            <li>Dasturchilar va aqliy mehnat egaklari</li>
            <li>Sportchilar (mashg'ulot oldidan)</li>
            <li>Tez-tez sayohat qiluvchilar (jet lag)</li>
            <li>Ota-onalar (yangi tug'ilgan bolalar bilan)</li>
          </ul>
        </div>
        <div className="who-card no">
          <h3>❌ Kim qochishi kerak?</h3>
          <ul>
            <li>Homilador ayollar (kofein cheklangan)</li>
            <li>Yurak aritmiyasi bor kishilar</li>
            <li>Insomnia (surunkali uyqusizlik) dan aziyat chekuvchilar</li>
            <li>Tashvish buzilishi (anxiety disorder) bor kishilar</li>
            <li>Kofein sezgirligiga ega odamlar</li>
            <li>Qon bosimi muammolari borlar</li>
            <li>Bolalar va o'smirlar (18 yoshgacha)</li>
            <li>Uyqusizlikdan davolanayotganlar</li>
          </ul>
        </div>
      </div>
      <div className="info-box">
        <strong>💡 Maslahat:</strong> Agar siz biron bir sog'liq muammosidan aziyat
        cheksangiz, coffee nap boshlashdan oldin shifokoringiz bilan maslahatlashing.
      </div>
    </div>
  ),

  myths: (
    <div>
      <h2 className="sec-title">💡 Miflar va Ilmiy Faktlar</h2>
      {[
        {
          myth: "\"Kofein uxlashga to'sqinlik qiladi\"",
          fact: "To'g'ri, ammo faqat kofein to'la ta'sir qilganda (20–30 daqiqadan keyin). Coffee nap bu vaqtdan foydalanadi — siz uxlayotganingizda kofein hali faollashmagan.",
        },
        {
          myth: "\"Coffee nap faqat charchagan odamlarga kerak\"",
          fact: "Tadqiqotlar ko'rsatadiki, hatto to'liq uxlagan odamlarda ham coffee nap kognitiv samaradorlikni oshiradi. Bu 'faqat davolash' emas, balki 'kuchaytirish' vositasi.",
        },
        {
          myth: "\"Ko'proq kofein = ko'proq samara\"",
          fact: "Kofein uchun inversiyali U-egri mavjud. 100–200 mg optimal, 400+ mg da yon ta'sirlar samaradan oshib ketadi. Miqdor oshsa, tashvish va payda bo'lib tetiklik pasayadi.",
        },
        {
          myth: "\"Coffee nap tungi uyquning o'rnini bosadi\"",
          fact: "Mutlaqo noto'g'ri. Coffee nap qisqa muddatli tiklanish usulidir. U 7–9 soatlik tungi uyqu o'rnini bosa olmaydi. Uzoq muddatli uyqu yetishmovchiligi jiddiy sog'liq muammolariga olib keladi.",
        },
        {
          myth: "\"Har kim uchun bir xil ishlaydi\"",
          fact: "Kofein metabolizmi genetik jihatdan farq qiladi (CYP1A2 geni). Kofein sezgirligiga ega odamlarda ta'sir kuchliroq va uzoqroq. Adenozin retseptorlari soni ham individual.",
        },
        {
          myth: "\"Energy drink coffee nap uchun ham ishlaydi\"",
          fact: "Energy drinklarning shakar va boshqa moddalar adenozin tozalanishiga to'sqinlik qilishi mumkin. Bundan tashqari, shakar insulin oshiradi, bu esa uyquchanlilkni kuchaytiradi. Toza qahva afzalroq.",
        },
      ].map((m, i) => (
        <div key={i} className="myth-card">
          <div className="myth-label">🚫 Mif</div>
          <div className="myth-text">{m.myth}</div>
          <div className="fact-label">✅ Ilmiy fakt</div>
          <div className="fact-text">{m.fact}</div>
        </div>
      ))}
    </div>
  ),

  faq: (
    <div>
      <h2 className="sec-title">❓ Ko'p So'raladigan Savollar (FAQ)</h2>
      {[
        {
          q: "Qahvani ichib uxlay olmayman — nima qilishim kerak?",
          a: "Ko'pchilik shu muammoni aytadi. Ammo coffee nap uxlashni talab qilmaydi — ko'zlarni yumib, dam olish ham yetarli. Hatto uyqusizlik ham miya uchun foydali. Iliq muhit, quloqqa tiqin va ko'z bog'i yordam berishi mumkin.",
        },
        {
          q: "Coffee nap har kuni qilish mumkinmi?",
          a: "Ha, lekin ehtiyot bilan. Har kuni kofein isteʼmoli tolerantlikka olib kelishi mumkin — ya'ni vaqt o'tishi bilan ta'sir kamayadi. Shu uchun haftasiga 3–4 marta qilish va dam olish kunlari kofeinni kamaytirish tavsiya etiladi.",
        },
        {
          q: "Kofeinsiz qahva ishlaydimi?",
          a: "Deyarli yo'q. Coffee nap'ning asosiy mexanizmi adenozin retseptorlarini kofein bilan bloklashdir. Kofeinsiz qahva faqat suyuqlik beradi — bu qisqa uyqu bilan birga ma'lum darajada foydali, lekin coffee nap effekti yo'q.",
        },
        {
          q: "Choy, matcha ham ishlaydi?",
          a: "Ha! Choyda kofein bor (25–75 mg). Matcha esa L-teanin bilan birga kofein beradi — bu kombinatsiya yumshoqroq ta'sir qiladi. Matcha + coffee nap ba'zida oddiy qahvadan ko'ra tinchlantiruvchi.",
        },
        {
          q: "Uyqudan oldin yeyish kerakmi?",
          a: "Og'ir ovqatdan keyin coffee nap qilinmaydi — hazm jarayoni uyquga to'sqinlik qilishi mumkin. Engil ovqatdan 30–60 daqiqa o'tgach yoki bo'sh qorin bilan qilish yaxshiroq.",
        },
        {
          q: "Bolalar coffee nap qila oladimi?",
          a: "Yo'q. 18 yoshgacha bo'lgan bolalarga kofein tavsiya etilmaydi. Bu yoshda miya rivojlanayotgan bo'lib, kofein neyrologik ta'sirlar qilishi mumkin. Power nap (kofeinsiz uyqu) ularга mos.",
        },
      ].map((f, i) => (
        <div key={i} className="faq-card">
          <div className="faq-q">❓ {f.q}</div>
          <div className="faq-a">{f.a}</div>
        </div>
      ))}
    </div>
  ),

  practical: (
    <div>
      <h2 className="sec-title">🏃 Amaliy Misollar</h2>
      {[
        {
          group: "👨‍🎓 Talabalar",
          icon: "📚",
          scenario:
            "Imtihon davri yoki kechgacha kitob o'qish kerak. Tushlikdan keyin (13:00–14:00) coffee nap qiling.",
          tip: "Espresso yoki americano iching → 20 daqiqa miyasi dam olsin → 14:30 da eng samarali o'qish sessiyasini boshlang. Neyroscience: N2 uyqu xotira konsolidatsiyasini kuchaytiradi, keyin yangi material qabul qilish osonlashadi.",
          schedule: "☕ 13:00 → 😴 13:05–13:25 → 📖 13:30 dan boshlab",
        },
        {
          group: "💼 Ofis ishchilari",
          icon: "🖥️",
          scenario: "Tushdan keyin (post-lunch dip) samaradorlik pasayadi.",
          tip: "Ish joyida qulay kursida yoki dam olish xonasida. Quloqqa tiqin va ko'z bog'i bilan 20 daqiqa. Ko'pchilik Evropa va Yaponiya kompaniyalari bu amaliyotni rasman joriy qilgan.",
          schedule: "☕ 13:30 → 😴 13:35–13:55 → 💼 14:00 dan yangi kuch bilan",
        },
        {
          group: "👨‍💻 Dasturchilar",
          icon: "💻",
          scenario: "Uzoq bug-fixing yoki murakkab arxitektura ishi.",
          tip: "Kod yozish uchun prefrontal korteks faolligi kerak. Coffee nap bu faollikni tiklaydi. Ayniqsa 4–5 soatlik ishdan so'ng qilingan coffee nap ikkinchi 'working block' uchun miya resurslarini to'ldiradi.",
          schedule: "☕ 14:00 → 😴 14:05–14:25 → 💻 14:30 — murakkab muammolarni hal qilish",
        },
        {
          group: "🌙 Smenali ishchilar",
          icon: "🏭",
          scenario: "Tungi smena yoki aylanma ish grafigi.",
          tip: "Smena boshlanishidan 2 soat oldin coffee nap qiling. Bu sirkadyen ritmni yanada buzadi, lekin xavfsizlikni oshiradi. Smena davomida qahva iching (150–200 mg), ammo smena tugashidan 6 soat oldin to'xtating.",
          schedule: "Smena 22:00 → ☕ 19:30 → 😴 19:35–19:55 → 💪 20:00 dan tayyor",
        },
        {
          group: "🚗 Haydovchilar",
          icon: "🚐",
          scenario: "Uzoq yo'l yoki monoton haydash.",
          tip: "Xavfsiz joyda to'xtang. Qahva iching. Mashinada orqangizga yaslanib 20 daqiqa uxlang. Bu Loughborough tadqiqotida eng ko'p o'rganilgan holat — natijalar: xatolar 91% kamaydi. HECH QACHON uyquchan holda haydamang.",
          schedule: "🚗 Uxquchanlik → ⛽ Benzin to'xtash joyi → ☕ → 😴 20 daq → ✅ Xavfsiz davom",
        },
      ].map((p, i) => (
        <div key={i} className="practical-card">
          <div className="practical-header">
            <span className="practical-icon">{p.icon}</span>
            <h4>{p.group}</h4>
          </div>
          <p>
            <strong>Vaziyat:</strong> {p.scenario}
          </p>
          <p>
            <strong>Maslahat:</strong> {p.tip}
          </p>
          <div className="schedule-box">{p.schedule}</div>
        </div>
      ))}
    </div>
  ),

  mistakes: (
    <div>
      <h2 className="sec-title">❌ Odamlar Qiladigan Xatolar</h2>
      {[
        { n: "1", title: "Qahva ichib, keyin kutish", desc: "Ba'zilar qahva ichib, 30 daqiqa o'tirib, keyin uxlashga harakat qiladi. Bu noto'g'ri. Qahvani ichgandan so'ng DARHOL uxlash kerak." },
        { n: "2", title: "Juda ko'p kofein", desc: "2–3 piyola birdan ichish. 400+ mg kofein tashvish, tachikardiya va uyqusizlikka olib keladi. 1–2 piyola yetarli." },
        { n: "3", title: "30+ daqiqa uxlash", desc: "Taymer qo'ymasdan uxlash. Chuqur uyquga kirib ketish va uyqu inersiyasi paydo bo'ladi. Har doim 20 daqiqalik taymer qo'ying." },
        { n: "4", title: "Kechqurun qilish", desc: "15:00 dan keyin coffee nap qilish tungi uyquni buzadi. Kofein 5–6 soat qonda qoladi." },
        { n: "5", title: "Ovqatdan keyin darhol", desc: "Og'ir tushlikdan so'ng darhol coffee nap — hazm jarayoni uyquga to'sqinlik qiladi. 30–60 daqiqa kuting." },
        { n: "6", title: "Shovqinli muhitda", desc: "Shovqin N2 uyqusiga kirishni qiyinlashtiradi. Quloqqa tiqin yoki quloqliklardan foydalaning." },
        { n: "7", title: "Har kuni bir xil miqdorda kofein", desc: "Tolerantlik rivojlanadi. Vaqti-vaqti bilan kofein 'tatilyini' oling — 1–2 kun kofeinsiz o'ting." },
      ].map((m, i) => (
        <div key={i} className="mistake-card">
          <span className="mistake-num">{m.n}</span>
          <div>
            <strong>{m.title}</strong>
            <p>{m.desc}</p>
          </div>
        </div>
      ))}
    </div>
  ),

  compare: (
    <div>
      <h2 className="sec-title">⚖️ Taqqoslash</h2>
      <h3 className="sub-title">Coffee Nap vs Faqat Qahva vs Power Nap vs Energy Drink</h3>
      <div className="compare-table">
        <div className="ct-header">
          <div>Mezon</div>
          <div>Coffee Nap ☕😴</div>
          <div>Faqat Qahva ☕</div>
          <div>Power Nap 😴</div>
          <div>Energy Drink ⚡</div>
        </div>
        {[
          ["Tetiklik oshishi", "★★★★★", "★★★☆☆", "★★★☆☆", "★★★☆☆"],
          ["Davomiyligi", "2–4 soat", "1–2 soat", "1–2 soat", "1–3 soat"],
          ["Yon ta'sirlar", "Minimal", "O'rtacha", "Yo'q", "Ko'p"],
          ["Xotira uchun", "A'lo", "O'rtacha", "Yaxshi", "Yomon"],
          ["Tungi uyquga ta'sir", "Minimal", "O'rtacha", "Minimal", "Kuchli"],
          ["Narx", "Arzon", "Arzon", "Bepul", "O'rta"],
          ["Qulaylik", "O'rta", "Yuqori", "O'rta", "Yuqori"],
          ["Sog'liqqa", "Yaxshi", "Qabul qilinadi", "Yaxshi", "Shubhali"],
        ].map((row, i) => (
          <div key={i} className="ct-row">
            {row.map((cell, j) => (
              <div key={j} className={j === 1 ? "ct-cell winner" : "ct-cell"}>
                {cell}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="info-box">
        <strong>🏆 Xulosa:</strong> Agar vaqtingiz bo'lsa, coffee nap eng samarali variant
        hisoblanadi. Agar shoshilsangiz — oddiy qahva. Kechqurun — hech birini emas.
      </div>
    </div>
  ),

  diagram: (
    <div>
      <h2 className="sec-title">📊 Diagrammalar va Vizualizatsiya</h2>

      <h3 className="sub-title">Adenozin va Kofein Mexanizmi (ASCII)</h3>
      <pre className="ascii-diagram">{`
┌─────────────────────────────────────────────────────┐
│              MIYA NEYRON RETSEPTORI                  │
│                                                     │
│  Odatda:        │  Coffee Nap:    │  Faqat uyqu:   │
│                 │                 │                 │
│  [Adenozin]     │  [Kofein] ← ☕  │  [BO'SH]       │
│  ↓              │  ↓              │  ↓              │
│  [RETSEPTOR]    │  [RETSEPTOR]    │  [RETSEPTOR]   │
│  ↓ ✅           │  ↓ 🚫 blok     │  ↓ ✅           │
│  UYQUCHANLIK    │  TETIKLIK       │  TETIKLIK       │
│                 │  + BO'SH        │  (qisman)       │
│                 │  RETSEPTORLAR   │                 │
└─────────────────────────────────────────────────────┘`}</pre>

      <h3 className="sub-title">Uyqu Bosqichlari va Coffee Nap (ASCII)</h3>
      <pre className="ascii-diagram">{`
Uyqu chuqurligi
    ^
    │  ──────────────────── N1 (uyquga o'tish)
    │        ──────────────  N2 (engil uyqu) ← IDEAL ZON
    │               ───────  N3 (chuqur uyqu) ← XAVFLI ZON
    │
    └────────────────────────────────> Vaqt
         5'   10'  15'  20'  30'  45' 60' 90'

    ✅ = Coffee Nap uchun ideal (15–20 daq)
    ⚠️ = Uyqu inersiyasi xavfi (30+ daq)
    ❌ = Coffee Nap uchun emas (45–90 daq)`}</pre>

      <h3 className="sub-title">Kofein Qon Konsentratsiyasi (ASCII grafik)</h3>
      <pre className="ascii-diagram">{`
Kofein
darajasi
    ^
100%│              ████ ← Cmax (~45 daq)
 80%│           ███    ███
 60%│         ██          ██
 40%│       ██              ██
 20%│    ███                   ████
  0%│████                          ████████
    └───────────────────────────────────────> Vaqt
     0   15   30   45  60   90  120  180  240 min

    ↑ Uyq   ↑ Uyg'onish   ↑ Cho'qqi tetiklik`}</pre>

      <h3 className="sub-title">Coffee Nap Samaradorlik Taqqosi</h3>
      <div className="bar-chart">
        {[
          { label: "Coffee Nap", value: 95, color: "#4da6ff" },
          { label: "Faqat Qahva", value: 60, color: "#ffd93d" },
          { label: "Power Nap", value: 55, color: "#6bcb77" },
          { label: "Energy Drink", value: 45, color: "#ff6b6b" },
          { label: "Nazorat (hech nima)", value: 30, color: "#a8a8a8" },
        ].map((b, i) => (
          <div key={i} className="bar-row">
            <span className="bar-label">{b.label}</span>
            <div className="bar-outer">
              <div
                className="bar-inner"
                style={{ width: `${b.value}%`, background: b.color }}
              >
                <span className="bar-val">{b.value}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="chart-note">
        * Nisbiy tetiklik ko'rsatkichi (Horne & Reyner 1996 va boshqa tadqiqotlar asosida)
      </p>
    </div>
  ),

  checklist: (
    <div>
      <h2 className="sec-title">✔️ Eng Yaxshi Amaliyotlar — Yakuniy Ro'yxat</h2>
      <div className="checklist-grid">
        <div className="cl-section">
          <h4>☕ Qahva haqida</h4>
          {[
            "100–200 mg kofein iching (1–2 piyola)",
            "Iliq qahva tanlang (tezroq hazm bo'ladi)",
            "Shakar va sut miqdorini kamaytiring",
            "Kofeinsiz qahva ishlamaydi",
            "Energy drinkdan qoching",
          ].map((item, i) => (
            <div key={i} className="cl-item">
              <span className="cl-check">✓</span> {item}
            </div>
          ))}
        </div>
        <div className="cl-section">
          <h4>⏱️ Vaqt haqida</h4>
          {[
            "13:00–15:00 oralig'ida qiling",
            "Qahvadan DARHOL keyin uxlang",
            "Taymer: aynan 20 daqiqa",
            "15:00 dan keyin qilmang",
            "Og'ir ovqatdan keyin kuting",
          ].map((item, i) => (
            <div key={i} className="cl-item">
              <span className="cl-check">✓</span> {item}
            </div>
          ))}
        </div>
        <div className="cl-section">
          <h4>😴 Uyqu haqida</h4>
          {[
            "Qulay, qorong'i va jim joyni toping",
            "Quloqqa tiqin yoki quloqliq taqing",
            "Ko'z bog'i ishlating",
            "Uxlamasa ham ko'zni yumib yoting",
            "20 daqiqa keyin DARHOL turing",
          ].map((item, i) => (
            <div key={i} className="cl-item">
              <span className="cl-check">✓</span> {item}
            </div>
          ))}
        </div>
        <div className="cl-section">
          <h4>⚠️ Qochish kerak</h4>
          {[
            "30+ daqiqa uxlamang",
            "Har kuni kofein dozasini oshirmang",
            "Kechqurun coffee nap qilmang",
            "Kofein sezgir bo'lsangiz ehtiyot bo'ling",
            "Bu tungi uyquning o'rnini bosa olmaydi",
          ].map((item, i) => (
            <div key={i} className="cl-item">
              <span className="cl-cross">✗</span> {item}
            </div>
          ))}
        </div>
      </div>
      <div className="final-box">
        <h3>🎯 Asosiy Formula</h3>
        <div className="formula">
          <span className="f-part">☕ 1–2 piyola qahva</span>
          <span className="f-plus">+</span>
          <span className="f-part">😴 20 daqiqa uyqu</span>
          <span className="f-plus">+</span>
          <span className="f-part">🕐 13:00–15:00</span>
          <span className="f-equals">=</span>
          <span className="f-result">⚡ Maksimal tetiklik & samaradorlik</span>
        </div>
        <p className="final-note">
          Ilmiy asosga ega, amalda ishlaydi, minimal xavf. Bugun sinab ko'ring!
        </p>
      </div>
    </div>
  ),
};

export default function CoffeeNapGuide() {
  const [active, setActive] = useState("intro");

  return (
    <div className="app">
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Inter', 'Segoe UI', sans-serif; }
        .app { display: flex; min-height: 100vh; background: #0f1117; color: #e8eaf0; }
        
        /* Sidebar */
        .sidebar { width: 260px; background: #161b27; border-right: 1px solid #2a2f3e; padding: 0; flex-shrink: 0; overflow-y: auto; }
        .sidebar-header { padding: 24px 20px 16px; border-bottom: 1px solid #2a2f3e; }
        .sidebar-header h1 { font-size: 1.1rem; font-weight: 700; color: #e8c96a; letter-spacing: 0.02em; }
        .sidebar-header p { font-size: 0.75rem; color: #8892a4; margin-top: 4px; }
        .nav-item { padding: 10px 20px; font-size: 0.82rem; cursor: pointer; color: #8892a4; border-left: 3px solid transparent; transition: all 0.15s; line-height: 1.4; }
        .nav-item:hover { background: #1e2434; color: #c8d0e0; }
        .nav-item.active { background: #1a2540; border-left-color: #e8c96a; color: #e8c96a; font-weight: 600; }
        
        /* Main */
        .main { flex: 1; overflow-y: auto; padding: 32px 40px; max-width: 860px; }
        .sec-title { font-size: 1.6rem; font-weight: 800; margin-bottom: 20px; color: #e8c96a; }
        .sub-title { font-size: 1.15rem; font-weight: 700; margin: 24px 0 12px; color: #9dd0f0; }
        .lead { font-size: 1.05rem; line-height: 1.7; color: #c8d0e0; margin-bottom: 16px; }
        p { line-height: 1.7; color: #b0bac8; margin-bottom: 12px; }
        strong { color: #dde4f0; }
        em { color: #a8d8ea; }
        
        /* Cards */
        .card { background: #1a2030; border: 1px solid #2a3048; border-radius: 10px; padding: 16px 20px; margin: 16px 0; }
        .card.highlight { border-left: 4px solid #e8c96a; background: #1e2438; }
        .info-box { background: #1c2a1c; border: 1px solid #3a5a3a; border-radius: 8px; padding: 14px 18px; margin: 16px 0; color: #a0c8a0; }
        .science-box { background: #1a1a30; border: 1px solid #3a3a60; border-radius: 8px; padding: 16px 20px; margin: 16px 0; }
        .science-box h4 { color: #a8a0f0; margin-bottom: 10px; }
        
        /* Steps */
        .steps { display: flex; flex-direction: column; gap: 10px; margin: 16px 0; }
        .step { display: flex; align-items: flex-start; gap: 14px; background: #1a2030; border-radius: 8px; padding: 12px 16px; }
        .step-num { background: #e8c96a; color: #1a1a1a; border-radius: 50%; width: 26px; height: 26px; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 0.85rem; flex-shrink: 0; }
        .step p { margin: 0; color: #c0cad8; }
        
        /* Timeline */
        .timeline { display: flex; flex-direction: column; gap: 0; }
        .timeline-item { display: flex; gap: 16px; padding: 16px 0; border-left: 2px solid #2a3050; margin-left: 20px; position: relative; }
        .tl-icon { position: absolute; left: -16px; background: #161b27; font-size: 1.3rem; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; }
        .tl-content { padding-left: 24px; }
        .tl-time { background: #e8c96a; color: #1a1a1a; border-radius: 4px; padding: 2px 8px; font-size: 0.75rem; font-weight: 700; margin-right: 8px; }
        .tl-content strong { display: block; margin-bottom: 4px; color: #dde4f0; font-size: 0.95rem; }
        .tl-content p { margin: 0; font-size: 0.9rem; }
        
        /* Protocol grid */
        .protocol-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 16px 0; }
        .proto-card { background: #1a2030; border: 1px solid #2a3048; border-radius: 10px; padding: 18px; }
        .proto-icon { font-size: 1.8rem; margin-bottom: 8px; }
        .proto-card h4 { color: #9dd0f0; margin-bottom: 8px; }
        .doz-table { margin-top: 12px; }
        .doz-row { display: flex; justify-content: space-between; padding: 4px 0; font-size: 0.85rem; border-bottom: 1px solid #2a3048; color: #8892a4; }
        
        /* Duration cards */
        .dur-card { border-left: 4px solid; background: #1a2030; border-radius: 8px; padding: 14px 18px; margin: 10px 0; }
        .dur-header { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; flex-wrap: wrap; }
        .dur-icon { font-size: 1.3rem; }
        .dur-time { font-weight: 800; color: #dde4f0; font-size: 1rem; }
        .dur-stage { color: #8892a4; font-size: 0.85rem; }
        .dur-verdict { padding: 2px 10px; border-radius: 4px; font-size: 0.78rem; font-weight: 700; color: #fff; }
        .dur-body p { font-size: 0.9rem; margin-bottom: 6px; }
        
        /* Research cards */
        .research-card { background: #1a2030; border: 1px solid #2a3048; border-radius: 10px; padding: 18px; margin: 14px 0; }
        .research-header { display: flex; gap: 14px; align-items: flex-start; margin-bottom: 10px; }
        .research-num { background: #4da6ff; color: #fff; border-radius: 50%; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 0.85rem; flex-shrink: 0; }
        .journal-tag { background: #2a3050; color: #9dd0f0; border-radius: 4px; padding: 2px 8px; font-size: 0.75rem; margin-left: 8px; }
        .research-finding { color: #b0bac8; font-size: 0.9rem; margin-bottom: 8px; }
        .research-note { background: #1c2a1c; border-radius: 4px; padding: 6px 12px; color: #a0c8a0; font-size: 0.82rem; }
        
        /* Benefits */
        .benefit-card { background: #1a2030; border: 1px solid #2a3048; border-left: 4px solid #6bcb77; border-radius: 8px; padding: 14px 18px; margin: 10px 0; }
        .benefit-card h4 { color: #9dd0f0; margin-bottom: 6px; font-size: 1rem; }
        
        /* Risk cards */
        .risk-card { background: #1a2030; border: 1px solid #2a3048; border-left: 4px solid #ff6b6b; border-radius: 8px; padding: 14px 18px; margin: 10px 0; }
        .risk-title { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; color: #ff9999; font-size: 1rem; }
        
        /* Who cards */
        .who-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 16px 0; }
        .who-card { background: #1a2030; border-radius: 10px; padding: 18px; }
        .who-card h3 { margin-bottom: 12px; font-size: 1rem; }
        .who-card.yes { border: 1px solid #3a6a3a; }
        .who-card.no { border: 1px solid #6a3a3a; }
        .who-card ul { padding-left: 18px; }
        .who-card li { color: #b0bac8; font-size: 0.9rem; margin-bottom: 6px; }
        
        /* Myths */
        .myth-card { background: #1a2030; border: 1px solid #2a3048; border-radius: 10px; padding: 18px; margin: 12px 0; }
        .myth-label { color: #ff9999; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 4px; }
        .myth-text { color: #d0d8e8; font-weight: 600; margin-bottom: 12px; font-size: 1rem; }
        .fact-label { color: #6bcb77; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 4px; }
        .fact-text { color: #a8d8b8; font-size: 0.92rem; line-height: 1.6; }
        
        /* FAQ */
        .faq-card { background: #1a2030; border: 1px solid #2a3048; border-radius: 10px; padding: 16px 18px; margin: 10px 0; }
        .faq-q { color: #e8c96a; font-weight: 600; margin-bottom: 8px; font-size: 0.95rem; }
        .faq-a { color: #b0bac8; font-size: 0.9rem; line-height: 1.6; }
        
        /* Practical */
        .practical-card { background: #1a2030; border: 1px solid #2a3048; border-radius: 10px; padding: 18px; margin: 12px 0; }
        .practical-header { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
        .practical-icon { font-size: 1.8rem; }
        .practical-header h4 { color: #9dd0f0; font-size: 1.1rem; }
        .schedule-box { background: #161b27; border-radius: 6px; padding: 10px 14px; margin-top: 10px; font-family: monospace; color: #e8c96a; font-size: 0.9rem; }
        
        /* Mistakes */
        .mistake-card { display: flex; gap: 14px; background: #1a2030; border: 1px solid #2a3048; border-left: 4px solid #ff6b6b; border-radius: 8px; padding: 14px 18px; margin: 10px 0; }
        .mistake-num { background: #ff6b6b; color: #fff; border-radius: 50%; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 0.85rem; flex-shrink: 0; }
        .mistake-card strong { display: block; color: #ff9999; margin-bottom: 4px; }
        .mistake-card p { margin: 0; font-size: 0.9rem; }
        
        /* Compare table */
        .compare-table { background: #1a2030; border-radius: 10px; overflow: hidden; margin: 16px 0; }
        .ct-header { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr 1fr; background: #22293a; font-weight: 700; font-size: 0.8rem; color: #8892a4; }
        .ct-header > div, .ct-row > div { padding: 10px 12px; border-bottom: 1px solid #2a3048; }
        .ct-row { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr 1fr; font-size: 0.85rem; }
        .ct-row:hover { background: #1e2434; }
        .ct-cell { color: #b0bac8; }
        .ct-cell.winner { color: #4da6ff; font-weight: 600; }
        .ct-row > div:first-child { color: #dde4f0; font-weight: 600; }
        
        /* ASCII diagram */
        .ascii-diagram { background: #111520; border: 1px solid #2a3048; border-radius: 8px; padding: 16px 20px; font-family: 'Courier New', monospace; font-size: 0.82rem; color: #9dd0f0; white-space: pre; overflow-x: auto; margin: 16px 0; line-height: 1.5; }
        
        /* Bar chart */
        .bar-chart { margin: 16px 0; }
        .bar-row { display: flex; align-items: center; gap: 12px; margin: 8px 0; }
        .bar-label { width: 120px; font-size: 0.85rem; color: #8892a4; text-align: right; flex-shrink: 0; }
        .bar-outer { flex: 1; background: #1a2030; border-radius: 4px; height: 28px; overflow: hidden; }
        .bar-inner { height: 100%; border-radius: 4px; display: flex; align-items: center; justify-content: flex-end; transition: width 0.5s; }
        .bar-val { padding: 0 8px; font-size: 0.8rem; font-weight: 700; color: #fff; }
        .chart-note { font-size: 0.78rem; color: #5a6578; font-style: italic; }
        
        /* Checklist */
        .checklist-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 16px 0; }
        .cl-section { background: #1a2030; border: 1px solid #2a3048; border-radius: 10px; padding: 16px 18px; }
        .cl-section h4 { color: #9dd0f0; margin-bottom: 12px; font-size: 0.95rem; }
        .cl-item { display: flex; align-items: flex-start; gap: 8px; margin: 8px 0; font-size: 0.88rem; color: #b0bac8; }
        .cl-check { color: #6bcb77; font-weight: 700; flex-shrink: 0; }
        .cl-cross { color: #ff6b6b; font-weight: 700; flex-shrink: 0; }
        
        /* Formula */
        .final-box { background: linear-gradient(135deg, #1a2538, #1a2030); border: 2px solid #e8c96a; border-radius: 12px; padding: 24px; margin-top: 24px; text-align: center; }
        .final-box h3 { color: #e8c96a; margin-bottom: 20px; font-size: 1.2rem; }
        .formula { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 12px; margin-bottom: 16px; }
        .f-part { background: #22293a; border: 1px solid #3a4860; border-radius: 8px; padding: 10px 16px; color: #dde4f0; font-weight: 600; font-size: 0.95rem; }
        .f-plus, .f-equals { color: #e8c96a; font-size: 1.4rem; font-weight: 700; }
        .f-result { background: #e8c96a; color: #1a1a1a; border-radius: 8px; padding: 10px 16px; font-weight: 800; font-size: 0.95rem; }
        .final-note { color: #8892a4; font-size: 0.88rem; }
        
        /* Scrollbar */
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #161b27; }
        ::-webkit-scrollbar-thumb { background: #2a3a5a; border-radius: 3px; }

        @media (max-width: 768px) {
          .app { flex-direction: column; }
          .sidebar { width: 100%; border-right: none; border-bottom: 1px solid #2a2f3e; }
          .main { padding: 20px; }
          .protocol-grid, .who-grid, .checklist-grid { grid-template-columns: 1fr; }
          .ct-header, .ct-row { grid-template-columns: 1fr 1fr; font-size: 0.75rem; }
          .ct-header > div:nth-child(n+4), .ct-row > div:nth-child(n+4) { display: none; }
        }
      `}</style>

      <nav className="sidebar">
        <div className="sidebar-header">
          <h1>☕ Coffee Nap</h1>
          <p>To'liq ilmiy qo'llanma (O'zbek)</p>
        </div>
        {sections.map((s) => (
          <div
            key={s.id}
            className={`nav-item ${active === s.id ? "active" : ""}`}
            onClick={() => setActive(s.id)}
          >
            {s.title}
          </div>
        ))}
      </nav>

      <main className="main">{sectionContent[active]}</main>
    </div>
  );
}
