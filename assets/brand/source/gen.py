import subprocess, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
OUT="/home/claude/work/out"; os.makedirs(OUT,exist_ok=True)

DROP="M512 150 C512 150 252 452 252 620 A260 260 0 0 0 772 620 C772 452 512 150 512 150 Z"
LIGHT,MED,HEAVY="#facc15","#fb923c","#f43f5e"
def mark(uid, mono=None, gap_fill=None):
    # drop in blue, lower half sliced into three rising intensity bars
    blue = f"url(#{uid}b)" if not mono else mono[0]
    c = [LIGHT,MED,HEAVY] if not mono else mono[1:]
    defs=f'''<linearGradient id="{uid}b" x1="0" y1="150" x2="0" y2="880" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#0b6bcb"/></linearGradient>
<clipPath id="{uid}c"><path d="{DROP}"/></clipPath>'''
    g=gap_fill or "none"
    bars=""
    xs=[252,432,612]; tops=[650,540,420]; w=160
    for x,t,col in zip(xs,tops,c):
        bars+=f'<rect x="{x}" y="{t}" width="{w}" height="500" fill="{col}"/>'
    # thin separators carved out of the bars so they read as three
    sep=f'<g fill="{blue}">' + "".join(f'<rect x="{x-9}" y="140" width="18" height="900"/>' for x in (432,612)) + "</g>"
    body=f'<path d="{DROP}" fill="{blue}"/><g clip-path="url(#{uid}c)">{bars}{sep}</g>'
    return defs, body

BG='''<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1024" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#1b2633"/><stop offset="1" stop-color="#05070a"/></linearGradient>'''
def icon(bg=True, mono=None, scale=0.86, rounded=False, name="x"):
    d,b=mark("m",mono,gap_fill=("#0d1218" if bg else None))
    s=scale; tx=512*(1-s); ty=512*(1-s)+ (512-515)*s  # mark spans 150..880, center 515
    rr=' rx="225"' if rounded else ""
    bgrect=f'<rect width="1024" height="1024"{rr} fill="url(#bg)"/>' if bg else ""
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><defs>{BG}{d}</defs>{bgrect}<g transform="translate({tx:.1f} {ty:.1f}) scale({s})">{b}</g></svg>'
    open(f"{OUT}/{name}.svg","w").write(svg); return svg

def png(svgname, size, pngname=None, bg=None):
    p=f"{OUT}/{pngname or svgname+'-'+str(size)}.png"
    cmd=["rsvg-convert","-w",str(size),"-h",str(size),f"{OUT}/{svgname}.svg","-o",p]
    subprocess.run(cmd,check=True); return p

# --- app icons
icon(name="AppIcon")                       # iOS: full-bleed square, system rounds it
icon(bg=False, name="AppIcon-dark")         # iOS 18 dark appearance: transparent bg
icon(bg=False, mono=["#6f6f6f","#a8a8a8","#d4d4d4","#ffffff"], name="AppIcon-tinted")  # iOS 18 tinted: grayscale
icon(scale=0.68, name="icon-maskable")      # Android/PWA maskable: mark inside safe zone
icon(rounded=True, scale=0.98, name="favicon")  # browsers: rounded tile
png("AppIcon",1024,"AppIcon-1024")
png("AppIcon-dark",1024,"AppIcon-dark-1024")
png("AppIcon-tinted",1024,"AppIcon-tinted-1024")
png("AppIcon",180,"apple-touch-icon")
png("AppIcon",192,"icon-192"); png("AppIcon",512,"icon-512")
png("icon-maskable",512,"icon-maskable-512")
for s in (16,32,48): png("favicon",s,f"favicon-{s}")
subprocess.run(["convert",f"{OUT}/favicon-16.png",f"{OUT}/favicon-32.png",f"{OUT}/favicon-48.png",f"{OUT}/favicon.ico"],check=True)

# --- wordmark lockups (text converted to outlines, no font dependency)
def text_path(txt, font, size, x, y):
    f=TTFont(font); gs=f.getGlyphSet(); cmap=f.getBestCmap(); upm=f["head"].unitsPerEm
    sc=size/upm; out=[]; cx=x; hmtx=f["hmtx"]
    for ch in txt:
        gn=cmap[ord(ch)]
        pen=SVGPathPen(gs); tp=TransformPen(pen,(sc,0,0,-sc,cx,y)); gs[gn].draw(tp)
        out.append(pen.getCommands()); cx+=hmtx[gn][0]*sc
    return " ".join(out), cx-x
SEMI="/usr/share/fonts/opentype/inter/InterDisplay-SemiBold.otf"
REG="/usr/share/fonts/opentype/inter/InterDisplay-Medium.otf"
def lockup(name, ink, sub):
    d,b=mark("w")
    t1,w1=text_path("Hourly Rain Odds",SEMI,150,0,0)
    t2,w2=text_path("HOW HARD IS IT GOING TO RAIN?",REG,46,0,0)
    sc=380/730; tx=30-252*sc; ty=30-150*sc
    W=int(360+max(w1,w2)+40)
    svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} 440"><defs>{d}</defs>
<g transform="translate({tx:.1f} {ty:.1f}) scale({sc:.4f})">{b}</g>
<g transform="translate(350 237)" fill="{ink}"><path d="{t1}"/></g>
<g transform="translate(354 312)" fill="{sub}"><path d="{t2}"/></g></svg>'''
    open(f"{OUT}/{name}.svg","w").write(svg)
    subprocess.run(["rsvg-convert","-w",str(W*2),f"{OUT}/{name}.svg","-o",f"{OUT}/{name}.png"],check=True)
lockup("logo-horizontal-on-dark","#eef4f8","#7f93a3")
lockup("logo-horizontal-on-light","#15222d","#5a6e7e")
# mark only, transparent
d,b=mark("k"); open(f"{OUT}/logo-mark.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="242 140 540 750"><defs>{d}</defs>{b}</svg>')
subprocess.run(["rsvg-convert","-h","1024",f"{OUT}/logo-mark.svg","-o",f"{OUT}/logo-mark.png"],check=True)
print("ok")
