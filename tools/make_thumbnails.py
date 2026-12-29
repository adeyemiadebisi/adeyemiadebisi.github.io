"""Custom 800x400 SVG thumbnails for portfolio projects (indigo & gold theme)."""
import math, random, sys, os

OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)
F = "Segoe UI, Arial, sans-serif"
GOLD, LAV, PALE, INK = "#fcd34d", "#c7d2fe", "#e0e7ff", "#1e1b4b"


def frame(kicker, lines, sub, art, grad=("#1e1b4b", "#3730a3", "#6d28d9")):
    esc = lambda s: s.replace("&amp;", "&").replace("&", "&amp;")
    kicker, sub, lines = esc(kicker), esc(sub), [esc(s) for s in lines]
    t ="".join(f'<text x="40" y="{y}" font-family="{F}" font-size="32" font-weight="800" fill="#fff">{s}</text>'
                for s, y in zip(lines, ([250] if len(lines) == 1 else [222, 262])))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400" width="800" height="400">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{grad[0]}"/><stop offset=".6" stop-color="{grad[1]}"/><stop offset="1" stop-color="{grad[2]}"/></linearGradient></defs>
<rect width="800" height="400" fill="url(#bg)"/>
<g>{art}</g>
<text x="40" y="80" font-family="{F}" font-size="15" font-weight="700" letter-spacing="3" fill="{GOLD}">{kicker}</text>
{t}
<text x="40" y="300" font-family="{F}" font-size="17" fill="{LAV}">{sub}</text>
</svg>'''


def tree(x, y, s, fill):
    return (f'<rect x="{x - 3 * s}" y="{y}" width="{6 * s}" height="{22 * s}" rx="2" fill="#a16207"/>'
            f'<circle cx="{x}" cy="{y - 6 * s}" r="{20 * s}" fill="{fill}" stroke="{INK}" stroke-width="1.5"/>'
            f'<circle cx="{x - 12 * s}" cy="{y + 4 * s}" r="{13 * s}" fill="{fill}" stroke="{INK}" stroke-width="1.5"/>'
            f'<circle cx="{x + 12 * s}" cy="{y + 4 * s}" r="{13 * s}" fill="{fill}" stroke="{INK}" stroke-width="1.5"/>')


def pin(x, y, c=GOLD, s=1):
    return (f'<path d="M{x} {y} c{-10 * s} {-14 * s} {-14 * s} {-20 * s} {-14 * s} {-28 * s} a{14 * s} {14 * s} 0 0 1 {28 * s} 0 '
            f'c0 {8 * s} {-4 * s} {14 * s} {-14 * s} {28 * s}z" fill="{c}" stroke="{INK}" stroke-width="1.5"/>'
            f'<circle cx="{x}" cy="{y - 28 * s}" r="{5 * s}" fill="{INK}"/>')


def window(x, y, w, h, inner):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="12" fill="#fff" fill-opacity=".1" stroke="{LAV}" stroke-opacity=".6" stroke-width="1.5"/>'
            f'<rect x="{x}" y="{y}" width="{w}" height="26" rx="12" fill="{LAV}" fill-opacity=".22"/>'
            + "".join(f'<circle cx="{x + 18 + i * 16}" cy="{y + 13}" r="4.5" fill="{c}"/>' for i, c in enumerate(["#f87171", GOLD, "#a3e635"]))
            + inner)


def cyl(x, y, w, h, fill="#818cf8"):
    rx, ry = w / 2, 12
    return (f'<path d="M{x} {y} v{h} a{rx} {ry} 0 0 0 {w} 0 v{-h}" fill="{fill}" stroke="{INK}" stroke-width="1.5"/>'
            + "".join(f'<path d="M{x} {y + h * k / 3} a{rx} {ry} 0 0 0 {w} 0" fill="none" stroke="{INK}" stroke-width="1.5" stroke-opacity=".6"/>' for k in (1, 2))
            + f'<ellipse cx="{x + rx}" cy="{y}" rx="{rx}" ry="{ry}" fill="{PALE}" stroke="{INK}" stroke-width="1.5"/>')


def doc(x, y, w=70, h=90, fill="#fff"):
    return (f'<path d="M{x} {y} h{w - 18} l18 18 v{h - 18} h{-w} z" fill="{fill}" stroke="{INK}" stroke-width="1.5"/>'
            + "".join(f'<rect x="{x + 10}" y="{y + 28 + i * 13}" width="{w - 20 - (i % 2) * 14}" height="5" rx="2" fill="#a5b4fc"/>' for i in range(4)))


R = random.Random(7)
T = {}

# 1 Tree health: rows of trees coloured by health (NDVI-style), legend
art = ""
pal = ["#fcd34d", "#bef264", "#86efac", "#4ade80", "#16a34a"]
for r, y in enumerate([150, 235, 320]):
    for c in range(5):
        x = 470 + c * 62 + (r % 2) * 30
        art += tree(x, y, .8, pal[(c + r * 2 + R.randint(0, 2)) % 5])
art += "".join(f'<rect x="{590 + i * 24}" y="358" width="24" height="10" fill="{c}"/>' for i, c in enumerate(pal))
art += f'<text x="590" y="352" font-family="{F}" font-size="11" fill="{PALE}">low  NDVI  high</text>'
T["trees"] = frame("VEGETATION INDICES", ["Tree Health", "Monitoring"], "EVI · LAI · NDVI · NDMI — Kaduna State", art,
                   ("#14213d", "#1e3a5f", "#3730a3"))

# 2 Zero-dose: ward boundaries, pins, vaccine vial
art = ""
for i in range(5):
    art += f'<polygon points="{" ".join(f"{460 + 60 * (i % 3) + R.randint(-8, 8) + dx},{90 + 110 * (i // 3) + R.randint(-8, 8) + dy}" for dx, dy in [(0, 0), (120, 0), (120, 110), (0, 110)])}" fill="{LAV}" fill-opacity="{.06 + .07 * i}" stroke="{LAV}" stroke-opacity=".5" stroke-dasharray="6 4"/>'
for x, y in [(500, 170), (560, 140), (620, 200), (680, 165), (540, 260), (660, 290), (600, 300)]:
    art += pin(x, y, GOLD if R.random() > .35 else "#f87171", .8)
art += (f'<g transform="translate(720 300) rotate(20)"><rect x="-14" y="-40" width="28" height="56" rx="5" fill="{PALE}" stroke="{INK}" stroke-width="1.5"/>'
        f'<rect x="-14" y="-12" width="28" height="22" fill="#a78bfa"/><rect x="-10" y="-52" width="20" height="12" rx="3" fill="{GOLD}" stroke="{INK}" stroke-width="1.5"/></g>')
T["zerodose"] = frame("US-CDC · FIELD MAPPING", ["Zero-Dose", "Children"], "Katcha, Rafi, Mariga & Kontagora LGAs", art)

# 3 Helmets crop labelling: field rows, geo-tagged points, satellite
art = ""
for i in range(7):
    art += f'<path d="M{430 + i * 30} 360 L{560 + i * 18} 170" stroke="#a3e635" stroke-opacity=".55" stroke-width="7" stroke-linecap="round"/>'
art += f'<path d="M420 360 L560 170 L700 170 L760 360 Z" fill="#65a30d" fill-opacity=".18" stroke="{LAV}" stroke-opacity=".5"/>'
for x, y, l in [(520, 300, "maize"), (640, 250, "rice"), (700, 330, "sorghum")]:
    art += pin(x, y, GOLD, .8) + f'<rect x="{x + 14}" y="{y - 46}" width="{len(l) * 8 + 14}" height="20" rx="5" fill="#fff"/><text x="{x + 21}" y="{y - 31}" font-family="{F}" font-size="12" font-weight="700" fill="{INK}">{l}</text>'
art += (f'<g transform="translate(680 85) rotate(-25)"><rect x="-16" y="-12" width="32" height="24" rx="3" fill="{PALE}" stroke="{INK}" stroke-width="1.5"/>'
        f'<rect x="-62" y="-9" width="40" height="18" fill="#6366f1" stroke="{INK}"/><rect x="22" y="-9" width="40" height="18" fill="#6366f1" stroke="{INK}"/></g>'
        f'<path d="M660 110 L600 170 M675 112 L650 170" stroke="{GOLD}" stroke-opacity=".6" stroke-dasharray="4 5" stroke-width="2"/>')
T["helmets"] = frame("NASA HARVEST", ["“Helmets” Crop", "Labelling"], "Geo-tagged labels for crop-type mapping", art)

# 4 Urban heat: city blocks as heat map + thermometer
art = ""
heat = ["#4338ca", "#7c3aed", "#f59e0b", "#f97316", "#ef4444"]
for r in range(6):
    for c in range(7):
        d = math.hypot(r - 2.6, c - 3.2)
        k = max(0, min(4, int(4.6 - d * 1.15 + R.random() * .8)))
        art += f'<rect x="{445 + c * 42}" y="{70 + r * 42}" width="36" height="36" rx="4" fill="{heat[k]}" fill-opacity=".9"/>'
art += (f'<rect x="752" y="80" width="18" height="200" rx="9" fill="{PALE}" stroke="{INK}" stroke-width="1.5"/>'
        f'<rect x="756" y="150" width="10" height="130" rx="5" fill="#ef4444"/><circle cx="761" cy="292" r="18" fill="#ef4444" stroke="{INK}" stroke-width="1.5"/>')
T["heat"] = frame("LANDSAT · EARTH ENGINE", ["Urban Heat", "Islands"], "Land surface temperature, Nigerian cities", art)

# 5 Accessibility: roads, health facility, service-area rings
art = "".join(f'<circle cx="600" cy="200" r="{r}" fill="{GOLD}" fill-opacity="{.05 + .04 * (4 - i)}" stroke="{GOLD}" stroke-opacity=".6" stroke-dasharray="6 5"/>'
              for i, r in enumerate([150, 110, 70]))
for a in range(0, 360, 45):
    x2, y2 = 600 + 190 * math.cos(math.radians(a + 10)), 200 + 190 * math.sin(math.radians(a + 10))
    art += f'<path d="M600 200 Q{600 + 80 * math.cos(math.radians(a + 35)):.0f} {200 + 80 * math.sin(math.radians(a + 35)):.0f} {x2:.0f} {y2:.0f}" fill="none" stroke="{PALE}" stroke-opacity=".55" stroke-width="3"/>'
art += (f'<rect x="575" y="175" width="50" height="50" rx="10" fill="#fff" stroke="{INK}" stroke-width="2"/>'
        f'<rect x="593" y="182" width="14" height="36" fill="#ef4444"/><rect x="582" y="193" width="36" height="14" fill="#ef4444"/>')
for x, y in [(480, 120), (700, 110), (720, 290), (500, 300), (640, 330)]:
    art += f'<circle cx="{x}" cy="{y}" r="7" fill="{LAV}" stroke="{INK}" stroke-width="1.5"/>'
art += f'<text x="560" y="372" font-family="{F}" font-size="11" fill="{PALE}">5 · 10 · 15 km service areas</text>'
T["access"] = frame("NETWORK ANALYST · ARCPY", ["Health Facility", "Accessibility"], "Service areas — Kontagora, Niger State", art)

# 6 SFTAS building enumeration: footprints, highlighted ones, clipboard
art = ""
for r in range(5):
    for c in range(6):
        w, h = 34 + R.randint(-6, 10), 30 + R.randint(-6, 10)
        on = R.random() < .45
        art += f'<rect x="{440 + c * 50}" y="{70 + r * 52}" width="{w}" height="{h}" fill="{GOLD if on else LAV}" fill-opacity="{.85 if on else .25}" stroke="{INK if on else LAV}" stroke-opacity=".7"/>'
art += (f'<g transform="translate(700 250)"><rect x="0" y="0" width="74" height="96" rx="8" fill="#fff" stroke="{INK}" stroke-width="2"/>'
        f'<rect x="22" y="-8" width="30" height="16" rx="4" fill="#6366f1"/>'
        + "".join(f'<path d="M12 {28 + i * 20} l6 6 l10 -12" fill="none" stroke="#16a34a" stroke-width="3"/><rect x="34" y="{26 + i * 20}" width="30" height="5" rx="2" fill="#a5b4fc"/>' for i in range(3))
        + "</g>")
T["sftas"] = frame("WORLD BANK · SFTAS", ["Building", "Enumeration"], "Abia State — Survey123 field census", art)

# 7 Livestock disease surveillance: dashboard with map + case bars + alert
inner = "".join(f'<rect x="{475 + i * 26}" y="{300 - h}" width="18" height="{h}" rx="3" fill="{GOLD if i == 4 else "#a5b4fc"}"/>' for i, h in enumerate([40, 62, 55, 80, 120, 70]))
inner += (f'<rect x="640" y="120" width="110" height="130" rx="8" fill="{INK}" fill-opacity=".35"/>'
          + "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#f87171" fill-opacity=".75"/>' for x, y, r in [(670, 160, 9), (715, 150, 6), (700, 200, 12), (730, 225, 5), (665, 225, 7)]))
inner += f'<text x="475" y="140" font-family="{F}" font-size="13" font-weight="700" fill="{PALE}">Reported cases</text><rect x="475" y="152" width="90" height="16" rx="5" fill="{GOLD}" fill-opacity=".85"/>'
art = window(455, 70, 315, 260, inner)
T["livestock"] = frame("FASTAPI · REACT · POSTGRESQL", ["Livestock Disease", "Surveillance"], "Reporting, mapping & alerts for vets", art)

# 8 Vaccination coverage dashboard: donut + bars
c = 2 * math.pi * 52
inner = (f'<circle cx="540" cy="200" r="52" fill="none" stroke="{LAV}" stroke-opacity=".25" stroke-width="22"/>'
         f'<circle cx="540" cy="200" r="52" fill="none" stroke="{GOLD}" stroke-width="22" stroke-dasharray="{c * .78:.1f} {c}" transform="rotate(-90 540 200)"/>'
         f'<text x="540" y="205" text-anchor="middle" font-family="{F}" font-size="14" font-weight="700" fill="#fff">coverage</text>')
for i, w in enumerate([130, 100, 150, 80, 115]):
    inner += f'<rect x="625" y="{125 + i * 32}" width="{w * .8:.0f}" height="16" rx="4" fill="{"#a5b4fc" if i % 2 else "#818cf8"}"/>'
art = window(455, 70, 315, 260, inner)
T["vaccination"] = frame("FASTAPI · REACT", ["Vaccination", "Coverage"], "Monitoring dashboard by area", art)

# 9 Polling unit API: JSON response window + ballot box
inner = f'<text x="475" y="125" font-family="Consolas, monospace" font-size="14" fill="{GOLD}">GET /polling-units?state=LA</text>'
code = ['{', '  "state": "LAGOS",', '  "lga": "IKORODU",', '  "ward": "IJEDE",', '  "pu_code": "24-09-03-011"', '}']
inner += "".join(f'<text x="475" y="{158 + i * 22}" font-family="Consolas, monospace" font-size="15" fill="{PALE}">{s}</text>' for i, s in enumerate(code))
art = window(455, 80, 300, 250, inner)
art += (f'<g transform="translate(690 270)"><rect x="0" y="20" width="80" height="60" rx="6" fill="{PALE}" stroke="{INK}" stroke-width="2"/>'
        f'<rect x="22" y="14" width="36" height="8" rx="2" fill="{INK}"/><rect x="28" y="-14" width="24" height="32" fill="#fff" stroke="{INK}" stroke-width="1.5"/>'
        f'<path d="M33 0 l5 6 l9 -12" fill="none" stroke="#16a34a" stroke-width="3"/></g>')
T["puapi"] = frame("PYTHON · FASTAPI", ["Polling Unit", "Search API"], "Filter by state, LGA and ward", art)

# 10 EDMS: database + stacked building plans
art = cyl(470, 120, 110, 150) + doc(630, 90, 80, 100) + doc(655, 120, 80, 100) + doc(680, 150, 80, 100)
art += f'<path d="M590 200 h30" stroke="{GOLD}" stroke-width="4" marker-end="none"/><path d="M612 190 l12 10 l-12 10" fill="none" stroke="{GOLD}" stroke-width="4"/>'
art += f'<text x="470" y="320" font-family="{F}" font-size="12" fill="{PALE}">SQL Server · Enterprise GDB</text>'
T["edms"] = frame("FEDERAL MINISTRY OF WORKS", ["Enterprise GDB", "&amp; EDMS"], "Digital building plans, stored & searchable", art)

# 11 Scraper: web pages -> arrow -> geodatabase
art = (f'<rect x="440" y="90" width="120" height="90" rx="8" fill="#fff" fill-opacity=".14" stroke="{LAV}"/>'
       f'<rect x="455" y="110" width="120" height="90" rx="8" fill="#fff" fill-opacity=".2" stroke="{LAV}"/>'
       f'<rect x="470" y="130" width="120" height="90" rx="8" fill="{PALE}" stroke="{INK}" stroke-width="1.5"/>'
       + "".join(f'<rect x="482" y="{150 + i * 14}" width="{90 - i * 12}" height="6" rx="3" fill="#818cf8"/>' for i in range(4))
       + f'<path d="M600 190 C 630 190, 640 230, 660 240" fill="none" stroke="{GOLD}" stroke-width="4" stroke-dasharray="8 6"/>'
       + f'<path d="M650 228 l14 14 l-18 4" fill="none" stroke="{GOLD}" stroke-width="4"/>'
       + cyl(670, 200, 90, 100))
art += f'<text x="470" y="250" font-family="Consolas, monospace" font-size="13" fill="{GOLD}">for page in portal:</text>'
T["scraper"] = frame("PYTHON · WEB SCRAPING", ["Polling Unit", "Scraper"], "From web portal to file geodatabase", art)

# 12 Sync pipeline: field device <-> cloud feature service with sync arrows
art = (f'<rect x="450" y="120" width="80" height="140" rx="14" fill="{PALE}" stroke="{INK}" stroke-width="2"/>'
       f'<rect x="462" y="138" width="56" height="96" rx="4" fill="#818cf8"/>'
       + "".join(f'<rect x="470" y="{150 + i * 18}" width="40" height="8" rx="3" fill="#fff" fill-opacity=".8"/>' for i in range(4))
       + f'<path d="M680 175 a40 40 0 0 1 72 -12 a30 30 0 0 1 8 58 h-90 a28 28 0 0 1 10 -46z" fill="{PALE}" stroke="{INK}" stroke-width="2"/>'
       + f'<circle cx="610" cy="190" r="42" fill="none" stroke="{GOLD}" stroke-width="5" stroke-dasharray="110 22"/>'
       + f'<path d="M640 150 l12 4 l-4 12" fill="none" stroke="{GOLD}" stroke-width="5"/><path d="M580 230 l-12 -4 l4 -12" fill="none" stroke="{GOLD}" stroke-width="5"/>'
       + f'<text x="575" y="290" font-family="{F}" font-size="12" fill="{PALE}">append new · update changed</text>')
T["sync"] = frame("ARCPY · ARCGIS ONLINE", ["Field Survey", "Sync Pipeline"], "Automated updates to a hosted service", art)

# 13 Drought: sun, cracked ground, SPEI line chart
art = (f'<circle cx="700" cy="95" r="34" fill="{GOLD}"/>'
       + "".join(f'<path d="M{700 + 44 * math.cos(math.radians(a)):.0f} {95 + 44 * math.sin(math.radians(a)):.0f} L{700 + 58 * math.cos(math.radians(a)):.0f} {95 + 58 * math.sin(math.radians(a)):.0f}" stroke="{GOLD}" stroke-width="4" stroke-linecap="round"/>' for a in range(0, 360, 45))
       + f'<rect x="440" y="300" width="340" height="70" fill="#b45309" fill-opacity=".75"/>'
       + f'<path d="M470 300 l15 25 l-10 20 M560 300 l-8 18 l20 15 l-6 37 M650 300 l12 22 l-14 14 M730 300 l-6 30 l12 40" fill="none" stroke="{INK}" stroke-width="2.5"/>'
       + f'<path d="M450 200 h300" stroke="{LAV}" stroke-opacity=".5" stroke-dasharray="5 5"/>')
pts = [(450 + i * 25, 200 - 55 * math.sin(i * .9) * (1 - i / 16) + (i > 7) * 35) for i in range(13)]
art += f'<polyline points="{" ".join(f"{x:.0f},{y:.0f}" for x, y in pts)}" fill="none" stroke="#fff" stroke-width="3"/>'
art += f'<text x="452" y="140" font-family="{F}" font-size="12" font-weight="700" fill="{PALE}">SPEI index</text>'
T["drought"] = frame("SPEI · VHI · MACHINE LEARNING", ["Drought", "Prediction"], "Yobe State — M.Sc. thesis", art,
                     ("#1e1b4b", "#4c1d95", "#92400e"))

for k, v in T.items():
    with open(os.path.join(OUT, k + ".svg"), "w", encoding="utf-8") as fh:
        fh.write(v)
print(len(T), "thumbnails:", ", ".join(T))
