const fs = require("fs");
const LOGO = "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=80";
const PROF = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80";
const PROD = "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=80";
const CERT = "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=900&q=80";
const FB = "https://www.facebook.com/share/1KgiVgoH3U/";

const js = `<script>
function compressImgDataUrl(dataUrl, maxW, q, cb){
  const img = new Image();
  img.onload = function(){
    let w = img.width || maxW, hgt = img.height || maxW;
    if (w > maxW) { hgt = Math.round((hgt * maxW) / w); w = maxW; }
    const cv = document.createElement("canvas");
    cv.width = w; cv.height = hgt;
    const ctx = cv.getContext("2d");
    ctx.drawImage(img, 0, 0, w, hgt);
    cb(cv.toDataURL("image/jpeg", q));
  };
  img.onerror = function(){ cb(dataUrl); };
  img.src = dataUrl;
}
function pickFile(inp, targetId){
  const f = inp.files && inp.files[0];
  if (!f) return;
  const rd = new FileReader();
  rd.onload = function(ev){
    compressImgDataUrl(ev.target.result, 760, 0.72, function(small){
      const el = document.getElementById(targetId);
      if (el) el.value = small;
      inp.value = "";
    });
  };
  rd.readAsDataURL(f);
}
function pickListFile(inp, t, idx){
  const f = inp.files && inp.files[0];
  if (!f) return;
  const rd = new FileReader();
  rd.onload = function(ev){
    compressImgDataUrl(ev.target.result, 700, 0.7, function(small){
      const s = getSt();
      syncListInputs(s);
      if (s[t] && s[t][idx]) {
        s[t][idx].img = small;
        setSt(s);
        renderSite();
        drawAdmLists();
      }
      inp.value = "";
    });
  };
  rd.readAsDataURL(f);
}

const DEF={
  logoBg:"${LOGO}",
  siteTitle:"Nays Massage — مساج علاجي يدمج بحب بين الجسد والروح",
  siteIntro:"نرحب بك في مركز Nays Massage؛ حيث نقدم مساجاً علاجياً متكاملاً يجمع بحب ووعي بين الجسد والروح، ويعمل على البعد الجسدي والنفسي ومراكز الطاقة ليمنحك عناية عالية الجودة وفريدة من نوعها في تولوز (80 chemin des Courses, 31100 Toulouse · 10:00 - 19:00 من الاثنين إلى السبت).",
  bioTitle:"ناديا عمري — Nadia Amri",
  bioDesc:"ممارسة متخصصة في المساج العلاجي وتقنيات أكسس بارز والعلاج بالطاقة الحيوية، تحمل شهادات في علوم الطب البديل والعلاج بالطاقة. تدمج بحب بين الجسد والروح لتتعامل مع الجسد ليس مادياً فحسب، بل نفسياً وطاقياً ومراكز الطاقة بتوازن وعمق وسكينة.",
  bioImg:"${PROF}",
  certTitle:"الشهادات والتكوين — Certificats & Formations",
  certDesc:"شهادات وتكوينات في العلاج بالطاقة الحيوية، علوم الطب البديل، أكسس بارز، وتقنيات التدليك العلاجي المتكامل.",
  certImg:"${CERT}",
  phone:"06 55 56 58 52",
  bankInfo:"IBAN : FR76 3000 0000 0000 0000 0000 000 — Compte Nadia Amri",
  wa:"33655565852",
  tiktok:"https://www.tiktok.com",
  facebook:"${FB}",
  instagram:"https://www.instagram.com",
  services:[
    {name:"باقة الترحيب — Pack de Bienvenue",price:"60€",dur:"المدة: ساعة",desc:"جلسة علاجية متكاملة تجمع بين تهدئة الجسد وطمأنينة النفس، مثالية كأول تجربة منعشة ومريحة وموازنة للروح.",img:"${LOGO}"},
    {name:"ماديورثيرابي للوجه — Madérothérapie Faciale",price:"30€",dur:"المدة: 30 دقيقة",desc:"علاج لطيف ينشط الدورة الدموية ويمنح البشرة إشراقة وحيوية وشداً طبيعياً مع إحساس بالسكينة.",img:"${LOGO}"},
    {name:"الماديورثيرابي للجسم — Madérothérapie Corporelle",price:"70€",dur:"المدة: ساعة",desc:"تقنية علاجية طبيعية بأدوات خشبية تحفز الدورة الدموية ومراكز الجريان وتنحت القوام وتقلل السيلوليت.",img:"${LOGO}"},
    {name:"الليفتينغ الكولومبي — Lifting Colombien",price:"50€",dur:"المدة: ساعة",desc:"تقنية غير جراحية تمنح الأرداف شكلاً متناسقاً وشداً طبيعياً وتعزز الحيوية والتوازن.",img:"${LOGO}"},
    {name:"تدليك بالمناشف الساخنة — Massage Serviettes Chaudes",price:"40€",dur:"المدة: 45 دقيقة",desc:"دفء المناشف يرخّي العضلات بعمق ويخفف التوتر النفسي والجسدي ويمنح راحة وهدوءاً.",img:"${LOGO}"},
    {name:"أكسس بارز — Access Bars",price:"70€",dur:"المدة: ساعة",desc:"جلسة علاجية طاقية تعمل على نقاط الرأس لتهدئة الذهن وتحرير الضغوط الذهنية واستعادة التوازن الداخلي.",img:"${LOGO}"},
    {name:"إضافة الأحجار البركانية الساخنة — Pierres Chaudes",price:"30€",dur:"المدة: 20 دقيقة",desc:"حرارة الأحجار البركانية تخفف التشنج العضلي ومراكز التوتر وتساعد على الاسترخاء العميق.",img:"${LOGO}"},
    {name:"تدليك فروة الرأس — Massage Cuir Chevelu",price:"30€",dur:"المدة: 30 دقيقة",desc:"ينشط الدورة الدموية ويخفف الثقل الذهني والتوتر النفسي ويساعد على الصفاء والاسترخاء.",img:"${LOGO}"},
    {name:"تدليك بالأكياس العطرية الساخنة — Pochons Aromatiques",price:"30€",dur:"المدة: 20 دقيقة",desc:"أكياس عشبية دافئة تساعد على تهدئة الجسد وتخفيف الألم والتوتر وتناغم الطاقة الداخلية.",img:"${LOGO}"},
    {name:"التصريف اللمفاوي — Drainage Lymphatique",price:"70€",dur:"المدة: ساعة",desc:"تدليك علاجي لطيف يحفز الجهاز اللمفاوي، يقلل احتباس السوائل ويدعم راحة الجسد وتوازنه.",img:"${LOGO}"},
    {name:"الحجامة الجافة مع التدليك العلاجي — Hijama Sèche & Massage",price:"50€",dur:"المدة: 45 دقيقة",desc:"جلسة تجمع بين الحجامة الجافة والمساج العلاجي لتنشيط الدورة الدموية وتخفيف التشنجات ومنح الراحة.",img:"${LOGO}"}
  ],
  products:[
    {name:"Huiles & Soins Naturels",price:"35€",dur:"عناية طبيعية",desc:"منتجات طبيعية مختارة بلطف للعناية بالجسد والبشرة ودعم التوازن والسكينة.",img:"${PROD}"},
    {name:"Rituels Bien-être",price:"45€",dur:"توازن وروحانية",desc:"تركيبات طبيعية لطيفة تعزز الهدوء النفسي والطاقي وتكمل جلسات المساج العلاجي.",img:"${PROD}"}
  ]
};
function getSt(){try{const r=JSON.parse(localStorage.getItem("nays_full_v6")||"{}");return Object.assign({},DEF,r,{services:Array.isArray(r.services)?r.services:DEF.services.slice(),products:Array.isArray(r.products)?r.products:DEF.products.slice()});}catch(e){return Object.assign({},DEF);}}
function setSt(s){localStorage.setItem("nays_full_v6",JSON.stringify(s));}
function renderSite(){const s=getSt(),t=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v;},im=(id,v,f)=>{const e=document.getElementById(id);if(e)e.src=v||f;};const banner=document.getElementById("logo-banner");if(banner)banner.style.setProperty("--logo-url","url('"+(s.logoBg||DEF.logoBg)+"')");im("v-logo-mini",s.logoBg,DEF.logoBg);t("v-site-title",s.siteTitle);t("v-site-intro",s.siteIntro);t("v-bio-title",s.bioTitle);t("v-bio-desc",s.bioDesc);im("v-bio-img",s.bioImg,DEF.bioImg);t("v-cert-title",s.certTitle);t("v-cert-desc",s.certDesc);im("v-cert-img",s.certImg,DEF.certImg);t("v-phone","Téléphone : "+s.phone);t("v-bank-info",s.bankInfo);const wa=document.getElementById("s-wa");if(wa)wa.href="https://wa.me/"+String(s.wa||"").replace(/[^0-9]/g,"");const tt=document.getElementById("s-tt");if(tt)tt.href=s.tiktok||"#";const fb=document.getElementById("s-fb");if(fb)fb.href=s.facebook||"${FB}";const ig=document.getElementById("s-ig");if(ig)ig.href=s.instagram||"#";const sb=document.getElementById("v-services");if(sb)sb.innerHTML=s.services.map(x=>\`<div class="card"><div><img src="\${x.img||"${LOGO}"}" alt="\${x.name}"/><h3 style="margin:0 0 .25rem;color:#1f4f3b;font-size:1rem;">\${x.name}</h3><div class="meta-row"><span class="price">\${x.price}</span><span class="dur">\${x.dur||""}</span></div><p style="margin:0 0 .85rem;font-size:.88rem;color:#2c4439;">\${x.desc}</p></div><button type="button" class="btn" onclick="openBk('\${(x.name+" — "+x.price+(x.dur?" ("+x.dur+")":"")).replace(/'/g,"")}')">حجز هذه الجلسة / Réserver</button></div>\`).join("");const pb=document.getElementById("v-products");if(pb)pb.innerHTML=s.products.map(x=>\`<div class="card"><div><img src="\${x.img||"${PROD}"}" alt="\${x.name}"/><h3 style="margin:0 0 .25rem;color:#1f4f3b;font-size:1rem;">\${x.name}</h3><div class="meta-row"><span class="price">\${x.price}</span><span class="dur">\${x.dur||""}</span></div><p style="margin:0 0 .85rem;font-size:.88rem;color:#2c4439;">\${x.desc}</p></div><button type="button" class="btn" onclick="openBk('\${(x.name+" — "+x.price).replace(/'/g,"")}')">طلب المنتج / Commander</button></div>\`).join("");}
function openBk(label){const s=getSt(),lbl=document.getElementById("bk-selected-label"),bb=document.getElementById("bk-bank-box"),dt=document.getElementById("bk-date");if(lbl)lbl.value=label||"جلسة من Nays Massage";if(bb)bb.value=s.bankInfo;if(dt&&!dt.value)dt.value=new Date().toISOString().slice(0,10);document.getElementById("bk-modal").classList.add("open");}
function sendBk(){const s=getSt(),item=document.getElementById("bk-selected-label").value,name=(document.getElementById("bk-name").value||"").trim(),phone=(document.getElementById("bk-phone").value||"").trim(),bdate=(document.getElementById("bk-date").value||"").trim(),btime=(document.getElementById("bk-time").value||"").trim(),note=(document.getElementById("bk-note").value||"").trim(),msg="مرحباً Nays Massage، طلب حجز: "+item+(name?" | الاسم واللقب: "+name:"")+(phone?" | الهاتف: "+phone:"")+(bdate?" | التاريخ: "+bdate:"")+(btime?" | الوقت: "+btime:"")+(note?" | ملاحظات: "+note:"");window.open("https://wa.me/"+String(s.wa||"33655565852").replace(/[^0-9]/g,"")+"?text="+encodeURIComponent(msg),"_blank");document.getElementById("bk-modal").classList.remove("open");}
function drawAdmLists(){const s=getSt(),fn=(t,id)=>{const e=document.getElementById(id);if(!e)return;e.innerHTML=s[t].map((it,i)=>\`<div class="adm-item"><div style="display:grid;grid-template-columns:1fr 90px;gap:.4rem;"><input type="text" data-type="\${t}" data-idx="\${i}" data-f="name" value="\${it.name.replace(/"/g,"&quot;")}"/><input type="text" data-type="\${t}" data-idx="\${i}" data-f="price" value="\${it.price.replace(/"/g,"&quot;")}"/></div><input type="text" data-type="\${t}" data-idx="\${i}" data-f="dur" value="\${(it.dur||"").replace(/"/g,"&quot;")}" placeholder="المدة"/><div style="display:flex;gap:.35rem;align-items:center;flex-wrap:wrap;"><input type="text" data-type="\${t}" data-idx="\${i}" data-f="img" value="\${(it.img||"").replace(/"/g,"&quot;")}" placeholder="رابط أو صورة من الهاتف" style="flex:1 1 150px;"/><label class="btn sec sm" style="margin:0;">من الهاتف<input type="file" accept="image/*" hidden onchange="pickListFile(this,\'${t}\',\${i})"/></label></div><textarea rows="2" data-type="\${t}" data-idx="\${i}" data-f="desc">\${it.desc}</textarea><div style="text-align:right;"><button type="button" class="btn del sm" onclick="removeEntry('\${t}',\${i})">حذف</button></div></div>\`).join("");};fn("services","a-srv-list");fn("products","a-prd-list");}
function syncListInputs(s){document.querySelectorAll("[data-type][data-idx][data-f]").forEach(inp=>{const t=inp.getAttribute("data-type"),i=Number(inp.getAttribute("data-idx")),f=inp.getAttribute("data-f");if(s[t]&&s[t][i])s[t][i][f]=inp.value;});}
function addEntry(t){const s=getSt();syncListInputs(s);const p=t==="services"?"srv":"prd",name=(document.getElementById("add-"+p+"-name").value||"").trim(),price=(document.getElementById("add-"+p+"-price").value||"").trim()||"50€",dur=(document.getElementById("add-"+p+"-dur").value||"").trim()||"",img=(document.getElementById("add-"+p+"-img").value||"").trim()||(t==="services"?"${LOGO}":"${PROD}"),desc=(document.getElementById("add-"+p+"-desc").value||"").trim()||"نبذة تعريفية عن الخدمة";if(!name)return alert("أدخل الاسم أولاً");s[t].push({name,price,dur,img,desc});setSt(s);["name","price","dur","img","desc"].forEach(k=>document.getElementById("add-"+p+"-"+k).value="");renderSite();drawAdmLists();}
function removeEntry(t,i){const s=getSt();syncListInputs(s);s[t].splice(i,1);setSt(s);renderSite();drawAdmLists();}
window.openAdm=function(){const pass=prompt("أدخل رمز لوحة الأدمن (1993):");if(String(pass||"").trim()!=="1993"){if(pass!==null)alert("كلمة المرور غير صحيحة");return;}const s=getSt(),map={"a-logo-bg":"logoBg","a-site-title":"siteTitle","a-site-intro":"siteIntro","a-bio-title":"bioTitle","a-bio-desc":"bioDesc","a-bio-img":"bioImg","a-cert-title":"certTitle","a-cert-desc":"certDesc","a-cert-img":"certImg","a-phone":"phone","a-bank":"bankInfo","a-wa":"wa","a-tt":"tiktok","a-fb":"facebook","a-ig":"instagram"};Object.keys(map).forEach(id=>{const el=document.getElementById(id);if(el)el.value=s[map[id]]||"";});drawAdmLists();document.getElementById("adm-modal").classList.add("open");};
function saveAllAdm(){const s=getSt(),map={"a-logo-bg":"logoBg","a-site-title":"siteTitle","a-site-intro":"siteIntro","a-bio-title":"bioTitle","a-bio-desc":"bioDesc","a-bio-img":"bioImg","a-cert-title":"certTitle","a-cert-desc":"certDesc","a-cert-img":"certImg","a-phone":"phone","a-bank":"bankInfo","a-wa":"wa","a-tt":"tiktok","a-fb":"facebook","a-ig":"instagram"};Object.keys(map).forEach(id=>{const el=document.getElementById(id);if(el&&el.value.trim())s[map[id]]=el.value.trim();});syncListInputs(s);setSt(s);renderSite();document.getElementById("adm-modal").classList.remove("open");alert("تم حفظ جميع التعديلات");}
function resetAll(){localStorage.removeItem("nays_full_v6");renderSite();document.getElementById("adm-modal").classList.remove("open");alert("تمت استعادة الافتراضي");}
renderSite();
</script>`;

let cur = fs.readFileSync("index.html", "utf8");
cur = cur.replace('<div id="f2-mount"></div>', js);
fs.writeFileSync("index.html", cur, "utf8");

["soins.html", "produits.html", "a-propos.html", "contact.html"].forEach(f => {
  if (fs.existsSync(f)) {
    fs.writeFileSync(f, '<!DOCTYPE html><html><head><meta charset="UTF-8"/><meta http-equiv="refresh" content="0;url=index.html"/></head><body><script>location.replace("index.html");</script></body></html>', "utf8");
  }
});
console.log("F2_COMPLETE_ALL_FIXED");
