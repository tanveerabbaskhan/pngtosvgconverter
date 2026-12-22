// English content for /bulk-png-to-svg/ — batch conversion angle: one drop,
// shared settings, per-file preflight report before download, folder-per-design ZIP.
// Only shipped features claimed. No per-file overrides, no HEIC, no SVG input,
// no PDF/EPS, no unlimited guarantee. Sizes/counts are guidance, not measured stats.
module.exports = {
  lead: "Drop a whole folder of designs in at once and get one ZIP back, a folder per design. Before you download, a preflight report flags the one file in fifty that would have wasted vinyl.",
  desc: "Bulk PNG to SVG converter: convert many images at once, preflight report per file, one ZIP with SVG and DXF folders. Free, no upload, no signup.",
  def: "Bulk conversion means tracing many raster images to cut-ready SVG in a single pass, under one shared set of settings, instead of opening, converting and saving each design by hand. The saving is not only the clicking: every file is checked at the finished size before download, so tiny pieces, hairline strokes and over-detailed traces surface while fixing them is still free.",
  how: [
    ["Drop the whole set at once", "PNG, JPG, WebP, GIF, BMP and AVIF can sit in the same drop — anything your browser can decode. An SVG in the pile is skipped with the reason shown, not silently dropped.", "Mixed formats · one drop", "pal"],
    ["One setting for the batch", "Colors from 2 to 12, smoothing, speck removal, stacked or knockout layers, background removal and registration marks apply to every design, with one finished width for the set.", "Shared settings · 2–12 colors", "vec"],
    ["Read the preflight report", "Each file gets a row before download: status, layers, paths, nodes, smallest feature at finished size, and warnings for pieces under 0.063 in (1.6 mm) or lines under 0.031 in (0.8 mm).", "Per-file report · warnings", "bars:paths|nodes|layers"],
    ["Download one ZIP of folders", "One folder per design holding the flat SVG, layered SVG, DXF and per-layer SVG/DXF. Original filenames are kept; collisions are renamed with a -2 suffix and listed in _report.txt.", "ZIP · folder per design", "file:SVG|batch"]
  ],
  why: ["Why convert the set here instead of one file at a time", [
    ["The report comes first", "Warnings appear before download, while a bad file can still be fixed or pulled from the batch."],
    ["A set that matches", "One width, one color count and one layer style across every design, so the finished set looks like a set."],
    ["Nothing leaves your machine", "Conversion runs in your browser: no upload, no signup, no watermark on the files you sell or cut."]
  ]],
  pdef: "Four steps from a folder of pictures to a ZIP of cut files. The step most people skip elsewhere — checking each file at finished size — is built in here.",
  steps: [
    ["Drop many images together", "Select the whole set, or drag the folder's contents in. Mixed PNG, JPG and WebP files are fine in one drop. No designs handy? Load the sample batch of 3.", "Keep filenames meaningful now; they become the folder names in the ZIP."],
    ["Set the shared settings once", "Choose 2 to 12 colors, smoothing, remove specks, stacked or knockout, background removal and registration marks. Then enter one finished width in inches, cm or mm for every design.", "Pick settings for the most detailed design in the set, not the simplest."],
    ["Read every row of the report", "Check status, layers, paths and nodes per file, plus the smallest feature at your finished width. Fix or remove anything flagged: tiny pieces, thin lines, over about 5,000 paths, open or duplicate paths.", "Skipped and failed files stay listed with their reason, so nothing vanishes quietly."],
    ["Download the ZIP", "Each design arrives in its own folder with flat SVG, layered SVG, DXF and per-layer files. Open _report.txt inside the ZIP to see any renamed collisions.", "Two files with the same name? The second becomes name-2, never an overwrite."]
  ],
  cdef: "The report judges each design at the width you will actually cut, because a piece that weeds fine at 10 in (254 mm) can tear at 3 in (76 mm). Thresholds below are guidance for typical vinyl and iron-on, not hard limits.",
  table: {
    cap: "Preflight warnings and what to do about them (guidance at finished size)",
    cols: ["Warning", "Flagged when", "Usual fix"],
    rows: [
      ["Tiny pieces", "A piece is under 0.063 in (1.6 mm) across", "Enlarge the design, drop a color, or simplify that detail in the source art"],
      ["Thin lines", "A stroke is under 0.031 in (0.8 mm) wide", "Thicken the line in the artwork, or cut that design larger"],
      ["Too many paths", "A file passes roughly 5,000 paths", "Lower the color count, raise smoothing, or turn on remove specks"],
      ["Open or duplicate paths", "Outlines do not close, or the same path repeats", "Clean the source art, then re-run that one file through the batch"],
      ["Skipped or failed", "An SVG input, or a file the browser cannot decode", "Send SVGs to the layered or DXF tools; re-export the failed image and retry"]
    ]
  },
  bars: {
    title: "Batch sizes sellers typically run at once",
    cap: "Typical guidance, not a measured limit: the tool sets no artificial file-count cap, but your browser's memory is the practical ceiling for very large batches.",
    rows: [["Sample batch", 3], ["One Etsy listing set", 10], ["Icon or logo set", 24], ["Seasonal design drop", 40], ["Full shop refresh", 60]],
    max: 60,
    unit: "designs"
  },
  sections: [
    {
      h: "The preflight report is the point, not a bonus",
      p: [
        "Converting fifty files is easy; knowing which three will fail on the mat is the work. That is why the report appears before the download, one row per file: status, layer count, path and node counts, the smallest feature measured in mm at your finished width, and plain warnings. A design can look perfect on screen at any zoom and still hide a dot 0.04 in (1 mm) wide that no weeding hook will lift cleanly.",
        "Read it like a packing list. Files with no warnings go straight to the ZIP. A flagged file is a decision, not a dead end: enlarge the whole set slightly, lower the color count so fiddly detail merges, or pull that one design out and rework its artwork. Skipped and failed files are listed with their reason in the same table, so a missing design is something you notice now, not when a customer order is due."
      ]
    },
    {
      h: "One ZIP, one folder per design, filenames intact",
      p: [
        "The download mirrors how sellers actually file work. Each design gets its own folder named from your original file, containing the flat SVG for a single-color cut, the layered SVG with one group per color, a DXF for Silhouette and laser software, and per-layer SVG and DXF files for cutting one material at a time. No renaming session afterwards, no design-37-final-v2 guessing.",
        "Name collisions are handled in the open. If two source files share a name — a PNG and a JPG of the same artwork, say — the second folder is renamed with a -2 suffix instead of overwriting the first, and every rename is written into _report.txt inside the ZIP. Check that file first when a folder name looks unfamiliar; it also records what was skipped and why."
      ]
    },
    {
      h: "For Etsy and Cricut sellers converting a whole design set",
      p: [
        "A listing rarely ships one design. It ships twelve variations, a seasonal bundle, or the same artwork in sizes for a mug, a shirt and a tote. Converting those one at a time invites drift: one file at 6 colors, the next at 5, widths typed from memory. A batch run locks the recipe — same colors, same layer style, same finished width — so the set a buyer downloads behaves consistently in Design Space.",
        "The report earns its keep here too. Path counts near 5,000 warn you before a buyer hits an import error and messages you about it, and the smallest-feature column tells you whether the 3 in (76 mm) mug version will weed or shred. If one design needs deeper layer work than the shared settings give it, take that single file to the <a href='/layered-svg-maker/'>layered SVG maker</a> rather than bending the whole batch around it."
      ]
    },
    {
      h: "Icon sets, logo sets and the mixed-format folder",
      p: [
        "Real folders are messy. A logo set arrives as PNGs from one designer, JPGs from a client email and WebPs saved off a website, with a stray GIF and BMP thrown in. Because decoding happens in your browser, anything the browser can open — PNG, JPG, WebP, GIF, BMP, AVIF — can join the same drop and come out in the same format, at the same width, with the same layer structure. Consistency is what makes an icon set usable, and it is exactly what one-at-a-time conversion loses.",
        "Two honest exceptions. SVG files are skipped with the reason shown, because tracing a vector would only degrade it; split those into color layers in the <a href='/layered-svg-maker/'>layered SVG maker</a> or send them toward DXF instead. And a photograph hiding in a clipart batch will trace into thousands of paths and trip every warning in the report — which is the report doing its job. Pull the photo out; flat, bold artwork is what batches are for."
      ]
    },
    {
      h: "Shared settings: the trade-off to choose on purpose",
      p: [
        "One recipe for every file is the speed and the constraint. There is no per-file override and no automatic preset guessing per picture, so choose for the hardest design in the set: the color count that keeps its detail, the smoothing that does not melt its corners. Simpler designs in the same batch simply come out clean. If one artwork genuinely needs different treatment, run it as its own small batch — two ZIPs beat one compromised set.",
        "Width deserves the same thought. One finished width applied to every design means a wide banner and a tall badge end up the same width and different heights, which is right for a shirt set and wrong for a sticker sheet where height should match. Sort designs into batches by how they will be cut, not just by folder. For Cricut mat sizes and upload sizing in detail, see <a href='/png-to-svg-for-cricut/'>PNG to SVG for Cricut</a>; for a single image that needs individual attention, the <a href='/'>main PNG to SVG converter</a> is the shorter route."
      ]
    },
    {
      h: "Troubleshooting a batch",
      p: ["Most batch problems are one file misbehaving, not the whole run:"],
      list: [
        "One bad file in fifty: the report names it and says why. Fix or remove just that design and re-run, or download the rest now and redo the straggler separately — the other forty-nine are not held hostage.",
        "A folder came out renamed with -2: two inputs shared a filename. _report.txt inside the ZIP lists the collision; rename the source files if the distinction matters for your shop.",
        "Sizes look inconsistent across the set: every design got the same finished width, so heights vary with each artwork's proportions. Batch by orientation, or accept matching widths as the set's rule.",
        "The browser slows or stalls on a huge batch: there is no artificial file-count cap, but memory is finite and each design is traced locally. Split very large sets into runs of a few dozen, especially with big source images.",
        "One design exploded into thousands of paths: it is probably a photo or a heavily textured JPG among flat clipart. Lower colors and raise smoothing for a retry, or take it out of the batch entirely.",
        "An SVG was skipped: by design. Vectors are not retraced here; layer them in the layered SVG maker, or convert toward DXF for Silhouette work."
      ]
    },
    {
      h: "Private by construction, and where the other tools fit",
      p: [
        "Everything runs in your browser tab. Designs are never uploaded, there is no account to create and no watermark stamped on output, which matters when the batch is next month's unreleased listings. The flip side of local processing is the memory note above: your machine does the work, so enormous batches should be split rather than forced.",
        "Bulk is for sets. A single image belongs in the <a href='/'>homepage converter</a>, where you can fuss over one trace. Deep color-layer decisions belong in the <a href='/layered-svg-maker/'>layered SVG maker</a>. Silhouette Studio Basic work that only needs DXF belongs in the <a href='/png-to-dxf-converter/'>PNG to DXF converter</a> — though every folder in a bulk ZIP already includes DXF, so a mixed Cricut-and-Silhouette shop can serve both from one run."
      ]
    }
  ],
  faq: [
    ["How many images can I convert at once?", "The tool sets no artificial file-count cap, so a few dozen designs in one drop is normal use. The honest limit is your browser's memory, since tracing happens locally: split very large batches, or batches of huge source images, into smaller runs."],
    ["Which formats can go in the same batch?", "PNG, JPG, WebP, GIF, BMP and AVIF — anything your browser can decode — can be mixed in one drop. SVG files are skipped with the reason shown in the report, because a vector should be layered or converted, not retraced."],
    ["What does the preflight report check?", "Every file gets a row before download: status, layers, paths, nodes and the smallest feature in mm at your finished width. It warns about pieces under 0.063 in (1.6 mm), lines under 0.031 in (0.8 mm), files over roughly 5,000 paths, and open or duplicate paths. Skipped and failed files are listed with their reason."],
    ["Can each design have its own settings?", "No — one shared recipe is what makes a batch consistent: colors, smoothing, speck removal, layer style, background removal, registration marks and finished width apply to all. A design that needs different treatment should run as its own small batch."],
    ["What is inside the ZIP?", "One folder per design, named from your original filename, holding the flat SVG, layered SVG, DXF and per-layer SVG/DXF files. If two inputs share a name, the second folder gets a -2 suffix, and _report.txt inside the ZIP lists every rename, skip and failure."],
    ["Why did one file fail while the rest converted?", "Usually it is a format the browser cannot decode, an SVG that was skipped on purpose, or artwork so detailed it tripped the path warnings. The report gives the reason per file, and the rest of the batch still downloads."],
    ["Are my designs uploaded anywhere?", "No. Conversion runs entirely in your browser, with no signup and no watermark. That also means your computer does the tracing, which is why splitting enormous batches keeps things smooth."]
  ]
};
