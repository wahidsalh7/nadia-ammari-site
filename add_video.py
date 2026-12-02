import json, re
h = open("index.html", encoding="utf-8").read()
i = h.find("const DEF = ")
e = h.find(";\n", i)
d = json.loads(h[i+12:e])
v_url = "https://vm.tiktok.com/ZSsXycUhU/"
d["videos"] = [{"title": "\u062c\u0644\u0633\u0627\u062a \u0627\u0644\u0639\u0644\u0627\u062c \u0648\u0627\u0644\u0645\u0633\u0627\u062c \u0648\u0622\u0631\u0627\u0621 \u0627\u0644\u0632\u0628\u0627\u0626\u0646 \u2014 Nadia Amri", "url": v_url, "note": "\u0645\u0642\u0637\u0639 \u0645\u0647\u0645 \u064a\u0648\u0636\u062d \u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u0639\u0644\u0627\u062c \u0648\u0627\u0644\u062c\u0644\u0633\u0627\u062a \u0648\u0627\u0644\u0645\u0633\u0627\u062c \u0648\u062a\u062c\u0627\u0631\u0628 \u0627\u0644\u0632\u0628\u0627\u0626\u0646."}]]
nh = h[:i] + "const DEF = " + json.dumps(d, ensure_ascii=False) + h[e:]
nh = re.sub(r"const BUILD_VER = \"[^\"]*\";", "const BUILD_VER = \"nadia_build_20261202_v12\";", nh)
block = "<section id=\"videos-sec\" style=\"max-width:1080px;margin:2rem auto;padding:1.25rem;background:#f8fbf9;border:1px solid #d5e5dc;border-radius:16px\"><h2 style=\"margin:0 0 .75rem 0;color:#1b4332\">Vid\u00e9os &amp; T\u00e9moignages \u2014 \u0627\u0644\u0641\u064a\u062f\u064a\u0648\u0647\u0627\u062a \u0648\u0622\u0631\u0627\u0621 \u0627\u0644\u0632\u0628\u0627\u0626\u0646</h2><div id=\"v-videos-list\" style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1rem\"></div></section>"
script = "<script>(function(){var box=document.getElementById(\"v-videos-list\");if(!box)return;var vids=(window.__NADIA_FRESH_DEF__&&window.__NADIA_FRESH_DEF__.videos)||[];try{var st=JSON.parse(localStorage.getItem(\"nays_v11\")||\"{}\");if(Array.isArray(st.videos)&&st.videos.length)vids=st.videos;}catch(e){}box.innerHTML=vids.map(function(v){return \"<div style=\\'background:#fff;border:1px solid #dce9e2;border-radius:12px;padding:1rem;display:grid;gap:.6rem\\'><strong>\"+(v.title||\"Vid\u00e9o\")+"</strong><p style=\\'margin:0;color:#3d5a4c;font-size:.92rem\\'>\"+(v.note||\"\")+"</p><a href=\\'\"+v.url+\"\\' target=\\'_blank\\' rel=\\'noopener noreferrer\\' style=\\'display:inline-block;text-align:center;background:#2d6a4f;color:#fff;padding:.6rem 1rem;border-radius:8px;text-decoration:none;font-weight:bold\\'>\u0645\u0634\u0627\u0647\u062f\u0629 \u0627\u0644\u0641\u064a\u062f\u064a\u0648 \u0639\u0644\u0649 TikTok</a></div>\";}).join(\"\");})();</script>"
if "id=\"videos-sec\"" not in nh:
    nh = nh.replace("</body>", block + "\n" + script + "\n</body>")
open("index.html", "w", encoding="utf-8").write(nh)
print("VIDEO_ADDED_V12")
