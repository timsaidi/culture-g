import json
W = lambda t: {"label": "Wikipédia : " + t, "url": "https://fr.wikipedia.org/wiki/" + t.replace(" ", "_")}
def Q(q, choices, answer, explain, src): return {"type":"qcm","q":q,"choices":choices,"answer":answer,"explain":explain,"source":src}
def N(q, answer, explain, src, tol=0, unit=None):
    d={"type":"number","q":q,"answer":answer,"tolerance":tol,"explain":explain,"source":src}
    if unit: d["unit"]=unit
    return d
def T(q, answers, explain, src): return {"type":"text","q":q,"answers":answers,"explain":explain,"source":src}
def O(q, items, explain, src, hint=None):
    d={"type":"order","q":q,"items":items,"explain":explain,"source":src}
    if hint: d["hint"]=hint
    return d
def P(*paras): return "".join(p if p.startswith("<") else f"<p>{p}</p>" for p in paras)
def K(t): return f'<p class="key">{t}</p>'
def L(id, title, html, sources, questions, points=20, pick=5):
    return {"id":id,"title":title,"points":points,"pick":pick,"html":html,"sources":sources,"questions":questions}


# ---------- illustrations (Wikimedia Commons, domaine public ou CC0) ----------
from urllib.parse import quote
def IMG(file, caption, licence="Domaine public"):
    f=file.replace(" ","_")
    return {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/"+quote(f)+"?width=960",
            "caption":caption,"credit":licence+", Wikimedia Commons","page":"https://commons.wikimedia.org/wiki/File:"+quote(f)}
