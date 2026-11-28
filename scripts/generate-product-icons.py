"""Build the DevLite WOFF and VS Code descriptor. Requires FontTools 4.63.0."""
import argparse
from io import BytesIO
import json
from math import hypot
from pathlib import Path

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

root = Path(__file__).resolve().parents[1] / "product-icons"
source = json.loads((root / "glyphs.json").read_text(encoding="utf-8"))

def outline(paths):
    pen = TTGlyphPen(None)
    # Stroke segments as consistently wound, overlapping polygons.
    for path in paths:
        for (x, y), (ex, ey) in zip(path, path[1:]):
            length = hypot(ex - x, ey - y)
            ux, uy = (ex - x) / length * .65, (ey - y) / length * .65
            corners = [(x-ux-uy, y-uy+ux), (ex+ux-uy, ey+uy+ux),
                       (ex+ux+uy, ey+uy-ux), (x-ux+uy, y-uy-ux)]
            points = [(round(px*64), round((13-py)*64)) for px, py in corners]
            pen.moveTo(points[0])
            for point in points[1:]:
                pen.lineTo(point)
            pen.closePath()
    return pen.glyph()

names = {name: f"uni{code:04X}" for code, name in enumerate(source, 0xE000)}
glyphs = {".notdef": outline([]), **{names[name]: outline(paths) for name, paths in source.items()}}
builder = FontBuilder(1024, isTTF=True)
builder.setupGlyphOrder(list(glyphs))
builder.setupCharacterMap({int(value[3:], 16): value for value in names.values()})
builder.setupGlyf(glyphs)
builder.setupHorizontalMetrics({name: (1024, getattr(glyph, "xMin", 0)) for name, glyph in glyphs.items()})
builder.setupHorizontalHeader(ascent=832, descent=-192)
builder.setupNameTable({"familyName": "DevLite Product Icons", "styleName": "Regular",
                        "uniqueFontIdentifier": "DevLiteProductIcons-0.3.0",
                        "fullName": "DevLite Product Icons", "psName": "DevLiteProductIcons"})
builder.setupOS2(sTypoAscender=832, sTypoDescender=-192, usWinAscent=832, usWinDescent=192)
builder.setupPost(keepGlyphNames=False)
builder.font["head"].created = builder.font["head"].modified = 3800000000
builder.font.recalcTimestamp = False
builder.font.flavor = "woff"
font = BytesIO()
builder.save(font)
descriptor = {
    "fonts": [{"id": "devlite", "src": [{"path": "./devlite-product-icons.woff", "format": "woff"}], "weight": "normal", "style": "normal"}],
    "iconDefinitions": {key: {"fontCharacter": "\\" + name[3:], "fontId": "devlite"}
                        for key, name in names.items()},
}
parser = argparse.ArgumentParser()
parser.add_argument("--check", action="store_true")
args = parser.parse_args()
for path, content in {
    "devlite-product-icons.woff": font.getvalue(),
    "devlite-product-icon-theme.json": (json.dumps(descriptor, indent=2) + "\n").encode()
}.items():
    target = root / path
    if args.check:
        if target.read_bytes() != content:
            raise SystemExit(f"Regenerate {target}")
    else:
        target.write_bytes(content)
