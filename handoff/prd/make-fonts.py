"""Static TrueType instances of Florin's three faces, from the woff2 files in focus/fonts, for embedding in Word files.
python3 handoff/prd/make-fonts.py  ->  handoff/prd/fonts/*.ttf
Each Word family gets its own name ("DM Sans Light", "DM Sans Medium"), because Word knows only regular, bold and
italic within a family. All three faces are under the SIL Open Font License, which allows embedding."""
import os, sys
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
SRC = os.path.join(os.path.dirname(__file__), "..", "..", "focus", "fonts")
OUT = os.path.join(os.path.dirname(__file__), "fonts")
os.makedirs(OUT, exist_ok=True)

def rename(f, family, sub, bold=False, italic=False):
    n = f["name"]
    full = family if sub == "Regular" else f"{family} {sub}"
    ps = (family + "-" + sub).replace(" ", "")
    for rec in list(n.names):
        if rec.nameID in (16, 17, 21, 22, 25): n.removeNames(nameID=rec.nameID)
    for pid, eid, lid in ((3, 1, 0x409), (1, 0, 0)):
        n.setName(family, 1, pid, eid, lid); n.setName(sub, 2, pid, eid, lid)
        n.setName(full, 4, pid, eid, lid); n.setName(ps, 6, pid, eid, lid)
    os2, head = f["OS/2"], f["head"]
    sel = 0
    if bold: sel |= 1 << 5
    if italic: sel |= 1
    if not bold and not italic: sel |= 1 << 6
    os2.fsSelection = (os2.fsSelection & ~0b1100001) | sel
    head.macStyle = (2 if italic else 0) | (1 if bold else 0)
    if "STAT" in f: del f["STAT"]
    os2.fsType = 0  # installable embedding (OFL)

def make(src, wght, family, sub, out, bold=False, italic=False, opsz=None):
    f = TTFont(os.path.join(SRC, src))
    if "fvar" in f:
        axes = {a.axisTag for a in f["fvar"].axes}
        loc = {}
        if "wght" in axes: loc["wght"] = wght
        if "opsz" in axes: loc["opsz"] = opsz or 14
        if "ital" in axes: loc["ital"] = 1 if italic else 0
        f = instancer.instantiateVariableFont(f, loc, updateFontNames=False)
    rename(f, family, sub, bold, italic)
    f.flavor = None
    f.save(os.path.join(OUT, out))
    print(out)

make("dm-sans-normal-latin.woff2", 400, "DM Sans", "Regular", "DMSans-Regular.ttf")
make("dm-sans-normal-latin.woff2", 600, "DM Sans", "Bold", "DMSans-Bold.ttf", bold=True)
make("dm-sans-italic-latin.woff2", 400, "DM Sans", "Italic", "DMSans-Italic.ttf", italic=True)
make("dm-sans-normal-latin.woff2", 300, "DM Sans Light", "Regular", "DMSansLight-Regular.ttf", opsz=32)
make("dm-sans-normal-latin.woff2", 500, "DM Sans Medium", "Regular", "DMSansMedium-Regular.ttf")
make("lora-normal-latin.woff2", 400, "Lora", "Regular", "Lora-Regular.ttf")
make("lora-italic-latin.woff2", 400, "Lora", "Italic", "Lora-Italic.ttf", italic=True)
make("space-mono-normal-400-latin.woff2", 400, "Space Mono", "Regular", "SpaceMono-Regular.ttf")
make("space-mono-normal-700-latin.woff2", 700, "Space Mono", "Bold", "SpaceMono-Bold.ttf", bold=True)
