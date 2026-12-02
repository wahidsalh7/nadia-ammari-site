import json, re
p = "index.html"
h = open(p, encoding="utf-8").read()
i = h.find("const DEF = ")
e = h.find(";\n", i)
d = json.loads(h[i+12:e])
