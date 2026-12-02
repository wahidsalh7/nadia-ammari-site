(function () {
  const STORAGE_KEY = "nays_nadia_site_data_v2";
  const SB_ROW_ID = "nays_massage_toulouse";
  const DEFAULT_SB = {
    url: "https://nwbzfpcdheqjuubpndep.supabase.co",
    key: "sb_publishable_ZUWpZQob_gJoNsRWm-aOSQ_7kJqi1pn"
  };
  const DEFAULT_DATA = {
    settings: {
      brandName: "Nays Massage",
      practitionerName: { fr: "Dr. Nadia Ammari", ar: "د. نادية العماري", en: "Dr. Nadia Ammari" },
      phoneDisplay: "06 95 66 58 52",
      whatsappNumber: "33695665852",
      address: "80 chemin des courses, 31100 Toulouse",
      hours: { fr: "Sur rendez-vous uniquement • Lun - Sam : 10h00 à 19h00", ar: "بالحجز المسبق فقط • من الإثنين إلى السبت: 10:00 إلى 19:00", en: "By appointment only • Mon - Sat: 10:00 AM to 7:00 PM" },
      heroImage: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1000&q=80",
      philosophyImage: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=80",
      doctorImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
    },
    content: {
      heroEyebrow: { fr: "MASSAGE & BIEN-ÊTRE • TOULOUSE", ar: "التدليك والعناية بالجسم والطاقة • تولوز", en: "MASSAGE, BODY CARE & ENERGY • TOULOUSE" },
      heroTitle: { fr: "Retrouvez votre équilibre naturel", ar: "استعد توازنك الطبيعي وهدوءك الداخلي", en: "Find your natural balance" },
      heroSubtitle: { fr: "Une approche holistique unissant la science de l'énergie et les soins de massage thérapeutique.", ar: "منهج علاجي بديل متكامل يدمج بين علم الطاقة وتقنيات المساج والعناية بالجسم.", en: "A holistic alternative approach uniting energy science with therapeutic massage." },
      philTitle: { fr: "Un soin attentif, des résultats durables", ar: "عناية دقيقة ونتائج ملموسة", en: "Steady care, real results" },
      philText: { fr: "Chez Nays Massage, chaque séance associe l'harmonie énergétique au toucher thérapeutique.", ar: "في مركز Nays Massage، يلتقي العلاج بالطاقة مع المساج العلاجي لتحرير التوتر واستعادة النشاط.", en: "At Nays Massage, every session blends energy harmony with therapeutic touch." },
      doctorTitle: { fr: "Dr. Nadia Ammari — Énergétique & Massothérapie", ar: "د. نادية العماري — معالجة بالطاقة ومختصة في المساج العلاجي", en: "Dr. Nadia Ammari — Energy Healer & Massage Therapist" },
      doctorBio: { fr: "Spécialiste en soins énergétiques et massage, le Dr. Nadia Ammari a créé une méthode combinant énergie et massage.", ar: "معالجة بالطاقة ومختصة في المساج، ابتكرت الدكتورة نادية العماري منهجاً يدمج علم الطاقة مع التدليك والعناية بالجسم.", en: "Certified in energy healing and massage, Dr. Nadia Ammari blends energy science with therapeutic massage." }
    },
    credentials: [
      { title: { fr: "Soins Énergétiques", ar: "العلاج بالطاقة", en: "Energy Therapy" }, desc: { fr: "Équilibrage énergétique et apaisement.", ar: "موازنة الطاقة وتهدئة الذهن.", en: "Energy balancing and calm." } },
      { title: { fr: "Énergie & Massage", ar: "دمج الطاقة بالمساج", en: "Energy & Massage" }, desc: { fr: "Approche alternative complète.", ar: "علاج بديل متكامل.", en: "Holistic alternative method." } },
      { title: { fr: "Access Bars & Drainage", ar: "أكسس بارز والتصريف", en: "Access Bars & Drainage" }, desc: { fr: "Détente profonde et légèreté.", ar: "استرخاء عميق وتنشيط للجسم.", en: "Deep relaxation and renewal." } }
    ],
    services: [
      { id: "s1", category: "massage", duration: "1h", price: "60€", name: { fr: "Pack de Bienvenue", ar: "باقة الترحيب", en: "Welcome Package" }, desc: { fr: "Soin complet pour détendre le corps et apaiser l'esprit.", ar: "جلسة متكاملة مثالية كأول تجربة منعشة ومريحة.", en: "Complete session ideal for a first relaxing visit." } },
      { id: "s2", category: "sculpt", duration: "1h", price: "70€", name: { fr: "Madérothérapie Corps", ar: "الماديروثيرابي للجسم", en: "Body Maderotherapy" }, desc: { fr: "Technique naturelle avec outils en bois pour sculpter et stimuler.", ar: "تقنية طبيعية بأدوات خشبية لتحفيز الدورة الدموية ونحت القوام.", en: "Natural wooden-tool technique to sculpt and stimulate." } },
      { id: "s3", category: "massage", duration: "45 min", price: "40€", name: { fr: "Massage Serviettes Chaudes", ar: "تدليك بالمناشف الساخنة", en: "Hot Towel Massage" }, desc: { fr: "Chaleur des serviettes pour détendre les muscles en profondeur.", ar: "حرارة المناشف تساعد على إرخاء العضلات بعمق وتخفيف التوتر.", en: "Warm towels deeply relax muscles and ease tension." } },
      { id: "s4", category: "massage", duration: "20 min", price: "30€", name: { fr: "Pierres Chaudes Volcaniques", ar: "إضافة الأحجار البركانية الساخنة", en: "Hot Volcanic Stones" }, desc: { fr: "Chaleur des pierres volcaniques pour apaiser les tensions.", ar: "حرارة الأحجار تخفف التشنج العضلي وتساعد على الاسترخاء.", en: "Volcanic stone heat eases muscle tension." } },
      { id: "s5", category: "massage", duration: "20 min", price: "30€", name: { fr: "Pochons Aromatiques Chauds", ar: "تدليك بالأكياس العطرية الساخنة", en: "Warm Herbal Pouches" }, desc: { fr: "Pochons aux plantes chauds pour détendre et équilibrer.", ar: "أكياس عشبية دافئة تساعد على تهدئة الجسم وتخفيف الألم.", en: "Warm herbal pouches soothe and relax." } },
      { id: "s6", category: "massage", duration: "45 min", price: "50€", name: { fr: "Hijama Sèche & Massage", ar: "الحجامة الجافة مع التدليك العلاجي", en: "Dry Cupping & Massage" }, desc: { fr: "Ventouses et massage thérapeutique pour soulager les tensions.", ar: "جلسة تساعد على تنشيط الدورة الدموية وتخفيف التشنجات.", en: "Cupping and therapeutic massage for relief." } },
      { id: "s7", category: "sculpt", duration: "30 min", price: "30€", name: { fr: "Madérothérapie Visage", ar: "ماديروثيرابي للوجه", en: "Facial Maderotherapy" }, desc: { fr: "Stimule la circulation du visage et redonne de l'éclat.", ar: "يساعد على تنشيط البشرة ومنحها نضارة وشداً طبيعياً.", en: "Boosts facial circulation and natural radiance." } },
      { id: "s8", category: "sculpt", duration: "1h", price: "50€", name: { fr: "Lifting Colombien", ar: "الليفتينغ الكولومبي", en: "Colombian Lifting" }, desc: { fr: "Technique naturelle pour galber et tonifier.", ar: "تقنية غير جراحية لتحسين شكل الأرداف وشدها بشكل طبيعي.", en: "Natural technique to lift and tone." } },
      { id: "s9", category: "energy", duration: "1h", price: "70€", name: { fr: "Access Bars", ar: "أكسس بارز", en: "Access Bars" }, desc: { fr: "Soin énergétique doux pour apaiser le mental et retrouver l'équilibre.", ar: "جلسة تساعد على تهدئة الذهن وتخفيف التوتر واستعادة التوازن.", en: "Gentle energy session for mental calm and balance." } },
      { id: "s10", category: "massage", duration: "30 min", price: "30€", name: { fr: "Massage Cuir Chevelu", ar: "تدليك فروة الرأس", en: "Scalp Massage" }, desc: { fr: "Active la circulation et réduit le stress.", ar: "ينشط الدورة الدموية ويخفف التوتر ويساعد على الاسترخاء.", en: "Stimulates circulation and reduces stress." } },
      { id: "s11", category: "sculpt", duration: "1h", price: "70€", name: { fr: "Drainage Lymphatique", ar: "التصريف اللمفاوي", en: "Lymphatic Drainage" }, desc: { fr: "Massage doux stimulant le système lymphatique.", ar: "تدليك لطيف يساعد على تحفيز الجهاز اللمفاوي وتقليل احتباس السوائل.", en: "Gentle lymphatic stimulation for lightness and comfort." } }
    ],
    articles: [
      { id: "a1", title: { fr: "L'alliance de l'énergie et du massage", ar: "الدمج بين علم الطاقة والمساج العلاجي", en: "Combining Energy & Therapeutic Massage" }, body: { fr: "Découvrir comment l'harmonisation énergétique accompagne le relâchement musculaire et le bien-être durable.", ar: "كيف يساعد الدمج بين العمل الطاقي والتدليك العلاجي على تهدئة الجهاز العصبي وتجديد طاقة الجسد.", en: "How energy work and therapeutic massage support deep relaxation and lasting vitality." } }
    ],
    products: [
      { id: "p1", price: "60€", image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=800&q=80", link: "https://wa.me/33655565852?text=Bonjour%2C%20je%20souhaite%20commander%20une%20Carte%20Cadeau", name: { fr: "Carte Cadeau Bien-Être", ar: "بطاقة هدية Nays Massage", en: "Wellness Gift Card" }, desc: { fr: "Offrez une séance de soin à Toulouse.", ar: "أهدِ من تحب جلسة عناية واسترخاء في تولوز.", en: "Gift a care session in Toulouse." } },
      { id: "p2", price: "35€", image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80", link: "https://wa.me/33655565852?text=Bonjour%2C%20je%20souhaite%20commander%20l'Huile%20de%20Soin", name: { fr: "Huile Naturelle de Soin", ar: "زيت طبيعي للعناية", en: "Natural Care Oil" }, desc: { fr: "Huile apaisante pour prolonger la détente.", ar: "زيت مهدئ لإطالة الشعور بالراحة.", en: "Soothing oil to extend relaxation." } }
    ]
  };
  const UI = {
    fr: { nav_about: "Dr. Nadia", nav_services: "Soins & Tarifs", nav_articles: "Articles", nav_products: "Produits", nav_booking: "Rendez-vous", btn_book: "Réserver", btn_explore: "Voir les soins", services_title: "Soins & Grille Tarifaire", services_sub: "Tous les soins disponibles", cat_all: "Tous", cat_massage: "Massage", cat_energy: "Énergie", cat_sculpt: "Modelage & Drainage", articles_title: "Articles & Conseils", products_title: "Produits & Cartes Cadeaux", products_sub: "Commande directe", btn_buy: "Commander / Payer", booking_title: "Réserver une séance", booking_sub: "Sur rendez-vous uniquement", lbl_name: "Nom complet", lbl_contact: "Téléphone ou Email", lbl_service: "Choisir le soin", lbl_date: "Date souhaitée", lbl_notes: "Remarques", btn_submit_booking: "Confirmer via WhatsApp", footer_rights: "Nays Massage — Dr. Nadia Ammari • Toulouse", admin_btn: "Panneau Admin" },
    ar: { nav_about: "د. نادية", nav_services: "الخدمات والأسعار", nav_articles: "المقالات", nav_products: "المنتجات", nav_booking: "حجز جلسة", btn_book: "احجز الآن", btn_explore: "استكشف الخدمات", services_title: "قسم الخدمات ولائحة الأسعار", services_sub: "جميع خدمات المركز وأسعارها", cat_all: "الكل", cat_massage: "التدليك", cat_energy: "الطاقة", cat_sculpt: "النحت والتصريف", articles_title: "مقالات وإرشادات", products_title: "المنتجات وبطاقات الهدايا", products_sub: "رابط شراء مباشر", btn_buy: "شراء / طلب", booking_title: "حجز موعد جلسة", booking_sub: "بالحجز المسبق فقط", lbl_name: "الاسم الكامل", lbl_contact: "رقم الهاتف أو البريد", lbl_service: "اختر الخدمة", lbl_date: "التاريخ المفضل", lbl_notes: "ملاحظات", btn_submit_booking: "إرسال عبر واتساب", footer_rights: "Nays Massage — د. نادية العماري • تولوز", admin_btn: "Panneau Admin" },
    en: { nav_about: "Dr. Nadia", nav_services: "Treatments", nav_articles: "Articles", nav_products: "Products", nav_booking: "Booking", btn_book: "Book Now", btn_explore: "Explore Care", services_title: "Treatments & Price List", services_sub: "All available treatments", cat_all: "All", cat_massage: "Massage", cat_energy: "Energy", cat_sculpt: "Body & Drainage", articles_title: "Articles & Insights", products_title: "Products & Gift Cards", products_sub: "Direct order link", btn_buy: "Buy / Order", booking_title: "Book a Session", booking_sub: "By appointment only", lbl_name: "Full Name", lbl_contact: "Phone or Email", lbl_service: "Select Service", lbl_date: "Preferred Date", lbl_notes: "Notes", btn_submit_booking: "Confirm on WhatsApp", footer_rights: "Nays Massage — Dr. Nadia Ammari • Toulouse", admin_btn: "Panneau Admin" }
  };
  let lang = localStorage.getItem("nays_lang") || "fr", cat = "all";
  function mergeSiteData(raw) {
    const base = JSON.parse(JSON.stringify(DEFAULT_DATA));
    if (!raw || typeof raw !== "object") return base;
    return {
      ...base, ...raw,
      settings: { ...base.settings, ...(raw.settings || {}), practitionerName: { ...base.settings.practitionerName, ...((raw.settings && raw.settings.practitionerName) || {}) }, hours: { ...base.settings.hours, ...((raw.settings && raw.settings.hours) || {}) } },
      content: { ...base.content, ...(raw.content || {}), heroEyebrow: { ...base.content.heroEyebrow, ...((raw.content && raw.content.heroEyebrow) || {}) }, heroTitle: { ...base.content.heroTitle, ...((raw.content && raw.content.heroTitle) || {}) }, heroSubtitle: { ...base.content.heroSubtitle, ...((raw.content && raw.content.heroSubtitle) || {}) }, philTitle: { ...base.content.philTitle, ...((raw.content && raw.content.philTitle) || {}) }, philText: { ...base.content.philText, ...((raw.content && raw.content.philText) || {}) }, doctorTitle: { ...base.content.doctorTitle, ...((raw.content && raw.content.doctorTitle) || {}) }, doctorBio: { ...base.content.doctorBio, ...((raw.content && raw.content.doctorBio) || {}) } },
      credentials: Array.isArray(raw.credentials) ? raw.credentials : base.credentials,
      services: Array.isArray(raw.services) ? raw.services : base.services,
      articles: Array.isArray(raw.articles) ? raw.articles : base.articles,
      products: Array.isArray(raw.products) ? raw.products : base.products
    };
  }
  function loadSiteData() { try { const s = localStorage.getItem(STORAGE_KEY); if (s) return mergeSiteData(JSON.parse(s)); } catch (_) {} return JSON.parse(JSON.stringify(DEFAULT_DATA)); }
  function writeLocalSiteData(d) { const m = mergeSiteData(d); localStorage.setItem(STORAGE_KEY, JSON.stringify(m)); return m; }
  function getWaDigits(d) { const n = ((d && d.settings && d.settings.whatsappNumber) || DEFAULT_DATA.settings.whatsappNumber).replace(/\D/g, ""); return n || DEFAULT_DATA.settings.whatsappNumber; }
  function buildProductLink(rawLink, waDigits, prodName) {
    const cleanWa = (waDigits || DEFAULT_DATA.settings.whatsappNumber).replace(/\D/g, "");
    const fallbackText = encodeURIComponent("Bonjour, je souhaite commander : " + (prodName || "Produit"));
    if (!rawLink) return "https://wa.me/" + cleanWa + "?text=" + fallbackText;
    const waMatch = rawLink.match(/wa\.me\/\d*(\?.*)?$/i);
    if (waMatch) return "https://wa.me/" + cleanWa + (waMatch[1] || ("?text=" + fallbackText));
    return rawLink;
  }
  async function pushToSupabase(d) {
    const payload = writeLocalSiteData(d);
    if (!DEFAULT_SB.url || !DEFAULT_SB.key) return { ok: false, error: "Supabase config missing" };
    const headers = { "Content-Type": "application/json", "apikey": DEFAULT_SB.key, "Authorization": "Bearer " + DEFAULT_SB.key, "Prefer": "return=representation" };
    const body = JSON.stringify({ id: SB_ROW_ID, data: payload, updated_at: new Date().toISOString() });
    try {
      let res = await fetch(DEFAULT_SB.url + "/rest/v1/site_state?id=eq." + encodeURIComponent(SB_ROW_ID), { method: "PATCH", headers, body });
      if (!res.ok) return { ok: false, error: (await res.text()) || ("HTTP " + res.status) };
      const rows = await res.json();
      if (!Array.isArray(rows) || rows.length === 0) {
        res = await fetch(DEFAULT_SB.url + "/rest/v1/site_state", { method: "POST", headers, body });
        if (!res.ok) return { ok: false, error: (await res.text()) || ("HTTP " + res.status) };
        const created = await res.json();
        if (!Array.isArray(created) || created.length === 0) return { ok: false, error: "No row returned after insert" };
      }
      return { ok: true };
    } catch (e) { return { ok: false, error: (e && e.message) ? e.message : "Network error" }; }
  }
  async function pullFromSupabase() {
    if (!DEFAULT_SB.url || !DEFAULT_SB.key) return null;
    try {
      const res = await fetch(DEFAULT_SB.url + "/rest/v1/site_state?id=eq." + encodeURIComponent(SB_ROW_ID) + "&select=data", { headers: { "apikey": DEFAULT_SB.key, "Authorization": "Bearer " + DEFAULT_SB.key } });
      if (!res.ok) return null;
      const rows = await res.json();
      if (Array.isArray(rows) && rows[0] && rows[0].data) return writeLocalSiteData(rows[0].data);
    } catch (_) {}
    return null;
  }
  function saveSiteData(d) { const m = writeLocalSiteData(d); pushToSupabase(m); return m; }
  function pick(o, l) { return !o ? "" : typeof o === "string" ? o : (o[l] || o.fr || o.ar || o.en || ""); }
  
  const BANK_INFO = {
    currency: "Euro (EUR)",
    beneficiary: "Nadia Amri",
    iban: "FR76 2823 3000 0164 4800 6826 396",
    bic: "REVOFRP2",
    bankName: "Revolut Bank S.A.",
    bankAddress: "10 avenue Kléber, 75116, Paris, France",
    correspondentBic: "CHASDEFX"
  };

  function renderBankTransferBox() {
    const box = document.getElementById("bankTransferBox");
    const details = document.getElementById("bankBoxDetails");
    const titleEl = document.getElementById("bankBoxTitle");
    const copyBtn = document.getElementById("copyIbanBtn");
    if (!box || !details) return;

    const labels = {
      fr: { title: "Coordonnées bancaires — Virement Euro (EUR)", ben: "Bénéficiaire", iban: "IBAN", bic: "BIC", bank: "Banque", addr: "Adresse", corr: "BIC banque correspondante", copy: "Copier IBAN", copied: "IBAN copié" },
      ar: { title: "بيانات الحساب البنكي — تحويل يورو (EUR)", ben: "المستفيد", iban: "IBAN", bic: "BIC", bank: "البنك", addr: "العنوان", corr: "BIC البنك المراسل", copy: "نسخ IBAN", copied: "تم نسخ IBAN" },
      en: { title: "Bank Transfer Details — Euro (EUR)", ben: "Beneficiary", iban: "IBAN", bic: "BIC", bank: "Bank", addr: "Address", corr: "Correspondent BIC", copy: "Copy IBAN", copied: "IBAN copied" }
    };
    const t = labels[lang] || labels.fr;
    if (titleEl) titleEl.textContent = t.title;
    if (copyBtn && copyBtn.dataset.bound !== "1") {
      copyBtn.dataset.bound = "1";
      copyBtn.addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(BANK_INFO.iban).catch(() => {});
        }
        copyBtn.textContent = t.copied;
        setTimeout(() => { copyBtn.textContent = t.copy; }, 1800);
      });
    } else if (copyBtn) {
      copyBtn.textContent = t.copy;
    }

    details.innerHTML =
      "<div><strong>" + t.ben + ":</strong> " + BANK_INFO.beneficiary + " (" + BANK_INFO.currency + ")</div>" +
      "<div><strong>" + t.iban + ":</strong> <span dir=\"ltr\">" + BANK_INFO.iban + "</span></div>" +
      "<div><strong>" + t.bic + ":</strong> <span dir=\"ltr\">" + BANK_INFO.bic + "</span></div>" +
      "<div><strong>" + t.bank + ":</strong> " + BANK_INFO.bankName + "</div>" +
      "<div><strong>" + t.addr + ":</strong> " + BANK_INFO.bankAddress + "</div>" +
      "<div><strong>" + t.corr + ":</strong> <span dir=\"ltr\">" + BANK_INFO.correspondentBic + "</span></div>";
  }

function renderSite() {
    const d = loadSiteData(), t = UI[lang] || UI.fr, waDigits = getWaDigits(d);
    document.documentElement.lang = lang; document.body.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
    document.querySelectorAll(".cat-tab").forEach((b) => b.classList.toggle("active", b.dataset.cat === cat));
    document.querySelectorAll("[data-ui]").forEach((el) => { const k = el.getAttribute("data-ui"); if (t[k]) el.textContent = t[k]; });
    document.getElementById("brandTitle").textContent = d.settings.brandName;
    document.getElementById("brandSub").textContent = pick(d.settings.practitionerName, lang);
    document.getElementById("heroImg").src = d.settings.heroImage;
    document.getElementById("heroEyebrow").textContent = pick(d.content.heroEyebrow, lang);
    document.getElementById("heroTitle").textContent = pick(d.content.heroTitle, lang);
    document.getElementById("heroSubtitle").textContent = pick(d.content.heroSubtitle, lang);
    document.getElementById("philImg").src = d.settings.philosophyImage;
    document.getElementById("philTitle").textContent = pick(d.content.philTitle, lang);
    document.getElementById("philText").textContent = pick(d.content.philText, lang);
    document.getElementById("doctorImg").src = d.settings.doctorImage;
    document.getElementById("doctorTitle").textContent = pick(d.content.doctorTitle, lang);
    document.getElementById("doctorBio").textContent = pick(d.content.doctorBio, lang);
    document.getElementById("credentialsList").innerHTML = (d.credentials || []).map((c) => '<div class="cred-item"><strong>' + pick(c.title, lang) + '</strong><span>' + pick(c.desc, lang) + '</span></div>').join("");
    const list = (d.services || []).filter((s) => cat === "all" || s.category === cat), grid = document.getElementById("servicesGrid"), sel = document.getElementById("bookingService");
    grid.innerHTML = list.map((s) => '<article class="service-card"><div><div class="service-top"><h3 class="service-title">' + pick(s.name, lang) + '</h3><span class="service-price">' + s.price + '</span></div><div class="service-duration">⏱ ' + s.duration + '</div></div><p class="service-desc">' + pick(s.desc, lang) + '</p><a href="#booking" class="btn-outline" data-srv="' + pick(s.name, lang) + '">' + t.btn_book + '</a></article>').join("");
    grid.querySelectorAll("[data-srv]").forEach((b) => b.addEventListener("click", () => { if (sel) sel.value = b.getAttribute("data-srv"); }));
    if (sel) sel.innerHTML = (d.services || []).map((s) => '<option value="' + pick(s.name, lang) + '">' + pick(s.name, lang) + ' (' + s.duration + ' — ' + s.price + ')</option>').join("");
    const artGrid = document.getElementById("articlesGrid");
    if (artGrid) artGrid.innerHTML = (d.articles || []).map((a) => '<article class="service-card"><div><h3 class="service-title" style="margin-bottom:8px;">' + pick(a.title, lang) + '</h3><p class="service-desc">' + pick(a.body, lang) + '</p></div></article>').join("");
    document.getElementById("productsGrid").innerHTML = (d.products || []).map((p) => { const pName = pick(p.name, lang), href = buildProductLink(p.link, waDigits, pName); return '<article class="product-card"><img class="product-img" src="' + p.image + '" alt="' + pName + '" /><div class="product-body"><h3 class="service-title">' + pName + '</h3><div class="product-price">' + p.price + '</div><p class="service-desc">' + pick(p.desc, lang) + '</p><a href="' + href + '" target="_blank" rel="noopener" class="btn-primary">' + t.btn_buy + '</a></div></article>'; }).join("");
    const phoneEl = document.getElementById("contactPhone"); if (phoneEl) phoneEl.textContent = d.settings.phoneDisplay;
    const addrEl = document.getElementById("contactAddress"); if (addrEl) addrEl.textContent = d.settings.address;
    const hoursEl = document.getElementById("contactHours"); if (hoursEl) hoursEl.textContent = pick(d.settings.hours, lang);
    renderBankTransferBox();
  }
  window.NaysSite = { STORAGE_KEY, SB_ROW_ID, DEFAULT_DATA, loadSiteData, saveSiteData, pushToSupabase, pullFromSupabase, renderSite };
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("nays_lang", lang); const quickTimeout = new Promise((resolve) => setTimeout(() => resolve(null), 1200));
    Promise.race([pullFromSupabase(), quickTimeout]).then((remoteData) => {
      renderSite();
      if (!remoteData) {
        pullFromSupabase().then((lateData) => { if (lateData) renderSite(); });
      }
    }); }));
    document.querySelectorAll(".cat-tab").forEach((b) => b.addEventListener("click", () => { cat = b.dataset.cat; renderSite(); }));
    const form = document.getElementById("bookingForm");
    if (form) form.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = loadSiteData(), name = document.getElementById("bookingName").value || "-", contact = document.getElementById("bookingContact").value || "-", service = (document.getElementById("bookingService") && document.getElementById("bookingService").value) || "-", dateVal = (document.getElementById("bookingDate") && document.getElementById("bookingDate").value) || "À convenir", notes = (document.getElementById("bookingNotes") && document.getElementById("bookingNotes").value) || "-";
      const msg = "Bonjour Dr. Nadia,\n• Nom : " + name + "\n• Contact : " + contact + "\n• Soin : " + service + "\n• Date : " + dateVal + "\n• Notes : " + notes;
      window.open("https://wa.me/" + getWaDigits(d) + "?text=" + encodeURIComponent(msg), "_blank");
    });
    renderSite();
    pullFromSupabase().then((remoteData) => { if (remoteData) renderSite(); });
  });
})();
