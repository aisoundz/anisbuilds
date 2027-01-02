"""Draws the weekly AnisBuilds email art. Usage: python3 make.py issue.json OUTDIR
issue.json: {"issue":2,"bg":"#4fb3e8","big":"READ","photo":"olive-jacket","line1":"...","line2":"...",
 "dinner_title":"...","dinner_text":"...","question":"...","teach_html":"teach.html"}
big: 1 short word or number. line1/line2: up to about 24 letters each. teach_html: a 640 wide body you write (see teach-example.html).
Needs: pip install playwright pillow, and chromium."""
import json,sys,os
from playwright.sync_api import sync_playwright
from PIL import Image
K=os.path.dirname(os.path.abspath(__file__));d=json.load(open(sys.argv[1]));out=sys.argv[2];os.makedirs(out,exist_ok=True)
N,O,S='#0d1b30','#ff7a1a','#4fb3e8'
BASE='''<meta charset=utf8><base href="file://%s/"><style>@font-face{font-family:Inter;src:url(inter.woff2);font-weight:100 900}@font-face{font-family:BC;src:url(bc.ttf)}*{margin:0;box-sizing:border-box}body{width:640px;font-family:Inter;overflow:hidden;position:relative;color:#fff}.c{font-family:BC;text-transform:uppercase;line-height:.88}.a{position:absolute}.fit{white-space:nowrap;display:inline-block}</style>'''%K
FIT='''<script>document.fonts.ready.then(()=>{document.querySelectorAll('.fit').forEach(e=>{let m=+e.dataset.max,w=+e.dataset.w,s=m;e.style.fontSize=s+'px';while(e.offsetWidth>w&&s>20)e.style.fontSize=(--s)+'px'});document.querySelectorAll('.fith').forEach(e=>{let s=+e.dataset.max;e.style.fontSize=s+'px';while(e.scrollHeight>+e.dataset.h&&s>20)e.style.fontSize=(--s)+'px'})})</script>'''
W={'navy-sweater':(590,50,262),'suit-real-photo':(585,86,232),'olive-jacket':(850,-60,262),'black-bomber':(900,-58,262)}
w,x,y=W[d['photo']];bg=d['bg'];hot=O if bg.lower()!=O else O
P={}
P['1-cover']=(820,f'''<body style="height:820px;background:{bg}"><div class=a style="left:28px;right:28px;top:22px;display:flex;justify-content:space-between;align-items:baseline;color:{N};border-bottom:3px solid {N};padding-bottom:10px"><b style="font-size:24px;letter-spacing:-.02em">AnisBuilds</b><b style="font-size:16px">Issue {d["issue"]}</b></div>
<div class=a style="left:0;right:0;top:84px;height:300px;display:flex;align-items:center;justify-content:center;color:{N}"><span class="c fit" data-max=372 data-w=586 style="line-height:.8;letter-spacing:-.02em">{d["big"]}</span></div>
<img class=a src="{d["photo"]}.webp" style="width:{w}px;left:{x}px;top:{y}px"><div class=a style="left:0;right:0;bottom:0;height:270px;background:linear-gradient({N}00,{N} 58%)"></div>
<div class=a style="left:28px;bottom:22px"><div><span class="c fit" data-max=62 data-w=584>{d["line1"]}</span></div><div><span class="c fit" data-max=62 data-w=584 style="color:{O}">{d["line2"]}</span></div></div></body>''')
P['3-dinner']=(520,f'''<body style="height:520px;background:#fff1dc;color:{N}"><div class="a c" style="left:28px;top:30px;background:{O};font-size:36px;padding:12px 18px 8px;border-radius:10px">Say this at dinner</div><div class="a c fith" data-max=92 data-h=250 style="left:28px;right:24px;top:112px">{d["dinner_title"]}</div><div class=a style="left:28px;right:28px;bottom:34px;font-size:29px;line-height:1.3;font-weight:500">{d["dinner_text"]}</div></body>''')
P['4-question']=(500,f'''<body style="height:500px;background:{N}"><div class=a style="left:28px;right:28px;top:20px;height:402px;background:{O};border-radius:44px;color:{N};padding:42px 38px"><div class="c fith" data-max=90 data-h=318>{d["question"]}</div></div><svg class=a style="left:70px;top:418px" width=90 height=70><path d="M0 0H84L8 66Z" fill="{O}"/></svg></body>''')
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':640,'height':800},device_scale_factor=2)
    def shot(k,h,t):
        f=f'{out}/_{k}.html';open(f,'w').write(BASE+t+FIT);g.goto('file://'+os.path.abspath(f));g.wait_for_timeout(500)
        if h is None:h=g.evaluate('document.body.offsetHeight')
        g.set_viewport_size({'width':640,'height':h});g.screenshot(path=f'{out}/{k}.png');Image.open(f'{out}/{k}.png').convert('RGB').save(f'{out}/{k}.jpg',quality=88,optimize=True);os.remove(f);os.remove(f'{out}/{k}.png')
    for k,(h,t) in P.items():shot(k,h,t)
    if d.get('teach_html'):shot('2-teach',None,open(d['teach_html']).read())
    b.close()
