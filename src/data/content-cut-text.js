// English content for /text-to-svg-converter/ — typed words to cut-ready paths.
// Only shipped features: system font styles + local custom font, arch curve,
// weld with counters kept, outline, exact width, SVG/DXF/PNG, preflight.
module.exports = {
  lead: "Type a name, weld the letters so they cut as one piece, and download SVG paths — no <text> element, no missing-font surprise in Design Space. Your own font file works too, read on your device.",
  desc: "Text to SVG converter: type words, weld letters, arch curve, custom font upload, exact size. SVG paths, DXF and PNG free, no signup.",
  def: "A text SVG is only cut-ready when every letter is an outline. Files that still contain a <text> element depend on the font being installed wherever they open, so cutting software substitutes, shifts or refuses them. Here the words you type are turned into filled paths at the exact finished width you set, with the holes inside O, A and B kept open as counters.",
  how: [
    ["Type the words", "One line for a name, several lines for a sign or cake topper. Alignment, letter spacing and line height shape the block before anything is cut.", "Multiline · alignment", "vec"],
    ["Pick a style or bring your font", "Bold sans, serif, script, monospace and rounded styles use fonts already on your device. Or load your own TTF, OTF, WOFF or WOFF2 — it is parsed locally and never uploaded.", "Custom font · local only", "pal"],
    ["Weld, arch or outline", "Weld joins overlapping script letters into one cut shape while counters stay open. The arch curve bends a line for badges; outline makes hollow letters.", "Weld · arch · outline", "bars:paths|counters|nodes"],
    ["Set the finished width and download", "Enter the width in inches, cm or mm; it is written into the file. Download SVG paths, DXF for Silhouette and laser, or a PNG preview.", "Exact width · SVG/DXF/PNG", "file:SVG|text"]
  ],
  why: ["Why outline text here instead of in Design Space", [
    ["The font travels with the file", "Letters are paths, so the design opens identically on any machine, even without the font installed."],
    ["Welded before you cut", "Script words arrive as one piece instead of loose letters you must weld and hope the counters survive."],
    ["Checked at finished size", "Tiny counters and hairline strokes are flagged at your real width, before vinyl is wasted."]
  ]],
  pdef: "Four steps from typed words to a cut file. The step most tools skip — checking counters and thin strokes at the size you will actually cut — is built in.",
  steps: [
    ["Type your text", "A name, a quote, a house number. Press Enter for stacked lines, then set alignment, letter spacing and line height.", "Check spelling now: outlined text cannot be retyped in cutting software."],
    ["Choose the font style", "Pick a built-in style, or load your own font file. Script styles suit welded names; bold sans cuts cleanest small.", "Selling the result? Check your font's licence for commercial use."],
    ["Weld, curve or outline", "Turn on Weld for connected script, slide the arch for a badge curve, or switch to outline for hollow letters.", "Joined scripts: keep curve at 0 so letters stay connected."],
    ["Set width and download", "Enter the finished width in in, cm or mm and read the preflight: paths, nodes, counters and smallest feature. Then download SVG, DXF or PNG.", "Silhouette Studio Basic? Take the DXF."]
  ],
  cdef: "The check judges lettering at the width you will cut, because a counter that weeds fine at 8 in (203 mm) can close up at 2 in (51 mm). Thresholds are guidance for typical vinyl and iron-on.",
  table: {
    cap: "Text preflight warnings and fixes (guidance at finished size)",
    cols: ["Warning", "Flagged when", "Usual fix"],
    rows: [
      ["Tiny pieces", "A piece is under 0.063 in (1.6 mm) across", "Cut larger, pick a bolder style, or drop the dot detail"],
      ["Thin lines", "A stroke is under 0.031 in (0.8 mm) wide", "Use a heavier font weight or enlarge the design"],
      ["Counters closing", "Holes in O/A/B/R shrink toward solid at small size", "Increase width or choose a font with open counters"],
      ["Too many paths", "The file passes roughly 5,000 paths", "Shorten the text or simplify the font style"],
      ["Curve breaks joining", "Arch curve on Arabic/Urdu or other joined script", "Set curve to 0 and check the preview before cutting"]
    ]
  },
  bars: {
    title: "Finished widths lettering is usually cut at",
    cap: "Typical guidance, not a limit: enter any width in inches, cm or mm and it is written into the SVG and DXF.",
    rows: [["Mug name", 3], ["Cake topper", 6], ["Shirt chest word", 10], ["Door sign", 14], ["Shop window line", 24]],
    max: 24,
    unit: "in"
  },
  sections: [
    {
      h: "Paths, not text: why the file opens everywhere",
      p: [
        "An SVG that still holds a <text> element is a promise, not a shape. It renders correctly only where that exact font is installed; everywhere else the software substitutes a different font, moves the spacing, or — in Cricut Design Space and LightBurn — treats it as unusable for cutting. That is why a design can look perfect on your laptop and arrive wrong on the machine that cuts it.",
        "This converter removes the promise. The letters you type are outlined into filled paths before download, so the file contains zero <text> elements and needs no font anywhere. Upload it to Design Space as a cut image, open the DXF in Silhouette Studio Basic, or send it to a laser: the word you saw is the word that cuts, at the width you typed in."
      ]
    },
    {
      h: "Welded script names with the counters still open",
      p: [
        "Script lettering for names — wedding signs, nursery walls, cake toppers — only works as one connected piece. Left unwelded, every letter is a separate fragment to place by hand, and the joins show cut lines where letters overlap. Welding here happens before the outline is traced: overlapping letters are unioned into a single shape, so there is no internal cut line to weed around.",
        "The part cheap welds destroy is the counter: the enclosed hole inside O, A, B, D, P and R. Those holes are preserved as real openings in the path, and the preflight counts them, so you can see at a glance that \"Emma\" still has its counters before you commit to vinyl. If a counter is closing up at your finished width, the smallest-feature measurement says so while enlarging is still free."
      ]
    },
    {
      h: "Your own font file, without uploading it",
      p: [
        "Designers and Etsy sellers usually own the exact font a listing needs, and a fixed library of lookalikes is no substitute. Load a TTF, OTF, WOFF or WOFF2 file and it is parsed in your browser tab: the font never leaves your device, which matters for licensed fonts you are not allowed to redistribute. The built-in styles, meanwhile, use fonts already on your system, so nothing is fetched from a font CDN either.",
        "Two honest notes. First, the licence is yours to check: outlining a font does not grant commercial rights, so confirm your font allows selling finished products. Second, what you see is what the preview shows — if a decorative font renders oddly at small sizes, the preflight's thin-line warning will usually agree with your eyes. For artwork that is already an image rather than typed words, the <a href='/png-to-svg-for-cricut/'>PNG to SVG for Cricut</a> tool is the right door."
      ]
    },
    {
      h: "Arch curves for badges, and where curves stop working",
      p: [
        "The arch slider bends a line of text upward or downward for round signs, badge logos, shirt-pocket prints and curved cake toppers — the job Design Space's curve tool only does for Print Then Cut. Letter spacing and line height still apply, so a two-line badge (name arched over a straight date) takes a minute: arch the first download, then export the second line flat, or keep both lines in one block with a gentle curve.",
        "Curving works letter by letter, which is exactly why it can break joined scripts. Arabic and Urdu lettering depends on letters connecting to their neighbours; bending each letter separately can snap those joins. Straight Arabic and Urdu text is shaped by your browser and outlined faithfully — but keep the curve at 0 for joined scripts and trust the preview over the slider. The tool warns you when it detects a joined script with the curve turned up."
      ]
    },
    {
      h: "Exact width in the file, not \"resize it later\"",
      p: [
        "Most text generators hand you a file at an arbitrary size and leave the measuring to you, which is how a 6 in cake topper becomes a 6 cm one. Here the finished width is a setting, not an afterthought: type it in inches, centimetres or millimetres and that physical size is written into both the SVG and the DXF, with the height shown before you download.",
        "That also makes the preflight honest. Tiny pieces under 0.063 in (1.6 mm) and strokes under 0.031 in (0.8 mm) are measured at your width, not at screen zoom. A delicate script that is perfectly weedable across a shop window will be flagged, correctly, when you shrink it to a mug. Need the same wording in several colour layers instead? Build the word here, then split colours in the <a href='/layered-svg-maker/'>layered SVG maker</a>."
      ]
    },
    {
      h: "Troubleshooting lettering that will not cut cleanly",
      p: ["Most text problems are size problems wearing a font costume:"],
      list: [
        "Counters filled in after cutting: the word was cut too small for that font. Enlarge it, or switch to a style with open counters — the counter count in the preflight tells you how many holes to expect.",
        "Script letters still separate: Weld was off, or letter spacing is too wide for the letters to touch. Turn Weld on and reduce spacing until the preview shows one connected word.",
        "Hairline strokes tear while weeding: the thin-line warning named them. A bolder style or a larger width fixes it; outline mode makes strokes thinner, not stronger.",
        "Custom font looks like a fallback: the file may be a variable or colour font your browser cannot outline. Try a static TTF/OTF export of the same font.",
        "Arabic or Urdu joins broken: the arch curve is on. Set it to 0; straight joined text outlines as shaped.",
        "Design Space calls it a print image: you uploaded the PNG. Upload the SVG for cutting; keep the PNG for listings and previews."
      ]
    },
    {
      h: "Private by construction, and where the other tools fit",
      p: [
        "Everything runs in your browser tab: the words, the font file and the outlines never leave your device, there is no account and no watermark. Names and addresses for return-address stamps and personalised gifts stay exactly as private as they should.",
        "Typed words belong here. A logo that exists as a picture belongs in the <a href='/'>main PNG to SVG converter</a> or, in bulk, the <a href='/bulk-png-to-svg/'>bulk converter</a>. A stencil that must hold together as one sheet — bridges and all — belongs in the <a href='/image-to-stencil-generator/'>stencil generator</a>, because welded lettering and bridged stencils solve opposite problems."
      ]
    }
  ],
  faq: [
    ["Is the downloaded SVG editable text?", "No. Every letter is an outline path, so the file opens identically without the font installed. To change a word, edit it here and download again."],
    ["Can I use my own font?", "Yes. Load a TTF, OTF, WOFF or WOFF2 file; it is parsed on your device and never uploaded. Check the font licence yourself if you sell finished products."],
    ["What does Weld do to script letters?", "Overlapping letters are unioned into one cut shape before outlining, so there are no internal cut lines, while counters — the holes in O, A, B — stay open and are counted in the preflight."],
    ["Does Arabic or Urdu text work?", "Straight joined text is shaped by your browser and outlined as shown in the preview. The arch curve bends letter by letter and can break joins, so keep curve at 0 for joined scripts."],
    ["Which file do I upload to Cricut or Silhouette?", "Cricut Design Space: the SVG, uploaded as a cut image. Silhouette Studio Basic cannot open SVG without Designer Edition, so take the DXF there. PNG is for previews and listings."],
    ["Can I curve text into a circle?", "The arch curve bends a line up or down for badges and round signs. A full circle of text is not offered; export two arched lines and stack them in your cutting software."],
    ["Is my text or font uploaded anywhere?", "No. Typing, font parsing and outlining all run in your browser, with no signup and no watermark on the downloads."]
  ]
};
