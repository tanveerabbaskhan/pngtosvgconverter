// English content for /image-to-stencil-generator/ — one-sheet stencil with
// island detection + auto bridges, tattoo/spray/craft modes, tiled print PDF.
// Only shipped features claimed. Single layer only; no AI, no HEIC.
module.exports = {
  lead: "Turn a photo or logo into a stencil that survives being cut: islands are found, counted and bridged to the sheet, then exported as SVG, DXF, PNG or a tiled print PDF at exact size.",
  desc: "Image to stencil generator: auto bridges for islands, tattoo/spray/craft modes, exact size, SVG, DXF and tiled print PDF. Free, no upload.",
  def: "A stencil is one sheet with holes in it. Every part of the design that is fully surrounded by cut area — the centre of an O, an eye, a dot — becomes an island that falls out the moment you cut, unless a bridge of sheet material connects it back. This generator finds those islands, bridges them, and proves it with before-and-after counts before you download.",
  how: [
    ["Drop the picture", "A logo, lettering or a photo with strong light and a plain background. Paste works too; nothing is uploaded.", "Photo · logo · lettering", "compare:Original|SVG"],
    ["Pick tattoo, spray or craft", "Each mode sets threshold, contrast, speck removal and bridge width for that job — fine lines for tattoo transfer, sturdy bridges for spray.", "3 modes · real defaults", "pal"],
    ["Bridges hold the islands", "Enclosed pieces are detected and connected to the sheet across the shortest gap. Island count before and after shows nothing is left floating.", "Auto bridges · counted", "bars:islands|bridges|paths"],
    ["Exact size, four downloads", "Set the finished width in inches, cm or mm. SVG for cutters, DXF for laser and Silhouette, PNG, or a tiled A4/Letter PDF that prints at 100%.", "SVG · DXF · PNG · PDF", "file:PDF|stencil"]
  ],
  why: ["Why bridge here instead of tracing and hoping", [
    ["Islands counted, not guessed", "You see how many loose pieces existed and how many remain — zero, if bridges are on."],
    ["Bridge width in millimetres", "Bridges are sized for the sheet you will cut, with a warning when they are too thin to hold."],
    ["Print bigger than one page", "Oversized stencils tile across A4 or Letter with overlap, registration marks and a scale check bar."]
  ]],
  pdef: "Four steps from picture to a sheet you can cut, spray through and lift in one piece. The island check most tools skip is the centre of this one.",
  steps: [
    ["Add your image", "Drop a photo, logo or lettering, paste one, or try the sample. Bold shapes and plain backgrounds stencil best.", "A portrait lit from one side beats a flat, busy photo every time."],
    ["Choose the mode", "Tattoo for fine transfer lines, spray for paint and walls, craft for cardstock and vinyl sheets. Then tune threshold and contrast until the shapes read clearly.", "Invert swaps cut and sheet when the light parts should be the holes."],
    ["Check the bridges", "Leave auto bridges on and set their width in mm: about 1.5 mm for tattoo transfer, 2–3 mm for spray and craft sheets (guidance).", "Read the island count: after should be zero."],
    ["Set size and download", "Enter the finished width, pick A4 or Letter for print, and download SVG, DXF, PNG or the tiled PDF. Print the PDF at 100% / actual size.", "Measure the 50 mm check bar on page one before cutting."]
  ],
  cdef: "The check judges the stencil at the width you will cut or print, because a bridge that holds at 12 in (305 mm) can snap at 4 in (102 mm). Numbers below are guidance for common sheet materials, not hard limits.",
  table: {
    cap: "Stencil preflight checks and fixes (guidance at finished size)",
    cols: ["Check", "Flagged when", "Usual fix"],
    rows: [
      ["Islands remaining", "Enclosed pieces still float after bridging", "Turn auto bridges on, or widen bridges so channels connect"],
      ["Thin bridges", "Bridge width under about 2 mm for spray/craft", "Raise bridge width to 2–3 mm, or cut the stencil larger"],
      ["Tiny cut pieces", "A cut piece is under 0.063 in (1.6 mm) across", "Raise speck removal, simplify the image, or enlarge"],
      ["Too many paths", "The trace passes roughly 5,000 paths", "More smoothing and speck removal, or a bolder source image"],
      ["Print scale wrong", "The 50 mm check bar does not measure 50 mm", "Reprint at 100% / actual size with fit-to-page off"]
    ]
  },
  bars: {
    title: "Bridge widths by job (guidance)",
    cap: "Starting points, not rules: test-cut on scrap of the real sheet material before committing to the final stencil.",
    rows: [["Tattoo transfer", 1.5], ["Cardstock craft", 2], ["Vinyl sheet", 2.5], ["Spray paint", 3], ["Thick mylar, repeated use", 3.5]],
    max: 3.5,
    unit: "mm"
  },
  sections: [
    {
      h: "Islands and bridges: the whole problem in one picture",
      p: [
        "Trace a letter O as a stencil and the centre disc is surrounded by cut area on every side. Cut it, and the disc drops out — your O becomes a ring with nothing holding its middle, and paint floods where the counter should stay clean. That disc is an island, and every stencil design has them hiding in eyes, dots, counters and enclosed counters of logos.",
        "A bridge solves it by leaving a narrow strip of sheet across the cut area, connecting the island back to the rest of the sheet. This generator detects every enclosed piece, carves each bridge across the shortest gap, and reports the count before and after: islands found, bridges added, islands remaining. When the after count reads zero, the sheet will lift in one piece. Turn bridges off only if you genuinely want the loose pieces gone."
      ]
    },
    {
      h: "Tattoo, spray and craft are different stencils",
      p: [
        "The same picture needs different settings depending on what touches the sheet. Tattoo transfer wants fine detail and narrow bridges around 1.5 mm (guidance), because the stencil is a guide that gets wiped away. Spray paint wants the opposite: bold shapes, aggressive speck removal and bridges of 2–3 mm that survive being lifted, washed and reused. Craft cutting in cardstock or vinyl sits between, with clean edges mattering more than micro-detail.",
        "The three modes set threshold, contrast, speck removal, smoothing and bridge width to those starting points in one click; every slider stays adjustable afterwards. What the modes cannot do is rescue a photograph with no contrast: a face in flat light has no clear cut/sheet boundary at any threshold. Side light, a plain background and bold shapes are the real settings — the sliders only polish what the picture already decided."
      ]
    },
    {
      h: "Printing a stencil bigger than your printer",
      p: [
        "Wall stencils, furniture panels and large signs rarely fit one sheet of A4 or Letter. The print PDF tiles the stencil at exact size across as many pages as it needs, with a 10 mm overlap between tiles, registration crosses at the corners, and a label on every page (tile 2,1 of 3×2, say) so assembly is a matching exercise, not a puzzle. Tape the overlap, align the crosses, then cut or trace through.",
        "Exact size only survives if the printer cooperates. Print at 100% or \"actual size\" with fit-to-page and shrink options off, then measure the 50 mm check bar printed on the first tile. If it measures 48 mm, the printer scaled the job and every tile is wrong together — fix the print setting, not the stencil. The finished width you set here, in inches, cm or mm, is the width on paper."
      ]
    },
    {
      h: "SVG and DXF for machines, PNG for everything else",
      p: [
        "Cutting machines want the SVG: closed paths at the exact millimetre width, ready for Cricut Design Space, Silhouette (Designer Edition) and laser software such as LightBurn. Silhouette Studio Basic, which cannot open SVG, takes the DXF instead — same outlines, same size, units declared in the file. Both carry the bridges already carved, so the machine cuts a sheet that holds together, not a pile of islands.",
        "The PNG is the honest workhorse for the rest: screen-print transparencies, mockups, sharing the design, or printing on a single sheet when the stencil is small. What none of the downloads contain is a watermark or a signup wall, and the picture itself is processed in your browser — a client's unreleased logo never leaves your machine. Multi-colour work is a different tool: split colour layers in the <a href='/layered-svg-maker/'>layered SVG maker</a>, because a stencil is deliberately one sheet, one tone."
      ]
    },
    {
      h: "From photo to stencil without the muddy middle",
      p: [
        "Photographs stencil well when they are treated as light and shadow rather than detail. Raise contrast until the subject separates from the background, move the threshold until the face or object reads as bold shapes, and let speck removal delete the crumbs that would become confetti in the sheet. Invert is there for the opposite reading: cut the light areas instead of the dark ones, which suits backlit subjects and white-on-dark logos.",
        "Expect a graphic, poster-like result, not a photograph with holes. Mid-tones must choose a side, and fine texture — hair strands, fabric weave, distant foliage — becomes noise the preflight will flag as tiny pieces. If the design needs several tones sprayed in sequence, that is layered work; if it needs the words only, type them in the <a href='/text-to-svg-converter/'>text to SVG converter</a> and stencil the lettering from a clean render instead."
      ]
    },
    {
      h: "Troubleshooting stencils that fall apart",
      p: ["When a stencil fails, it is almost always one of these:"],
      list: [
        "Centre pieces fell out: bridges were off, or too narrow to survive the material. Turn auto bridges on and check the after count is zero before downloading.",
        "Bridges snapped while lifting: bridge width too thin for that sheet. Spray and craft sheets want roughly 2–3 mm; the preflight warns below that.",
        "Edges look hairy or blobby: threshold is catching texture. Raise contrast and speck removal, add smoothing, or start from a bolder image.",
        "Printed stencil is the wrong size: the printer fit it to page. Reprint at 100% and verify with the 50 mm check bar.",
        "Tiles do not line up: overlap was trimmed off. Keep the 10 mm overlap, align registration crosses, tape, then cut.",
        "Design Space refuses or crawls: path count is very high. More smoothing and speck removal, or simplify the source artwork."
      ]
    },
    {
      h: "Private by construction, and where the other tools fit",
      p: [
        "The image is thresholded, bridged and exported entirely in your browser tab. Nothing is uploaded, there is no account, and the downloads carry no watermark — useful when the stencil is a client's logo or next season's product line.",
        "One sheet with bridges belongs here. Colour layers for vinyl belong in the <a href='/layered-svg-maker/'>layered SVG maker</a>; exact-size DXF layers with cut/engrave/score roles belong in the <a href='/png-to-dxf-converter/'>PNG to DXF converter</a>; typed lettering belongs in the <a href='/text-to-svg-converter/'>text converter</a>. A whole folder of designs at once is the <a href='/bulk-png-to-svg/'>bulk converter</a>'s job."
      ]
    }
  ],
  faq: [
    ["What is an island in a stencil?", "A piece of sheet completely surrounded by cut area, like the centre of an O. Without a bridge connecting it to the rest of the sheet, it falls out when you cut."],
    ["How wide should bridges be?", "Guidance: about 1.5 mm for tattoo transfer, 2–3 mm for spray and craft sheets, wider for thick reusable mylar. Test-cut on scrap of the real material."],
    ["Can I print a stencil larger than A4 or Letter?", "Yes. The PDF tiles it at exact size across pages with 10 mm overlap, registration marks and page labels. Print at 100% and check the 50 mm bar on the first tile."],
    ["Which download for Cricut, Silhouette or laser?", "SVG for Cricut Design Space and most laser software; DXF for Silhouette Studio Basic and CNC/laser programs that prefer it. Both are exact-size with bridges carved."],
    ["Does it make multi-layer spray stencils?", "No — this is a single-layer, one-tone stencil done properly. For colour layers, use the layered SVG maker and cut one sheet per colour."],
    ["Why does my photo look muddy as a stencil?", "Flat light gives no clear cut/sheet boundary. Use strong side light and a plain background, raise contrast, and expect bold graphic shapes rather than photographic detail."],
    ["Is my image uploaded anywhere?", "No. Thresholding, bridging and all four exports run in your browser, with no signup and no watermark."]
  ]
};
