(function () {
  const ADMIN_CODE = "1993";

  function openAdminFlow() {
    const input = prompt("Panneau Admin — Code d'accès :");
    if (input === null) return;
    if (input.trim() !== ADMIN_CODE) {
      alert("Code incorrect.");
      return;
    }
    buildForm();
    document.getElementById("adminOverlay").classList.add("open");
  }

  function toDataUrl(file) {
    return new Promise((res, rej) => {
      const r = new FileReader();
      r.onload = () => res(String(r.result));
      r.onerror = rej;
      r.readAsDataURL(file);
    });
  }

  function buildForm() {
    const d = window.NaysSite.loadSiteData();
    document.getElementById("admBrand").value = d.settings.brandName || "";
    document.getElementById("admPhone").value = d.settings.phoneDisplay || "";
    document.getElementById("admWa").value = d.settings.whatsappNumber || "";
    document.getElementById("admAddress").value = d.settings.address || "";
    document.getElementById("admDoctorImg").value = d.settings.doctorImage || "";
    document.getElementById("admHeroImg").value = d.settings.heroImage || "";
    document.getElementById("admBioFr").value = (d.content && d.content.doctorBio && d.content.doctorBio.fr) || "";
    document.getElementById("admBioAr").value = (d.content && d.content.doctorBio && d.content.doctorBio.ar) || "";
    document.getElementById("admBioEn").value = (d.content && d.content.doctorBio && d.content.doctorBio.en) || "";

    document.getElementById("admServicesList").innerHTML = (d.services || []).map((s, i) => (
      '<div class="admin-item-row"><div class="form-row">' +
      '<div class="admin-field"><label>الاسم (FR)</label><input class="srv-fr" value="' + ((s.name && s.name.fr) || "") + '"></div>' +
      '<div class="admin-field"><label>الاسم (AR)</label><input class="srv-ar" value="' + ((s.name && s.name.ar) || "") + '"></div>' +
      '</div><div class="form-row">' +
      '<div class="admin-field"><label>الاسم (EN)</label><input class="srv-en" value="' + ((s.name && s.name.en) || "") + '"></div>' +
      '<div class="admin-field"><label>الفئة</label><select class="srv-cat">' +
      '<option value="massage" ' + (s.category === "massage" ? "selected" : "") + '>Massage</option>' +
      '<option value="energy" ' + (s.category === "energy" ? "selected" : "") + '>Energy</option>' +
      '<option value="sculpt" ' + (s.category === "sculpt" ? "selected" : "") + '>Sculpt & Lymphatic</option>' +
      '</select></div></div><div class="form-row">' +
      '<div class="admin-field"><label>السعر</label><input class="srv-price" value="' + (s.price || "") + '"></div>' +
      '<div class="admin-field"><label>المدة</label><input class="srv-dur" value="' + (s.duration || "") + '"></div>' +
      '</div><div class="form-row">' +
      '<div class="admin-field"><label>الوصف (FR)</label><input class="srv-dfr" value="' + ((s.desc && s.desc.fr) || "") + '"></div>' +
      '<div class="admin-field"><label>الوصف (AR)</label><input class="srv-dar" value="' + ((s.desc && s.desc.ar) || "") + '"></div>' +
      '</div><div class="admin-field"><label>الوصف (EN)</label><input class="srv-den" value="' + ((s.desc && s.desc.en) || "") + '"></div>' +
      '<button type="button" class="btn-outline" onclick="window.NaysDelSrv(' + i + ')">حذف الخدمة</button></div>'
    )).join("");

    document.getElementById("admArticlesList").innerHTML = (d.articles || []).map((a, i) => (
      '<div class="admin-item-row"><div class="form-row">' +
      '<div class="admin-field"><label>عنوان المقال (FR)</label><input class="art-tfr" value="' + ((a.title && a.title.fr) || "") + '"></div>' +
      '<div class="admin-field"><label>عنوان المقال (AR)</label><input class="art-tar" value="' + ((a.title && a.title.ar) || "") + '"></div>' +
      '</div><div class="admin-field"><label>عنوان المقال (EN)</label><input class="art-ten" value="' + ((a.title && a.title.en) || "") + '"></div>' +
      '<div class="form-row">' +
      '<div class="admin-field"><label>نص المقال (FR)</label><textarea class="art-bfr" rows="2">' + ((a.body && a.body.fr) || "") + '</textarea></div>' +
      '<div class="admin-field"><label>نص المقال (AR)</label><textarea class="art-bar" rows="2">' + ((a.body && a.body.ar) || "") + '</textarea></div>' +
      '</div><div class="admin-field"><label>نص المقال (EN)</label><textarea class="art-ben" rows="2">' + ((a.body && a.body.en) || "") + '</textarea></div>' +
      '<button type="button" class="btn-outline" onclick="window.NaysDelArt(' + i + ')">حذف المقال</button></div>'
    )).join("");

    document.getElementById("admProductsList").innerHTML = (d.products || []).map((p, i) => (
      '<div class="admin-item-row"><div class="form-row">' +
      '<div class="admin-field"><label>المنتج (FR)</label><input class="prd-fr" value="' + ((p.name && p.name.fr) || "") + '"></div>' +
      '<div class="admin-field"><label>المنتج (AR)</label><input class="prd-ar" value="' + ((p.name && p.name.ar) || "") + '"></div>' +
      '</div><div class="form-row">' +
      '<div class="admin-field"><label>المنتج (EN)</label><input class="prd-en" value="' + ((p.name && p.name.en) || "") + '"></div>' +
      '<div class="admin-field"><label>السعر</label><input class="prd-price" value="' + (p.price || "") + '"></div>' +
      '</div><div class="form-row">' +
      '<div class="admin-field"><label>رابط الشراء أو الدفع</label><input class="prd-link" value="' + (p.link || "") + '"></div>' +
      '<div class="admin-field"><label>رابط الصورة</label><input class="prd-img" value="' + (p.image || "") + '"></div>' +
      '</div><div class="form-row">' +
      '<div class="admin-field"><label>الوصف (FR)</label><input class="prd-dfr" value="' + ((p.desc && p.desc.fr) || "") + '"></div>' +
      '<div class="admin-field"><label>الوصف (AR)</label><input class="prd-dar" value="' + ((p.desc && p.desc.ar) || "") + '"></div>' +
      '</div><div class="admin-field"><label>الوصف (EN)</label><input class="prd-den" value="' + ((p.desc && p.desc.en) || "") + '"></div>' +
      '<button type="button" class="btn-outline" onclick="window.NaysDelPrd(' + i + ')">حذف المنتج</button></div>'
    )).join("");
  }

  function collectFormData() {
    const d = window.NaysSite.loadSiteData();
    d.settings.brandName = document.getElementById("admBrand").value.trim();
    d.settings.phoneDisplay = document.getElementById("admPhone").value.trim();
    d.settings.whatsappNumber = document.getElementById("admWa").value.trim().replace(/\D/g, "");
    d.settings.address = document.getElementById("admAddress").value.trim();
    d.settings.doctorImage = document.getElementById("admDoctorImg").value.trim();
    d.settings.heroImage = document.getElementById("admHeroImg").value.trim();
    d.content.doctorBio.fr = document.getElementById("admBioFr").value.trim();
    d.content.doctorBio.ar = document.getElementById("admBioAr").value.trim();
    d.content.doctorBio.en = document.getElementById("admBioEn").value.trim();

    d.services = Array.from(document.querySelectorAll("#admServicesList .admin-item-row")).map((r, i) => ({
      id: "s" + (i + 1), category: r.querySelector(".srv-cat").value,
      name: { fr: r.querySelector(".srv-fr").value.trim(), ar: r.querySelector(".srv-ar").value.trim(), en: r.querySelector(".srv-en").value.trim() },
      price: r.querySelector(".srv-price").value.trim(), duration: r.querySelector(".srv-dur").value.trim(),
      desc: { fr: r.querySelector(".srv-dfr").value.trim(), ar: r.querySelector(".srv-dar").value.trim(), en: r.querySelector(".srv-den").value.trim() }
    }));

    d.articles = Array.from(document.querySelectorAll("#admArticlesList .admin-item-row")).map((r, i) => ({
      id: "a" + (i + 1),
      title: { fr: r.querySelector(".art-tfr").value.trim(), ar: r.querySelector(".art-tar").value.trim(), en: r.querySelector(".art-ten").value.trim() },
      body: { fr: r.querySelector(".art-bfr").value.trim(), ar: r.querySelector(".art-bar").value.trim(), en: r.querySelector(".art-ben").value.trim() }
    }));

    d.products = Array.from(document.querySelectorAll("#admProductsList .admin-item-row")).map((r, i) => ({
      id: "p" + (i + 1),
      name: { fr: r.querySelector(".prd-fr").value.trim(), ar: r.querySelector(".prd-ar").value.trim(), en: r.querySelector(".prd-en").value.trim() },
      price: r.querySelector(".prd-price").value.trim(), link: r.querySelector(".prd-link").value.trim(), image: r.querySelector(".prd-img").value.trim(),
      desc: { fr: r.querySelector(".prd-dfr").value.trim(), ar: r.querySelector(".prd-dar").value.trim(), en: r.querySelector(".prd-den").value.trim() }
    }));
    return d;
  }

  async function saveForm() {
    const statusEl = document.getElementById("admStatus");
    const d = collectFormData();
    window.NaysSite.saveSiteData(d);
    window.NaysSite.renderSite();
    if (statusEl) statusEl.textContent = "جاري الرفع إلى السحابة...";
    const result = await window.NaysSite.pushToSupabase(d);
    if (statusEl) {
      statusEl.textContent = result.ok
        ? "تم الحفظ والرفع إلى السحابة بنجاح."
        : ("تم الحفظ محلياً، لكن تعذر الرفع للسحابة (" + (result.error || "تحقق من جدول site_state") + ").");
    }
  }

  window.NaysDelSrv = function (i) { const d = window.NaysSite.loadSiteData(); d.services.splice(i, 1); window.NaysSite.saveSiteData(d); buildForm(); window.NaysSite.renderSite(); };
  window.NaysDelArt = function (i) { const d = window.NaysSite.loadSiteData(); d.articles.splice(i, 1); window.NaysSite.saveSiteData(d); buildForm(); window.NaysSite.renderSite(); };
  window.NaysDelPrd = function (i) { const d = window.NaysSite.loadSiteData(); d.products.splice(i, 1); window.NaysSite.saveSiteData(d); buildForm(); window.NaysSite.renderSite(); };

  document.addEventListener("DOMContentLoaded", () => {
    const openBtn = document.getElementById("openAdminBtn");
    if (openBtn) openBtn.addEventListener("click", openAdminFlow);
    document.querySelectorAll(".admin-tab-btn").forEach((b) => {
      b.addEventListener("click", () => {
        document.querySelectorAll(".admin-tab-btn").forEach((x) => x.classList.remove("active"));
        document.querySelectorAll(".admin-panel-pane").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        document.getElementById(b.dataset.pane).classList.add("active");
      });
    });
    const f = document.getElementById("admDoctorFile");
    if (f) f.addEventListener("change", async (e) => { if (e.target.files[0]) document.getElementById("admDoctorImg").value = await toDataUrl(e.target.files[0]); });
    const addSrvBtn = document.getElementById("admAddServiceBtn");
    if (addSrvBtn) addSrvBtn.addEventListener("click", () => { const d = window.NaysSite.loadSiteData(); d.services.push({ id: "s" + Date.now(), category: "massage", duration: "45 min", price: "50€", name: { fr: "Nouveau Soin", ar: "خدمة جديدة", en: "New Service" }, desc: { fr: "Description", ar: "وصف", en: "Description" } }); window.NaysSite.saveSiteData(d); buildForm(); });
    const addArtBtn = document.getElementById("admAddArticleBtn");
    if (addArtBtn) addArtBtn.addEventListener("click", () => { const d = window.NaysSite.loadSiteData(); d.articles = d.articles || []; d.articles.push({ id: "a" + Date.now(), title: { fr: "Nouvel Article", ar: "مقال جديد", en: "New Article" }, body: { fr: "Contenu de l'article", ar: "نص المقال", en: "Article content" } }); window.NaysSite.saveSiteData(d); buildForm(); });
    const addPrdBtn = document.getElementById("admAddProductBtn");
    if (addPrdBtn) addPrdBtn.addEventListener("click", () => {
      const d = window.NaysSite.loadSiteData();
      const waDigits = ((d.settings && d.settings.whatsappNumber) || "33655565852").replace(/\D/g, "") || "33655565852";
      d.products.push({ id: "p" + Date.now(), price: "40€", image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80", link: "https://wa.me/" + waDigits, name: { fr: "Nouveau Produit", ar: "منتج جديد", en: "New Product" }, desc: { fr: "Description", ar: "وصف", en: "Description" } });
      window.NaysSite.saveSiteData(d); buildForm();
    });
    const saveAllBtn = document.getElementById("admSaveAllBtn");
    if (saveAllBtn) saveAllBtn.addEventListener("click", saveForm);
    const exportBtn = document.getElementById("admExportBtn");
    if (exportBtn) exportBtn.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(window.NaysSite.loadSiteData(), null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "nays-massage-backup.json"; a.click(); URL.revokeObjectURL(url);
    });
    const closeBtn = document.getElementById("admCloseBtn");
    if (closeBtn) closeBtn.addEventListener("click", () => { document.getElementById("adminOverlay").classList.remove("open"); });
  });
})();
