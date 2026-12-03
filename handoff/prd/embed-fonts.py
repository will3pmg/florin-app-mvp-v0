"""Embed Florin's fonts in a .docx, so Word shows DM Sans, Lora and Space Mono on a machine that doesn't have them.
python3 handoff/prd/embed-fonts.py file.docx
Each font file is obfuscated as the Office Open XML spec asks (ECMA-376 Part 1, 17.8.1: the first 32 bytes XORed with
the font key's GUID, its bytes read backwards), stored as word/fonts/*.odttf, linked from fontTable.xml, and
settings.xml turns on embedded TrueType fonts. The faces are under the SIL Open Font License, which allows this."""
import os, re, sys, uuid, zipfile, shutil, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = os.path.join(HERE, "fonts")
# Word family -> {slot: file}
FAMILIES = {
    "DM Sans": {"Regular": "DMSans-Regular.ttf", "Bold": "DMSans-Bold.ttf", "Italic": "DMSans-Italic.ttf"},
    "DM Sans Light": {"Regular": "DMSansLight-Regular.ttf"},
    "DM Sans Medium": {"Regular": "DMSansMedium-Regular.ttf"},
    "Lora": {"Regular": "Lora-Regular.ttf", "Italic": "Lora-Italic.ttf"},
    "Space Mono": {"Regular": "SpaceMono-Regular.ttf", "Bold": "SpaceMono-Bold.ttf"},
}
R_NS = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"

def obfuscate(data, guid):
    key = bytes.fromhex(guid.replace("-", ""))[::-1]
    b = bytearray(data)
    for i in range(32): b[i] ^= key[i % 16]
    return bytes(b)

def main(path):
    tmp = tempfile.mkdtemp()
    with zipfile.ZipFile(path) as z: z.extractall(tmp)
    w = os.path.join(tmp, "word")
    os.makedirs(os.path.join(w, "fonts"), exist_ok=True)
    rels, fonts_xml, n = [], [], 0
    for fam, slots in FAMILIES.items():
        embeds = []
        for slot, fn in slots.items():
            n += 1
            guid = str(uuid.uuid4()).upper()
            with open(os.path.join(FONTS, fn), "rb") as f: data = f.read()
            with open(os.path.join(w, "fonts", f"font{n}.odttf"), "wb") as f: f.write(obfuscate(data, guid))
            rid = f"rIdFont{n}"
            rels.append(f'<Relationship Id="{rid}" Type="{R_NS}/font" Target="fonts/font{n}.odttf"/>')
            embeds.append((slot, rid, guid))
        order = {"Regular": 0, "Bold": 1, "Italic": 2, "BoldItalic": 3}
        tags = "".join(f'<w:embed{s} r:id="{rid}" w:fontKey="{{{g}}}"/>' for s, rid, g in sorted(embeds, key=lambda e: order[e[0]]))
        fonts_xml.append((fam, tags))
    # fontTable.xml: replace or add each family's entry
    ft = os.path.join(w, "fontTable.xml")
    s = open(ft, encoding="utf-8").read()
    s = re.sub(r"<w:fonts([^>]*?)/>", r"<w:fonts\1></w:fonts>", s)  # docx-js writes it empty and self-closing
    if 'xmlns:r=' not in s.split(">", 2)[1] + s.split(">", 2)[0]:
        s = re.sub(r"<w:fonts\b", f'<w:fonts xmlns:r="{R_NS}"', s, count=1)
    for fam, tags in fonts_xml:
        entry = f'<w:font w:name="{fam}"><w:charset w:val="00"/><w:family w:val="auto"/><w:pitch w:val="variable"/>{tags}</w:font>'
        pat = re.compile(r'<w:font w:name="' + re.escape(fam) + r'"(?:/>|>.*?</w:font>)', re.S)
        s = pat.sub(entry, s, count=1) if pat.search(s) else s.replace("</w:fonts>", entry + "</w:fonts>")
    open(ft, "w", encoding="utf-8").write(s)
    # its relationships
    rp = os.path.join(w, "_rels", "fontTable.xml.rels")
    if os.path.exists(rp):
        r = open(rp, encoding="utf-8").read()
        r = re.sub(r"<Relationships([^>]*?)/>", r"<Relationships\1></Relationships>", r)  # docx-js writes it empty and self-closing
        r = r.replace("</Relationships>", "".join(rels) + "</Relationships>")
    else:
        r = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + "".join(rels) + "</Relationships>"
    open(rp, "w", encoding="utf-8").write(r)
    # the content type for .odttf
    ct = os.path.join(tmp, "[Content_Types].xml")
    c = open(ct, encoding="utf-8").read()
    if 'Extension="odttf"' not in c:
        c = c.replace("<Default ", '<Default Extension="odttf" ContentType="application/vnd.openxmlformats-officedocument.obfuscatedFont"/><Default ', 1)
    open(ct, "w", encoding="utf-8").write(c)
    # settings.xml: embed TrueType fonts (early in w:settings, after zoom when there is one)
    st = os.path.join(w, "settings.xml")
    t = open(st, encoding="utf-8").read()
    if "embedTrueTypeFonts" not in t:
        # the schema's order: these come before embedTrueTypeFonts, so it goes after the last of them that's there
        before = ["writeProtection", "view", "zoom", "removePersonalInformation", "removeDateAndTime", "doNotDisplayPageBoundaries",
                  "displayBackgroundShape", "printPostScriptOverText", "printFractionalCharacterWidth", "printFormsData"]
        end = None
        for tag in before:
            for m in re.finditer(r"<w:" + tag + r"\b[^>]*?(?:/>|>.*?</w:" + tag + r">)", t, re.S): end = m.end()
        t = t[:end] + "<w:embedTrueTypeFonts/>" + t[end:] if end else re.sub(r"(<w:settings[^>]*>)", r"\1<w:embedTrueTypeFonts/>", t, count=1)
    open(st, "w", encoding="utf-8").write(t)
    # bookmarks: docx-js gives every bookmark w:id="1", which Word's schema rejects; number each start and its end
    dp = os.path.join(w, "document.xml")
    d = open(dp, encoding="utf-8").read()
    k = {"n": 0}
    def renum(m):
        if m.group(1) == "Start": k["n"] += 1
        return f'<w:bookmark{m.group(1)}{m.group(2)}w:id="{k["n"]}"'
    d = re.sub(r'<w:bookmark(Start|End)(\b[^>]*?)w:id="\d+"', renum, d)
    open(dp, "w", encoding="utf-8").write(d)
    # rezip: [Content_Types].xml first, no folder entries
    out = path + ".tmp"
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        z.write(ct, "[Content_Types].xml")
        for root, _, files in os.walk(tmp):
            for f in files:
                full = os.path.join(root, f); arc = os.path.relpath(full, tmp).replace(os.sep, "/")
                if arc != "[Content_Types].xml": z.write(full, arc)
    shutil.move(out, path); shutil.rmtree(tmp)
    print(f"embedded {n} font files in {len(FAMILIES)} families")

if __name__ == "__main__": main(sys.argv[1])
