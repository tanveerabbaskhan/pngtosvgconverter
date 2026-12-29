// Additional English guides, written per page from the search intent rather
// than from a shared template. Same shape as ./en.js.
module.exports = {
  logoSettings: {
    title: 'Logo to SVG: Settings That Keep Edges and Letters Sharp',
    desc: 'Trace a logo to SVG cleanly: match the real colour count, keep corners sharp, check letter holes, and know when redrawing beats tracing.',
    h1: 'Logo to SVG: Settings That Keep Edges and Letters Sharp',
    lead: 'A logo is the best case for tracing: flat colour, bold shapes, no gradients. And still the easiest trace to spoil. One slider too far and corners melt, thin strokes fatten, and a two-colour mark quietly grows a dozen grey fringe layers. This guide is about the handful of decisions that decide the result.',
    crumb: 'Logo tracing settings',
    cta: { label: 'Open the logo to SVG converter', path: '/logo-to-svg-converter/' },
    sections: [
      { h: 'Start with the best source you can find', p: [
        'Ask where the PNG came from before you trace it. A logo pulled from a website header might be 300 px wide; the same logo in an old press kit, a PDF, or an email signature attachment could be 2000 px. Tracing follows edges, so every extra pixel is evidence about where a curve really runs. Below roughly 500 px on the long side, expect the tracer to guess at corners and letterforms, and expect to see those guesses when the SVG is used large.',
        'Check the file at 400% zoom before converting. If edges already look soft, stair-stepped or ringed with compression artefacts, the trace will faithfully reproduce that softness as wobbly paths. A slightly blurry source can still work for a small website placement; it won’t become a crisp sign or vehicle graphic no matter how you set the sliders.',
      ] },
      { h: 'Set the colour count to the real palette', img: { src: '/images/guides/logo-colours-corners.webp', alt: 'Two-colour logo palette compared with sixteen colours, and a sharp corner compared with an over-smoothed rounded corner', cap: 'Match the real colour count, and treat smoothness as a trade against sharp corners.' }, p: [
        'Count the flat colours in the mark itself, not the shades along its edges. Anti-aliasing blends each colour into the background, so a navy-and-gold logo on white contains dozens of in-between pixels, but only two colours you actually want. Ask for two to four and the tracer assigns those edge pixels to the nearest real colour. Ask for twenty-four and it dutifully builds thin halo shapes out of them, which show up as dirty outlines when the logo sits on a different background.',
      ], table: { cap: 'Colour count starting points for common logo types', cols: ['Logo type', 'Colours to request', 'Watch out for'], rows: [
        ['Single-colour wordmark or icon', '2', 'Grey fringe layers if you ask for more'],
        ['Two or three flat brand colours', '3–5', 'One extra slot absorbs edge blending'],
        ['Flat mark with a shaded fold or ribbon', '6–10', 'Shading bands merging into the main colour'],
        ['Mascot or illustrated logo', '12–20', 'Small facial details disappearing first'],
        ['Gradient or metallic-effect logo', 'Trace will band', 'Consider redrawing with a real SVG gradient'],
      ] } },
      { h: 'Worked example: one test logo, measured', downloads: [['Test logo PNG, 1600 by 500 (20,479 bytes)','/examples/test-logo.png'],['Traced at 4 colours (3,507 bytes)','/examples/test-logo-traced-4-colours.svg'],['Traced at 24 colours (13,118 bytes)','/examples/test-logo-traced-24-colours.svg']], p: [
        'I drew a two-colour test logo, a ring, a triangle and the word NORTHWIND, as a 1600 by 500 pixel PNG (20,479 bytes), then traced it with a small test script at two colour counts. Asking for 24 colours built fringe layers out of the edge blending. Asking for 4, the real palette plus room for the edges, kept it to 15 paths with a fraction of the nodes.',
      ], table: { cap: 'Two-colour test logo traced at two colour counts, measured', cols: ['Colours asked for', 'Paths', 'Nodes', 'File size'], rows: [
        ['24', '37', '913', '13,118 bytes'],
        ['4', '15', '220', '3,507 bytes'],
      ] }, p2: [
        'Your logo won’t land on these exact numbers, but the shape of the result is reliable: colour count is the setting that decides whether you get a clean mark or a clean mark wrapped in grey rings.',
      ] },
      { h: 'Corners: smoothness is a trade, not a quality dial', p: [
        'Smoothness decides how literally the tracer follows the pixel staircase. Too low and straight edges keep a faint tremble, with extra nodes along every line. Too high and the things that make a logo look designed (square terminals, sharp apexes, the notch in a letterform) get rounded into something that looks slightly melted. For most flat marks the useful range is narrow, around 20–35%.',
        'Judge it on the sharpest feature in the artwork, not the average curve. Zoom into a corner that should be a perfect right angle and a curve that should be a clean arc, then move the slider until both hold at once. If no setting satisfies both, the source is probably too small, and more smoothness is only hiding that.',
      ] },
      { h: 'Text becomes outlines, and holes need checking', p: [
        'Any lettering in the PNG is traced as filled shapes. That is fine for a fixed logo. The wordmark scales exactly and needs no font installed, but it isn’t editable text, and you can’t fix a typo, change a tagline, or extract the font name from it. If the wording will ever change, retype it in a design tool and trace only the symbol.',
        'Then inspect the counters: the enclosed holes in letters like O, A, D, e and a, plus gaps inside icons such as a padlock shackle or a location pin. At low detail settings, or when speck removal is set aggressively, small counters fill in solid. The dots on i and j and full stops in abbreviations are the opposite risk, set speck removal too high and they are deleted as noise. Both errors are easy to miss at preview size and obvious on a printed sign.',
      ] },
      { h: 'Transparent background, white background, or a white box?', list: [
        'Transparent PNG: transparent pixels produce no shapes, so the SVG drops onto any background. This is the version you want whenever it exists.',
        'White background with Remove background on: the white is dropped, but pale parts of the logo itself, light grey text, a white highlight inside the mark, can be dropped with it. Check those areas after tracing.',
        'White background left in: you get a white rectangle behind the artwork. It looks fine on a white page and wrong everywhere else, including on a coloured shirt or a dark website header.',
        'Dark logo, dark background check: place the finished SVG on black and on a mid-tone colour once. Fringe layers and leftover background shapes announce themselves immediately.',
      ] },
      { h: 'Gradient logos: trace the shapes, rebuild the gradient', p: [
        'A gradient logo doesn’t have to be redrawn from zero, and it shouldn’t be traced as bands either. The middle path is to trace for geometry only, then put a real gradient back in an editor. It works when the underlying shapes are simple, which most gradient marks are.',
      ], list: [
        'Trace the PNG with a low colour count, just enough that the main shapes come out as clean outlines. Ignore the banding inside them; you are harvesting shapes, not colour.',
        'Open the SVG in Inkscape, Figma or Illustrator and select the banded pieces that belong to one gradient area. Delete the inner bands and keep the outermost outline of that area.',
        'Fill that outline with a linear or radial gradient and sample the two end colours from the original PNG with the eyedropper, so the brand colours stay honest.',
        'Set the gradient angle to match the original, then compare side by side at the size the logo will actually be used. If the shapes were too tangled to separate, that is the redraw signal from the next section.',
      ] },
      { h: 'When tracing is the wrong tool and redrawing wins', p: [
        'Trace when the artwork is flat, the source is reasonably large, and close-enough geometry is acceptable. Redraw, or pay the original designer for the vector master, when the logo is mostly fine linework, when it contains a gradient or photographic element, when the only source is a tiny favicon-sized image, or when the result must match a trademark exactly. A traced logo is an interpretation of the pixels; for legal, signage and packaging use, that distinction matters.',
        'One practical test: if you find yourself nudging sliders for ten minutes trying to rescue letterforms, the source has already told you its limit. A clean redraw of a simple mark in Figma or Inkscape often takes less time than fighting a bad trace, and it produces a handful of editable paths instead of hundreds.',
      ] },
      { h: 'Still not sharp?', p: [
        'If the settings are right and the logo still looks soft, the cause is usually the source or the file itself, not another slider. The blurry guide separates the four causes and gives you a five-second test for each.',
      ], links: [
        ['Why your SVG is still blurry after converting from PNG', '/guides/why-svg-blurry-after-conversion/'],
      ] },
    ],
    faq: [
      ['How many colours should I use for a two-colour logo?', 'Start with three or four rather than exactly two. The extra slot gives edge-blend pixels somewhere to go without forming their own layer. If a stray shade appears in the result, drop back to two and compare.'],
      ['Why do the corners of my traced logo look rounded?', 'Smoothness is set too high for artwork with sharp geometry, or the source PNG is small enough that its corners were already soft. Lower smoothness first; if corners stay round, find a larger source.'],
      ['Can I edit the text in a traced logo afterwards?', 'No. Letters become outline shapes, so they scale perfectly but can’t be retyped or spell-checked. Retype the wording in your design tool if it needs to stay editable.'],
      ['My logo has a gradient. Will tracing keep it?', 'Not as a gradient. The tracer slices it into flat bands of similar colour, which can look like a deliberate posterised style or like a mistake, depending on the logo. A real gradient has to be rebuilt in a vector editor.'],
      ['Is my logo file uploaded when I convert it?', 'No. Tracing runs in your browser on this site, so the PNG never leaves your device. That’s worth knowing when the artwork is an unreleased brand.'],
    ],
    related: [
      ['PNG to SVG converter', '/'],
      ['How to convert PNG to SVG', '/guides/how-to-convert-png-to-svg/'],
      ['Transparent image to SVG converter', '/transparent-image-to-svg-converter/'],
      ['How to reduce SVG nodes', '/guides/how-to-reduce-svg-nodes/'],
      ['PNG vs SVG: which format do you need?', '/compare/png-vs-svg/'],
      ['Text to SVG converter', '/text-to-svg-converter/'],
    ],
  },
  cricutPrep: {
    title: 'Preparing an SVG Cut File for Cricut and Silhouette',
    desc: 'Make an SVG that cuts cleanly: closed paths, colour layers, weeding limits, correct sizing, a test cut, and DXF for Silhouette Basic edition.',
    h1: 'Preparing an SVG Cut File for Cricut and Silhouette',
    lead: 'A file can look perfect on screen and still fail on the machine: open paths the blade can’t follow, details too fine to weed, layers in the wrong order, a size that changed on import. Cut files have physical rules that screen graphics don’t, and most failed cuts are decided before the mat is loaded.',
    crumb: 'Preparing an SVG cut file',
    cta: { label: 'Open the PNG to SVG for Cricut converter', path: '/png-to-svg-for-cricut/' },
    sections: [
      { h: 'Every shape needs a closed path', p: [
        'A cutting blade follows an outline and must return to its starting point, so each piece of vinyl or cardstock needs a closed path. Traced artwork usually provides this, but hand-drawn strokes, hairline outlines and single lines from a sketch trace don’t, the software either ignores them, cuts them as a slit, or asks you to convert them to outlines first. If a detail matters, it needs two edges and a filled middle, however thin.',
        'Zoom in on the tightest parts of the design before uploading. Gaps between path ends, doubled outlines sitting almost on top of each other, and self-intersecting loops are where blades hesitate, drag and tear material. Fixing one bad junction in the file is cheaper than re-cutting a whole sheet.',
      ] },
      { h: 'Layers are colours, and colours are separate cuts', img: { src: '/images/guides/cricut-colour-layers.webp', alt: 'Three stacked SVG colour layers beside a cut-ready checklist: closed paths, few colours, no tiny specks, under 5,000 paths, test cut first', cap: 'Every colour is a separate cut. The checklist that keeps a file cuttable.' }, p: [
        'On a cutting machine, each colour in the SVG becomes its own layer and its own pass on its own material. That makes colour count a practical decision, not just an aesthetic one: a six-colour design is six cuts, six weedings and six alignments. Traced files are notorious for extra near-identical shades, three reds that differ by a hair, each demanding its own mat. Merge shades that no eye can tell apart before you upload.',
      ], list: [
        'Attach pieces that must keep their relative positions: select the layers in Design Space (click one, Shift-click the rest, or drag a box around them), then click Attach at the bottom of the Layers panel. The pieces stay separate cuts but hold their spacing on the mat. This is what you want for the dots over letters in a word.',
        'Weld is different: it merges overlapping shapes into one outline, permanently. Use Weld when two shapes overlap and you don’t want a cut line where they cross, for example joined script lettering. Don’t weld pieces you still need as separate colours, and duplicate the design first if you might change your mind, because welded shapes can’t be split back apart.',
        'Group is only for organising: it moves and resizes pieces together on the canvas but doesn’t hold their position on the mat. If spacing matters at cut time, that is Attach, not Group.',
        'Check layer order for stacked designs: background shapes should be identifiable, because you’ll assemble from the bottom layer up.',
        'Name or colour-code layers in the file if your software shows them; “Layer 14” tells you nothing at the craft table.',
        'If the design is single-colour, say so in the trace settings. A mono trace gives one clean layer instead of a stack of greys.',
      ] },
      { h: 'Tiny details fail at weeding, not at cutting', p: [
        'Modern machines cut finer detail than fingers and tweezers can weed. As a working guide, isolated pieces narrower than about 1–2 mm in vinyl, and thin bridges in cardstock below roughly 1 mm, are where projects start losing dots, serifs and inner counters. The exact limit depends on material and blade condition, which is why the same file can succeed in heat-transfer vinyl and fail in glitter cardstock.',
      ], table: { cap: 'Detail sizes and what usually happens to them', cols: ['Smallest feature', 'Typical outcome', 'Safer move'], rows: [
        ['Under 0.5 mm', 'Tears, lifts with the waste, or never cuts through', 'Remove it or thicken it in the artwork'],
        ['0.5–1 mm', 'Cuts, but weeding is slow and lossy', 'Use reverse weeding; expect some losses'],
        ['1–2 mm', 'Workable in vinyl with a sharp blade', 'Test on scrap of the real material'],
        ['Over 2 mm', 'Generally reliable across materials', 'Proceed, still test complex areas'],
      ] } },
      { h: 'Path count has a hard ceiling', p: [
        'Cricut Design Space refuses or chokes on SVGs with more than about 5,000 paths, and files well below that can still be sluggish to open, resize and send. Traced photographs and over-detailed traces blow through the limit easily. The fix is upstream: fewer colours, higher speck removal, lower detail, so the design is built from hundreds of meaningful shapes rather than thousands of crumbs. If a design genuinely needs that much detail, it’s probably a print-then-cut project, not a layered vinyl one.',
      ] },
      { h: 'Size in inches or millimetres, then verify after import', p: [
        'Decide the finished physical size first, the width on the shirt, mug or sign, and set it deliberately. SVG files carry their own dimensions, and design software doesn’t always interpret them the way the exporting tool meant, so a design can arrive at a fraction or a multiple of the intended size. After importing, read the size the software reports and resize to your target before cutting; 1 inch is 25.4 mm if you are converting between a pattern and your mat markings.',
        'Remember the material limits too: the cut area is smaller than the mat, and wider than 12 inches means tiling, a larger mat, or a different machine. Scaling a design up also scales its thinnest lines, which sometimes rescues detail that was unweedable at the original size.',
        'The classic wrong-size import has a specific cause: dots per inch. SVG sizes are often written assuming 96 DPI, the web standard, while some tools read them at 72 DPI, the old print standard. A design meant to be 4 inches wide can arrive at 3 inches, exactly 72/96 = 0.75 of the intended size. If your import looks like a clean three-quarter scale, that is the bug. The fix is to scale it back up to 133.3% (96/72), or simply type the finished width you want into the size field and let the height follow. Typing the real width is the habit that ends this problem for good.',
      ] },
      { h: 'Mirror iron-on, add a weeding box, unzip first', list: [
        'Mirror heat-transfer vinyl: iron-on designs are cut in reverse and flipped onto the fabric, so mirror the design before sending it to the machine. Design Space offers a Mirror toggle on the mat screen for iron-on material. Text is the giveaway: if it reads correctly on the mat preview, it will read backwards on the shirt.',
        'Add a weeding box around fine detail: draw a rectangle around the design, a few millimetres clear of the artwork, and cut it with the design. Weeding then starts from a clean edge and the waste comes away in sections instead of one sheet dragging across tiny pieces. Delete the box from the file afterwards if you reuse the design at another size.',
        'Unzip downloads before uploading: purchased and free cut files usually arrive as a ZIP containing the SVG, a DXF, a PNG preview and sometimes a licence note. Design Space and Silhouette Studio will not open the ZIP itself. Extract it, then upload the .svg file, not the preview PNG, which would need tracing all over again.',
      ] },
      { h: 'Run a test cut first, plus the Silhouette Basic exception', p: [
        'Always run a small test cut on scrap of the actual material, ideally including the finest detail in the design, not just a calibration square. Blade pressure, material batch and mat grip all vary, and a two-minute test is the difference between adjusting a setting and wasting a full sheet. Weed the test piece completely, that’s where you learn whether the detail survives.',
        'One software exception worth knowing: Silhouette Studio Basic edition doesn’t import SVG files; that arrives with the Designer edition upgrade. On Basic, export the design as DXF instead, which the free edition accepts, accepting that DXF carries no colour layer information, you’ll separate colours by selecting shapes manually. Cricut Design Space imports SVG directly, so no conversion is needed there.',
      ] },
      { h: 'Still not uploading?', p: [
        'If Design Space rejects the file with “File Too Large”, the problem isn’t size in inches or megabytes. It is the path count, and it has its own fix order.',
      ], links: [
        ['Cricut says “File Too Large”? The 5,000-path limit, explained', '/guides/cricut-file-too-large-5000-paths/'],
      ] },
    ],
    faq: [
      ['Why does Design Space say my SVG is too complex?', 'It most likely exceeds the path limit of about 5,000 paths, usually from an over-detailed trace. Retrace with fewer colours and stronger speck removal, or simplify the paths, then upload again.'],
      ['Why did my design import at the wrong size?', 'SVG dimensions are interpreted differently by different tools. Check the size shown after import and resize to the physical width you want before cutting. Never trust that it arrived correct.'],
      ['Do I need SVG or DXF for Silhouette?', 'Silhouette Studio Basic edition can’t import SVG, so use DXF there. Designer edition and above accept SVG with its colour layers intact, which makes multi-colour work much easier.'],
      ['How small can details be before weeding fails?', 'Below about 1 mm, vinyl pieces start tearing or lifting with the waste. Thicken or remove the finest details, or scale the whole design up, and confirm with a test cut on scrap.'],
      ['Can I turn a PNG into a layered cut file here?', 'Yes. The Cricut converter traces each colour as its own layer, ready to upload. Keep the colour count close to the real palette so you aren’t cutting near-duplicate shades.'],
    ],
    related: [
      ['Layered SVG maker', '/layered-svg-maker/'],
      ['SVG to DXF converter', '/svg-to-dxf-converter/'],
      ['PNG to DXF converter', '/png-to-dxf-converter/'],
      ['Image to stencil generator', '/image-to-stencil-generator/'],
      ['How to reduce SVG nodes', '/guides/how-to-reduce-svg-nodes/'],
      ['Logo to SVG converter', '/logo-to-svg-converter/'],
    ],
  },
  fileSize: {
    title: 'How to Make an SVG File Smaller for the Web',
    desc: 'Shrink an SVG for the web: fewer nodes, rounded precision, metadata removal, minify vs compress, and what gzip and Brotli already do for you.',
    h1: 'How to Make an SVG File Smaller for the Web',
    lead: 'An SVG is text, so its size is simply how much text you ship: path coordinates, editor baggage, whitespace. That gives you several independent levers, and they aren’t interchangeable. Pulling the wrong one either saves almost nothing or quietly deforms the artwork.',
    crumb: 'Making an SVG smaller',
    cta: { label: 'Open the SVG optimizer', path: '/svg-optimizer/' },
    sections: [
      { h: 'First, find out where the bytes actually are', img: { src: '/images/guides/svg-file-size-where-bytes-go.webp', alt: 'Bar chart showing node and path data as the largest part of a traced SVG file, ahead of embedded PNG data, coordinate precision and editor metadata', cap: 'Typical traced logo: nodes dominate the file size, metadata barely matters.' }, p: [
        'Open the file and look at its proportions before changing anything. A 200 KB SVG might be 190 KB of path data from an over-detailed trace, or 20 KB of paths wrapped in 180 KB of embedded fonts, editor metadata and a base64 raster image someone pasted inside. The first needs retracing or simplification; the second just needs the baggage deleted. Guessing wastes effort and risks the artwork for no gain.',
        'Also check whether the file is really vector at all. An SVG that contains an embedded PNG is a raster image in a trench coat: it won’t scale cleanly and no optimizer setting will fix that. The honest move is to trace it properly or serve the raster directly.',
      ] },
      { h: 'Node reduction: the biggest lever, the only risky one', p: [
        'Every node is a pair of coordinates in the file, so path data shrinks roughly in proportion to node count. For traced artwork, the cleanest reduction happens at trace time, fewer colours, lower detail, stronger speck removal, because the tracer then builds simpler shapes from the start. For an SVG you already have, path simplification removes nodes that barely affect the curve.',
        'This is also the only lever that can visibly change the artwork. Simplify too aggressively and curves facet, corners round, and thin features collapse or merge. The node-reduction guide covers the actual simplify steps and tolerances; here the point is only that nodes are where the bytes live.',
      ], links: [
        ['How to reduce SVG nodes without breaking the shape', '/guides/how-to-reduce-svg-nodes/'],
      ] },
      { h: 'Precision rounding: free size, almost always', p: [
        'Design tools love coordinates like 123.456789. On a screen, the third decimal place of a pixel is meaningless, and even for print, two decimal places are generous. Rounding path numbers to one or two decimals commonly cuts path data by a third or more with zero visible change, because you are deleting digits, not shapes. The exception is very small viewBox artwork, an icon drawn on a 16-unit grid, where rounding to whole numbers would move points by a visible fraction. Match the precision to the grid: small canvas, keep more decimals.',
      ] },
      { h: 'Metadata, hidden layers and other dead weight', list: [
        'Editor metadata: Inkscape, Illustrator and Figma exports carry comments, layer names, document settings and sometimes entire unused definitions. None of it renders.',
        'Hidden layers and display:none shapes: invisible in the browser, fully present in the download. Delete them rather than hiding them.',
        'Empty groups and nested wrappers: each group tag is small, but traced files can carry thousands.',
        'Unused gradients, filters and symbols in defs: definitions nothing references still travel with the file.',
        'Long IDs and class names: id="Layer_1_copy_47_final" repeated across a file adds up; short or removed IDs save real bytes in big files.',
      ] },
      { h: 'Minify, optimize or compress?', table: { cap: 'What each cleanup approach actually does', cols: ['Approach', 'Changes the artwork?', 'Typical saving', 'Use it when'], rows: [
        ['Minify', 'No: whitespace, comments, formatting only', 'Small to moderate', 'Hand-written or lightly exported SVGs'],
        ['Optimize', 'No, if settings are sane: cleanup plus precision', 'Moderate to large', 'Any SVG going on a website'],
        ['Compress (aggressive)', 'Possibly: hard rounding, path rewriting', 'Largest', 'Icons and logos where every byte counts'],
        ['Retrace the source', 'Rebuilds it simpler from scratch', 'Largest for bad traces', 'The trace itself was over-detailed'],
      ] } },
      { h: 'Worked example: one bloated SVG through each step', p: [
        'I built a test SVG the way editor exports often arrive: 14 circle paths with six-decimal coordinates, long layer IDs, editor metadata, two unused gradients and a hidden draft layer. Then I ran it through each step and measured the file, and its gzip size, at every stage.',
      ], table: { cap: 'One editor-style test SVG, measured at each cleanup step', cols: ['Step', 'File size', 'Gzipped (what visitors download)'], rows: [
        ['As exported', '17,554 bytes', '4,621 bytes'],
        ['Minified (comments and whitespace removed)', '17,329 bytes', '4,512 bytes'],
        ['Optimized (metadata, hidden layer and unused defs deleted, numbers rounded to 2 decimals)', '10,089 bytes', '3,456 bytes'],
      ] }, p2: [
        'Two lessons in those numbers. Minifying alone barely moved anything, because this file’s weight was coordinates and baggage, not whitespace. And gzip had already done much of the easy work before I touched the file, which is why the transferred size is the number to judge by.',
      ] },
      { h: 'Gzip, Brotli and when raster still wins', p: [
        'Web servers compress text before sending it, and SVG text compresses extremely well, often to a quarter or less of its file size, because coordinates and repeated commands are predictable. Brotli typically beats gzip by a further margin on the same file. Two consequences follow. First, the size that matters for visitors is the transferred size, so check that in your browser dev tools rather than obsessing over the file on disk. Second, minification still helps, but its win shrinks after compression, since the compressor was already removing much of that redundancy. Node reduction keeps its full value either way: fewer coordinates is fewer coordinates, compressed or not. To see the transferred size yourself: open your browser dev tools, go to the Network tab, reload the page, click the SVG file in the list, and read the Size column. It shows two numbers when compression is on, the transferred size first and the full resource size under it. If both numbers are the same, the file travelled uncompressed.',
        'If compression turns out to be off for SVG, you usually don’t need server config files to fix it. Check your host or CDN control panel for a compression, gzip or Brotli toggle and make sure it covers the image/svg+xml type, not just HTML and CSS. On Cloudflare that is the Speed settings; on most shared hosts it is a “compress content” or “optimize website” switch in the panel. If there is no switch, ask your host one direct question: “Is gzip or Brotli compression enabled for image/svg+xml files on my account?” That sentence gets you past first-line support to someone who can actually flip it. Then recheck the Network tab to confirm the transferred size dropped.',
        'And sometimes the honest answer is a raster file. If the artwork is photographic, full of gradients, or traced into tens of thousands of paths, a well-compressed WebP or PNG at the display size will often be smaller and look better. SVG wins when shapes are few and scaling matters: logos, icons, diagrams, flat illustration. Forcing a photo into SVG to chase a format preference produces a bigger file that renders slower. Compare transferred sizes at the real display dimensions and let the numbers decide.',
      ] },
      { h: 'Still too heavy?', p: [
        'If you have cleaned the baggage and the file is still large, the weight is in the paths themselves. That is a node problem, and it needs simplification or a cleaner retrace, not more minifying.',
      ], links: [
        ['How to reduce SVG nodes without breaking the shape', '/guides/how-to-reduce-svg-nodes/'],
      ] },
    ],
    faq: [
      ['How small should a web SVG be?', 'A logo or icon usually lands in single-digit kilobytes after optimizing. A detailed illustration might be tens of kilobytes. Hundreds of kilobytes almost always means an over-detailed trace or embedded raster image.'],
      ['Does minifying an SVG reduce its quality?', 'No. Minification removes whitespace, comments and formatting that browsers ignore. Quality only enters the picture with aggressive precision rounding or path simplification, which are separate settings.'],
      ['If gzip compresses SVGs anyway, why optimize?', 'Compression shrinks whatever you ship, so a smaller file still transfers smaller, and the browser still has to parse and render every node. Optimizing helps both the download and the rendering.'],
      ['What is the difference between the optimizer, compressor and minifier?', 'The minifier only tidies text. The optimizer cleans structure and rounds numbers safely. The compressor pushes hardest, accepting precision loss for the smallest file. Start with the optimizer.'],
      ['Are my files uploaded when I optimize them here?', 'No. The optimizer runs in your browser, so the SVG is processed on your device and never sent to a server.'],
    ],
    related: [
      ['SVG compressor', '/svg-compressor/'],
      ['SVG minifier', '/svg-minifier/'],
      ['How to reduce SVG nodes', '/guides/how-to-reduce-svg-nodes/'],
      ['PNG vs SVG: which format do you need?', '/compare/png-vs-svg/'],
      ['How to convert PNG to SVG', '/guides/how-to-convert-png-to-svg/'],
      ['Bulk PNG to SVG converter', '/bulk-png-to-svg/'],
    ],
  },
  transparent: {
    title: 'Tracing Transparent and White-Background Images Without Halos',
    desc: 'Trace transparent or white-background images without halos: how alpha is handled, fringe fixes, mono mode for signatures, and shadow problems.',
    h1: 'Tracing Transparent and White-Background Images Without Halos',
    lead: 'Backgrounds cause more disappointing traces than the artwork itself. A white box sneaks into the SVG, a pale fringe outlines every shape, or a soft shadow turns into grey blobs. The fix depends on what kind of background your image actually has, and they aren’t all the same problem.',
    crumb: 'Transparent backgrounds',
    cta: { label: 'Open the transparent image to SVG converter', path: '/transparent-image-to-svg-converter/' },
    sections: [
      { h: 'How tracing handles transparency', p: [
        'A transparent PNG stores an alpha value per pixel: fully see-through, fully solid, or somewhere between. When tracing, fully transparent pixels simply produce no shapes, so the SVG keeps an empty, see-through background that works on any colour. That is the clean case, and if your source has real transparency, most background problems never happen.',
        'The in-between pixels are where it gets interesting. Anti-aliased edges blend the artwork colour with transparency, so edge pixels are semi-transparent versions of the shape colour. A tracer must decide which side of the boundary they belong to. Handled well, you get a smooth edge; handled badly, a fringe. This is also why a transparent PNG that looks perfect on a checkerboard can still trace with a faint outline.',
      ] },
      { h: 'Halos and fringes: where the pale outline comes from', img: { src: '/images/guides/transparent-halo-fringe.webp', alt: 'A violet circle on a dark background with a pale halo fringe compared with the same circle with a clean edge', cap: 'The halo is fringe pixels traced as a pale outline. It only shows on dark backgrounds.' }, p: [
        'The classic halo is a thin light outline around dark artwork, and it usually means the source was cut out from a white background at some point. The edge pixels still carry white mixed into them, and the tracer, asked for enough colours, builds a real shape out of that near-white ring. On a white page you never see it; on a dark header or a coloured shirt it glows.',
      ], list: [
        'Reduce the colour count so near-white edge shades get absorbed into the artwork or the background instead of forming their own layer.',
        'If the source has a white background, use Remove background rather than tracing the white as a shape and deleting it later. The edge handling is cleaner.',
        'Check the result on a dark background and a saturated colour before downloading. Fringes hide on white and confess everywhere else.',
        'If the fringe survives everything, the source edge itself is contaminated, and the cleanup happens on the PNG before tracing. In an editor, select the transparent area, contract the selection by 1 to 2 pixels (Select > Modify > Contract in Photoshop; Select > Shrink in GIMP), invert it, and delete. That shaves the contaminated edge pixels off the artwork. Two pixels is the usual dose: one often isn’t enough on a logo cut from white, and three starts eating thin strokes.',
        'Check the result the same way you found the problem: place the cleaned PNG, then the traced SVG, on a dark background at 200% zoom. The pale ring should be gone and the edge should meet the background in one clean step. If the artwork itself has soft edges, a watercolour or a glow, don’t defringe at all; you would be deleting part of the art.',
      ] },
      { h: 'White backgrounds and the Remove background switch', p: [
        'Many logos arrive on solid white with no transparency at all. Remove background tells the tracer to treat white as empty instead of as a colour. It works well when the artwork contains no white of its own, and it bites when it does: white text on a badge or a highlight inside an icon can be punched out as holes, because background white and artwork white look identical where they touch. After tracing, inspect those pale areas before downloading.',
        'If you already have the white rectangle in a finished SVG, or the source turned out to be a fake-transparent checkerboard image, that is a different job with its own diagnosis. It lives in the white-box guide so this page can stay on halos, mono mode and shadows.',
      ], links: [
        ['White box behind your SVG? How to remove a traced background', '/guides/svg-white-box-background/'],
      ] },
      { h: 'Mono mode for signatures, scans and line art', p: [
        'Signatures, handwriting, stamps and scanned line art are really one colour of ink on paper, and they trace best when you say so. Mono mode reduces the image to ink-or-nothing using a threshold: pixels darker than the cutoff become shapes, lighter ones become background. Paper texture, scanner shading and show-through from the other side of the page fall away instead of becoming grey speck paths.',
        'The threshold is the whole game. It runs from 0 to 255, and pixels darker than the number become ink. Raise it and fainter greys count as ink; lower it and only solid dark strokes survive. Too low and faint pen strokes break into dashes; too high and paper grain joins the artwork while letter counters fill in.',
      ], table: { cap: 'Mono threshold starting points by source', cols: ['Source', 'Start at', 'Then adjust'], rows: [
        ['Signature, flatbed scan', '160', 'The 150–170 range suits most dark-pen signatures'],
        ['Signature, phone photo', '170', 'Uneven light usually needs 160–185; shadows are the enemy'],
        ['Faint pen or pencil', '200', 'Expect 190–210, and watch paper grain joining in'],
        ['Scanned document or stamp', '150', 'Lower it if paper shading appears, raise it for faded print'],
        ['Tablet or touchscreen signature', '128', 'Already clean pixels; the midpoint split is enough'],
      ] }, p2: [
        'Move the slider slowly and watch two things at once: the thinnest stroke and the tightest loop in the signature. Both should survive at the same setting. If the stroke needs 200 but the grain arrives at 180, the capture is the problem, not the slider. Rescan flatter and brighter rather than fighting it. A transparent result is the norm here, which is what you want for placing a signature over a document.',
      ] },
      { h: 'Use the checkerboard check, know its limits', p: [
        'Previewing on a checkerboard pattern is the standard way to see transparency, and it’s worth doing: leftover background rectangles, stray specks and semi-transparent smudges all show against the squares. But the checkerboard only proves the background is empty, it says nothing about edge quality. Follow it with the dark-background check for fringes, and a zoom into the finest detail to confirm nothing filled in or vanished.',
      ] },
      { h: 'Semi-transparent shadows: the honest problem case', p: [
        'Drop shadows, glows and soft reflections are semi-transparent gradients, and vector tracing has no graceful answer for them. The tracer slices the shadow into flat grey or black bands, usually with hard edges where the original faded out, and those bands sit in the SVG as solid shapes that look wrong on any background except the original. There is no setting that turns a soft shadow into a soft shadow.',
        'Your realistic options: remove the shadow before tracing and re-add one in your design tool or with CSS, where it stays soft and adjustable; keep the image as a transparent PNG if the shadow is essential; or accept a flat, hard-edged shadow as a deliberate style. For logos and icons, the first option is almost always right, shadows belong to the layout, not the artwork.',
      ] },
      { h: 'Still seeing a box or a ring?', p: [
        'A solid rectangle behind the artwork, or a pale ring that only shows on dark backgrounds, means the background itself got traced. That fix starts with diagnosis, not sliders.',
      ], links: [
        ['White box behind your SVG? How to remove a traced background', '/guides/svg-white-box-background/'],
      ] },
    ],
    faq: [
      ['Will my transparent background stay transparent in the SVG?', 'Yes. Fully transparent pixels produce no shapes, so the SVG background is genuinely empty and works on any colour. Verify on a checkerboard or dark background before downloading.'],
      ['Why is there a white outline around my traced artwork?', 'Edge pixels from the original white background were traced as a near-white shape. Lower the colour count, use Remove background for white sources, and check the result on a dark background.'],
      ['Remove background deleted part of my logo. Why?', 'White or very pale areas inside the artwork look identical to the background, so they were removed too. Trace without removal and delete the background shape manually, or use a transparent source.'],
      ['What settings work for a scanned signature?', 'Mono mode with the threshold adjusted until the thinnest stroke stays unbroken and paper grain disappears. The result is a single-colour transparent SVG you can place over documents.'],
      ['Can a soft drop shadow be traced?', 'Not faithfully. It becomes flat bands with hard edges. Remove the shadow before tracing and re-add it in your editor or CSS, or keep the image as a transparent PNG.'],
    ],
    related: [
      ['Logo to SVG converter', '/logo-to-svg-converter/'],
      ['How to convert PNG to SVG', '/guides/how-to-convert-png-to-svg/'],
      ['Image to stencil generator', '/image-to-stencil-generator/'],
      ['Text to SVG converter', '/text-to-svg-converter/'],
      ['Image to SVG converter', '/image-to-svg-converter/'],
      ['PNG to SVG converter', '/'],
    ],
  },
  photoLimits: {
    title: 'Converting a Photo to Vector: The Honest Limits',
    desc: 'Photo-to-vector tracing, honestly: posterized bands, colour counts, gradient limits, file-size blowup, and when keeping the photo is smarter.',
    h1: 'Converting a Photo to Vector: The Honest Limits',
    lead: 'Photo-to-vector tools work, but not in the way the phrase suggests. They don’t turn a photograph into a scalable photograph. They redraw it as flat colour shapes, sometimes a striking poster style, sometimes a muddy mess, and knowing which outcome you are buying saves a lot of slider time.',
    crumb: 'Photo to vector limits',
    cta: { label: 'Open the photo to vector converter', path: '/photo-to-vector-converter/' },
    sections: [
      { h: 'Why photographs resist tracing', p: [
        'A photograph is continuous tone: skin shading, sky gradients, out-of-focus backgrounds, thousands of colours changing pixel by pixel. A vector file stores flat regions with hard boundaries. Tracing a photo therefore means deciding where one flat region ends and the next begins in an image that has no such boundaries. Every result is a simplification, and the only question is whether the simplification looks intentional.',
        'This is also why traced photos never become truly resolution-independent in the way a logo does. The shapes scale, but the detail was discarded at trace time. Enlarging a traced photo gives you bigger flat bands, not a sharper photograph.',
      ] },
      { h: 'Posterization and banding are the same thing', img: { src: '/images/guides/photo-posterized-bands.webp', alt: 'A smooth photo gradient compared with the same gradient forced into eight flat colour bands and three flat colour bands', cap: 'Fewer colours, bigger bands. That trade is the whole photo-to-vector story.' }, p: [
        'When a gradient is forced into a handful of flat colours, it breaks into visible steps called bands. In a sky or a studio backdrop, banding reads as a printing error. Across a whole image with a deliberate palette, the same effect is posterization, the screen-print, pop-art look, and it can be genuinely attractive. The difference is intent and consistency: bands that follow the forms of the subject look designed; bands that slice across a face at random don’t.',
        'Faces are the hardest test. Skin is a subtle gradient with almost no hard edges, so banding lands as contour lines across cheeks and foreheads, and small colour shifts around eyes and lips get exaggerated. Portraits traced at low colour counts often look sunburned or bruised. If the photo is a person and the result must flatter them, tracing is usually the wrong process.',
      ] },
      { h: 'Colour count decides the result, measured', downloads: [['Test image JPG, 800 by 600 (62,252 bytes)','/examples/test-photo.jpg'],['Traced at 8 colours (49,305 bytes)','/examples/test-photo-traced-8-colours.svg'],['Traced at 24 colours (148,982 bytes)','/examples/test-photo-traced-24-colours.svg'],['Traced at 48 colours (265,687 bytes)','/examples/test-photo-traced-48-colours.svg']], p: [
        'I built a test image to put numbers on this: an 800 by 600 gradient scene, sky, sun and hills with a little texture noise, saved as a 62,252-byte JPG. Then I traced it with a test script at three colour counts and counted the paths and bytes each time.',
      ], table: { cap: 'One gradient test image traced at three colour counts, measured', cols: ['Colours', 'Paths', 'Nodes', 'SVG size', 'Looks like'], rows: [
        ['8', '290', '3,019', '49,305 bytes', 'Bold poster; detail mostly gone'],
        ['24', '907', '9,036', '148,982 bytes', 'Illustration style; subject readable'],
        ['48', '1,672', '15,886', '265,687 bytes', 'Detailed posterised photo; banding still visible'],
      ] }, p2: [
        'Read that table against the 62,252-byte JPG it came from. The 8-colour poster trace is smaller than the photo, which is the one honest win. By 24 colours the SVG is well over twice the photo size, and the 48-colour version is more than four times the size while still showing bands. That is the trap at the top end: more colours buy diminishing resemblance at rapidly growing file size, and the banding never fully leaves because flat regions are all a trace can make. The sweet spot for most creative uses is the illustration range, where the result stops pretending to be a photo and starts looking like artwork.',
      ] },
      { h: 'Gradients, texture and detail that won’t survive', list: [
        'Smooth gradients, skies, walls, studio backdrops, band first and worst, because there’s no texture to hide the steps.',
        'Fine texture, hair strands, foliage, fabric weave, gravel, collapses into noise shapes or vanishes, depending on speck removal.',
        'Small text and logos inside the photo become unreadable blobs; tracing never sharpens lettering.',
        'Shallow depth of field turns into arbitrary flat shapes where the blur used to guide the eye.',
        'Specular highlights and reflections become hard white cutouts, which can look graphic or broken depending on the subject.',
      ] },
      { h: 'Before you put a traced photo on a website', p: [
        'Compare transferred sizes at the real display dimensions: the SVG against a WebP or JPG sized for the slot. For photographic content the raster wins that comparison almost every time, and it keeps the gradients too. A traced photo earns its place as artwork, on merch, posters and stickers, not as a web photo substitute.',
      ] },
      { h: 'Commit to the poster style or keep the photo', p: [
        'Plenty of good uses exist: poster art, T-shirt graphics, stickers, album covers, a consistent illustrated style across a set of images. For those, lean into the simplification. Choose a photo with strong shapes, clear subject separation and good contrast, backlit silhouettes and bold landscapes trace far better than busy group shots. Use a moderate colour count, raise speck removal so texture noise doesn’t become confetti, and increase smoothness so region boundaries flow instead of trembling. Judge the result at the size it will be seen, not zoomed in: a trace that looks rough at 400% can look deliberate and clean on a poster across the room. And because processing happens in your browser here, experimenting with several photos and settings costs nothing and uploads nothing.',
        'When the photo must stay a photo, the alternatives are better than any trace setting:',
      ], list: [
        'Keep the raster: serve JPG or WebP at the display size, with a larger version for high-density screens. This is what photographs on the web are for.',
        'Need it bigger for print? Start from the highest-resolution original you have; upscaling software can help modestly, tracing can’t add photographic detail.',
        'Need a cut file or stencil from a photo? Trace at a low colour count on purpose and design around bold shapes, rather than fighting for detail the blade can’t cut.',
        'Need an illustration of the subject? A trace in the 12–24 colour range is a starting point an illustrator, or you, in a vector editor, can clean up, which is faster than drawing from zero.',
      ] },
      { h: 'Still too big?', p: [
        'If you have committed to the traced look and the file is heavier than it should be, the cleanup levers are the same as for any SVG: fewer nodes, rounded numbers, deleted baggage.',
      ], links: [
        ['How to make an SVG file smaller for the web', '/guides/make-svg-file-smaller/'],
      ] },
    ],
    faq: [
      ['Can a photo be converted to a true vector?', 'It can be traced into vector shapes, but the result is a flat-colour interpretation, not a scalable photograph. Gradients band, fine detail is discarded, and enlarging shows bigger bands rather than more detail.'],
      ['Why does my traced photo have stripes across the sky?', 'That is banding: a smooth gradient forced into a few flat colours. More colours make the bands thinner but never remove them. A photo with texture or a busier sky hides the effect better.'],
      ['How many colours should I use for a photo trace?', 'For a poster or illustration look, 12–24. Below that you get stencil art; above 32 the file grows fast while still looking banded. Match the count to the style you actually want.'],
      ['Why is the SVG larger than the original photo?', 'Thousands of traced regions mean thousands of paths, each stored as text coordinates. In my test, a 62,252-byte JPG became a 265,687-byte SVG at 48 colours. Photographic detail is exactly what raster compression handles well and vector shapes handle badly.'],
      ['What photos trace best?', 'Bold subjects, strong contrast, clear separation from the background, minimal fine texture. Silhouettes, architecture and graphic landscapes work; soft portraits and busy scenes struggle.'],
    ],
    related: [
      ['Image to SVG converter', '/image-to-svg-converter/'],
      ['PNG vs SVG: which format do you need?', '/compare/png-vs-svg/'],
      ['How to convert PNG to SVG', '/guides/how-to-convert-png-to-svg/'],
      ['SVG optimizer', '/svg-optimizer/'],
      ['Image to stencil generator', '/image-to-stencil-generator/'],
      ['Bulk PNG to SVG converter', '/bulk-png-to-svg/'],
    ],
  },
  blurrySvg: {
    title: 'Why Your SVG Is Still Blurry After Converting From PNG',
    desc: 'Converted PNG to SVG and it’s still blurry? Check for a fake SVG with an embedded PNG, a low-resolution source, JPEG halos, or over-smoothing, and fix each one.',
    h1: 'Why Your SVG Is Still Blurry After Converting From PNG',
    lead: 'You converted the PNG, downloaded the SVG, zoomed in, and the edges are still soft. That feels like a broken promise, because SVG is supposed to stay sharp at any size. In practice there are four different problems hiding behind that one symptom, and they need completely different fixes. One of them means the file was never a vector at all.',
    crumb: 'Why your SVG is blurry',
    cta: { label: 'Convert PNG to real SVG paths', path: '/' },
    sections: [
      { h: 'First suspect: it isn’t a vector, it’s a PNG in an SVG wrapper', p: [
        'Some converters skip tracing altogether. They take your PNG, encode it as base64 text, and wrap it in an SVG file with a single image element. The extension says .svg, your computer shows an SVG icon, and the file even scales in a browser, but inside, it’s still the same grid of pixels. Zoom to 300%, print it on a banner, or upload it to Cricut Design Space or a laser cutter, and it behaves exactly like the PNG it secretly is: blurry edges and no cut paths.',
        'The check takes five seconds and needs no software. Open the .svg file in any plain text editor: Notepad, TextEdit, VS Code. A genuine vector file is full of path data: long lines starting with path elements and coordinate commands. A fake one has a single image element followed by an enormous wall of base64 characters. If you see that wall, no setting will sharpen the file, because there’s nothing to sharpen. Discard it and trace the original image properly.',
        'I measured this with a simple test logo, a violet ring and a black bar drawn at 600 by 600 pixels. The PNG was 4,397 bytes. Wrapped as an embedded-image SVG it grew to 5,995 bytes, about 36% larger than the PNG, with zero paths, because base64 encoding inflates binary data. The same artwork as real vector shapes was 229 bytes with three shapes. So a "converted" SVG that’s bigger than your PNG and contains no paths is a strong tell, and the text-editor check settles it instantly.',
      ], img: { src: '/images/guides/svg-blurry-embedded-vs-vector.webp', alt: 'Pixelated circle from an embedded PNG inside an SVG compared with a smooth real vector circle', cap: 'Left: pixels embedded in an SVG wrapper, scaled up. Right: real vector paths, scaled up.' } },
      { h: 'Second suspect: the source PNG was too small or too compressed', p: [
        'A real tracer can only follow the edges you give it. Feed it a 150-pixel thumbnail or a heavily compressed JPG logo and every edge arrives wrapped in fuzzy grey anti-aliasing pixels and compression halos. The tracer reads those smudges as real mid-tone shapes and wraps extra wavy paths around them. The result is technically vector, but the outlines themselves are muddy, so it looks soft at any size.',
        'The fix is unglamorous, and it works: start from the largest, cleanest copy you can find. Check old emails, press kits, the original design file, or the website at full size rather than a screenshot of it. As a working rule, a logo whose long side is under roughly 500 pixels will force the tracer to guess at corners and letterforms, and you’ll see those guesses when the SVG is used large. Upscaling the PNG first doesn’t add information; it just gives the tracer smoother guesses to trace.',
        'One exception helps single-colour artwork. If the logo, stamp or decal is one colour, trace it in monochrome mode. Collapsing the image to two brightness levels forces the fuzzy fringe pixels onto one crisp boundary instead of building grey halo shapes out of them. A small, slightly soft one-colour logo often traces surprisingly cleanly this way.',
      ] },
      { h: 'Third suspect: over-smoothing melted the corners', p: [
        'Tracing is a balance between following the pixels and drawing clean curves. Push smoothness too far and the tracer stops respecting sharp geometry: square letter terminals round off, the apex of an A goes soft, a crisp 90-degree corner becomes a blob. Nothing is pixelated, the paths are smooth, but the artwork reads as blurry because every edge that should snap now drifts.',
        'Judge smoothness on the sharpest feature in the design, not the average curve. Zoom into a corner that must stay square and a curve that must stay round, then lower smoothness until both hold. If no setting satisfies both, the source is too small and smoothness is only hiding that. For flat logos the useful smoothness range is usually narrow; more isn’t better.',
      ] },
      { h: 'Fourth suspect: sharp file, blurry in PowerPoint or print', p: [
        'Sometimes the SVG is fine and the app showing it is the problem. Older PowerPoint versions, and some print workflows, rasterise SVG at a fixed resolution when you insert it, so it looks soft on a big slide or a printed page even though the file is perfect. The tell: the same file is crisp in a browser at 400% zoom and soft only inside that one app.',
        'Work through it in this order. Insert the SVG file itself, not a PNG export of it and not a screenshot. In current PowerPoint, use Insert > Pictures and pick the .svg; it stays vector and can even be converted to shapes. For print, send the SVG or a PDF made from it, and if the printer asks for a raster file, export PNG at the final print size: width in inches times 300 for 300 DPI, so a 4-inch logo needs a 1200-pixel-wide PNG. A 400-pixel PNG stretched across 4 inches prints at 100 DPI, and that softness is arithmetic, not a tracing failure.',
      ] },
      { h: 'Does AI upscaling help before tracing?', p: [
        'Sometimes, and it is worth knowing when. AI upscaling helps when the source is small but the artwork is simple: a clean one-colour mark or bold icon at 200 pixels, where the upscaler mostly has to smooth edges the tracer would otherwise guess at. It can give you a cleaner boundary to trace.',
        'It doesn’t help when the detail was never there: tiny text, fine linework, a detailed mascot. The upscaler invents plausible detail, and the tracer then faithfully vectorises the invention, wobbles and all. It also doesn’t help a JPEG-compressed source much, because the halos get upscaled along with the artwork. Rule of thumb: upscale to clean an edge, never to recover information. If you need the information, find the original or redraw.',
      ] },
      { h: 'Diagnosis checklist: which blur do you have?', table: { cap: 'Four kinds of blurry SVG and how to tell them apart', cols: ['What you see', 'Likely cause', 'The fix'], rows: [
        ['Blurry at every zoom, file bigger than the PNG', 'Embedded PNG inside an SVG wrapper', 'Re-trace with a real tracer; verify paths in a text editor'],
        ['Wobbly edges, grey fringe shapes around colours', 'Small or JPEG-compressed source', 'Find a larger source; fewer colours; monochrome for one-colour art'],
        ['Rounded corners that should be sharp', 'Smoothness set too high', 'Lower smoothness; judge on the sharpest corner'],
        ['Sharp on screen, blurry in print or PowerPoint', 'The app rasterised it, or you placed a PNG export', 'Insert the SVG itself; check the app supports SVG'],
        ['Fine detail turned to mush, bold shapes fine', 'Detail too low or speck removal too high', 'Raise detail; lower speck removal; check letter holes'],
      ] } },
      { h: 'How to verify a real, sharp SVG before you rely on it', list: [
        'Text-editor test: path elements present, no giant base64 image block.',
        'Zoom test: at 400% the edges stay mathematically smooth, with no stair-steps and no grey fringe.',
        'Background test: place it on black and on a saturated colour. Fringe layers and leftover white boxes confess immediately.',
        'Size test: a simple logo should be kilobytes, not megabytes. Huge files usually mean embedded pixels or thousands of noise paths.',
        'Use test: open it where it will actually be used (Design Space, your laser software, the website) before you delete the original.',
      ], p: [
        'One thing I won’t pretend: tracing never recovers detail that was not in the pixels. A tracer redraws what it sees; it can’t know the curve the designer originally drew. With a clean, large, flat-colour source the redraw can be excellent. With a tiny, blurry screenshot, the best possible output is a clean version of a blurry idea, and redrawing or finding the original vector is the real fix.',
      ] },
      { h: 'Still not fixed?', p: [
        'If the file is sharp but a white rectangle or pale ring appears on dark backgrounds, that isn’t blur at all. The background got traced, and it needs removing, not sharpening.',
      ], links: [
        ['White box behind your SVG? How to remove a traced background', '/guides/svg-white-box-background/'],
      ] },
    ],
    faq: [
      ['Why is my SVG blurry when I zoom in?', 'Either the file contains an embedded PNG instead of paths, or the trace followed a small, soft source and reproduced its wobble. Open the file in a text editor: a base64 image block means fake SVG; path data means the source or settings need work.'],
      ['Can an SVG lose quality like a PNG?', 'A real vector can’t pixelate, because it stores shapes, not pixels. But a badly traced SVG can look soft through wobbly outlines, fringe layers or over-rounded corners. Different problem, same appearance.'],
      ['Why is my converted SVG bigger than the PNG?', 'Embedded-image SVGs grow by roughly a third from base64 encoding, and over-detailed traces carry thousands of paths. In my test a 4,397-byte PNG became a 5,995-byte wrapped SVG, while the true vector was 229 bytes.'],
      ['Does upscaling the PNG before converting help?', 'Only cosmetically. Upscaling smooths pixels but adds no real edge information, so the tracer still guesses. A larger original file helps; an enlarged copy of a small file mostly doesn’t.'],
      ['How do I get a sharp SVG from a small logo?', 'Try monochrome mode if it’s one colour, keep the colour count at the real palette, lower smoothness until corners hold, and check letter holes at 400% zoom. If it still looks soft, the source has hit its limit and redrawing wins.'],
    ],
    related: [
      ['PNG to SVG converter', '/'],
      ['Logo to SVG converter', '/logo-to-svg-converter/'],
      ['Black and white image to SVG', '/black-and-white-image-to-svg-converter/'],
      ['Tracing a logo to SVG: settings', '/guides/logo-to-svg-settings/'],
      ['How to reduce SVG nodes', '/guides/how-to-reduce-svg-nodes/'],
      ['SVG optimizer', '/svg-optimizer/'],
    ],
  },
  cricut5000: {
    title: 'Cricut Says \'File Too Large\'? The 5,000-Path Limit, Explained',
    desc: 'Design Space rejects SVGs over 5,000 paths. Why traced files blow the limit, how to count paths, and the fix order that saves your design, plus blurry uploads.',
    h1: 'Cricut Says \'File Too Large\'? The 5,000-Path Limit, Explained',
    lead: 'The error message is misleading. "File Too Large. To upload, reduce size, then try again" sounds like your file is too many megabytes, so people resize the design, zip the file, or rename it, and get the same error. Cricut Design Space isn’t measuring bytes or inches. It’s counting paths, and it refuses SVGs with more than 5,000 of them.',
    crumb: 'Cricut 5,000-path limit',
    cta: { label: 'Open the PNG to SVG for Cricut converter', path: '/png-to-svg-for-cricut/' },
    sections: [
      { h: 'Paths, nodes and megabytes are three different numbers', p: [
        'A path is one shape outline in the file: one letter, one speck, one layer piece. A node is a point along an outline; a single complicated path can carry thousands of nodes and still count as one path. File size is just bytes of text. Cricut documents the limit in paths: SVGs are restricted to 5,000 paths, and more than that causes the upload error. That is why a 400 KB file with 8,000 tiny shapes gets rejected while a much larger file with 200 clean shapes uploads without complaint, and why shrinking bytes with a compressor changes nothing.',
        'To feel the numbers, I generated a test file: one clean triangle shape plus thousands of tiny speck paths, the way a noisy trace produces them. With 800 specks the file held 801 paths and 35,127 bytes, uploadable, but already silly. With 5,200 specks it held 5,201 paths and 227,805 bytes, over the limit, even though the visible design never changed. Delete the specks and the same design is 1 path and 122 bytes. The design was never too large. The crumbs were.',
      ], img: { src: '/images/guides/cricut-5000-paths-specks.webp', alt: 'Triangle design buried in thousands of tiny speck paths compared with the same design cleaned to one path', cap: 'Same design, two files: thousands of speck paths versus one clean path.' } },
      { h: 'Where thousands of paths come from', p: [
        'Almost always, an auto-trace. A tracer reads pixels and draws an outline around every region it finds. On a clean flat logo that might be a dozen shapes. On a photo, a textured scan, a watercolour, or a JPG with compression noise, every speck, grain and colour wobble becomes its own shape. Gradients slice into bands, each band a path. Anti-aliased edges grow thin fringe rings. A design that should be 40 shapes arrives as 4,000, and a traced photo can pass 5,000 without trying.',
        'Purchased files have their own version of the problem: alternate colourways, watermark previews and hidden layers stacked behind the design all count toward the total, even the parts you never see. So do duplicated outlines and text converted to thousands of tiny curves. Before simplifying anything, it’s worth opening the file in a vector editor and looking at what is actually in there.',
      ] },
      { h: 'Count your paths before you fix anything', list: [
        'In Inkscape, select all and read the object count in the status bar. That is close to what Design Space counts.',
        'In Illustrator, the Layers panel shows the object list; expand groups to see the real total.',
        'Quick text check: open the SVG in a text editor, search for <path (with the angle bracket, so you don’t count the word path in comments), and read the match count your editor reports. That number is your path count, give or take a few shapes drawn as circles or rectangles.',
        'If the count is far below 5,000 and upload still fails, the problem is something else: an embedded raster image, unsupported features, or a design larger than the mat. Don’t attack a healthy file with aggressive simplification.',
      ] },
      { h: 'The fix order that saves the design', p: [
        'Work on a copy, and go in this order, because each step removes geometry you don’t need before touching geometry you do. First, delete what the job never cuts: hidden layers, alternate versions, off-canvas experiments, duplicates, and specks too small to survive weeding at the finished size. This alone often drops the count by most of its excess without moving a single visible edge. Second, merge overlapping shapes of the same colour into one path, union in Inkscape, unite in Illustrator, because stacked pieces that cut as one shape don’t need separate outlines. Separate pieces of one colour that never touch can be combined into a single compound path instead: select them in Inkscape and use Path > Combine. The pieces stay separate on the mat but count as one path. Grouping is not combining: 5,100 paths inside one group are still 5,100 paths.',
        'Third, if you still have the original PNG, retrace it with cut-friendly settings instead of repairing the noisy file: fewer colours (the number of vinyl colours you’ll actually cut), stronger speck removal, lower detail. A clean retrace lands far under the limit and usually cuts better than the repaired version. Fourth, simplify paths only if nodes are the issue, understand that simplification smooths points inside paths; it doesn’t reduce the path count, which is why it so often changes nothing for this error. Last resort: split the design across two uploads and reassemble on the canvas. Clumsy, but it works when a design genuinely needs the detail.',
      ] },
      { h: 'Blurry Design Space uploads and lost thin lines', p: [
        'A related frustration has been filling craft forums: Design Space removed the old Simple, Moderately Complex and Complex upload choice for raster images. Makers who cut one-colour line art for years, screen-print stencils, iron-on designs, now find uploads coming out soft, with thin lines broken or missing, and only background-removal tools offered in place of the old complexity control. The current cleanup tools are Reduce Colors and Color Tolerance, and on desktop there’s no despeckle or smooth tool to tidy a traced edge.',
        'The reliable way around it’s to stop asking Design Space to trace your artwork. Convert the image to SVG yourself, at the size you’ll cut, and upload the vector: Design Space treats SVG as cut-ready and uses it as designed, with no cleanup pass softening your lines. For one-colour art, a monochrome trace with the threshold set so thin lines stay solid gives you one clean layer. Check the preview at final size, confirm the finest line survives, and do a small test cut on scrap before committing good material.',
      ] },
      { h: 'When the design itself has to change', p: [
        'Some designs should not be layered vinyl at all. Photographs, watercolour textures, gradients and hair-thin detail will fight you at every step: thousands of paths, unweedable pieces, an hour of picking at specks. That is what Print Then Cut is for. And if a file needs to stay above 5,000 paths to look right, no trick makes Design Space accept it, the design itself has to change, or the project has to change format. Knowing that early saves an evening.',
      ] },
      { h: 'Uploads now, but cuts badly?', p: [
        'Getting under the limit is only half the job. Closed paths, layer order, weeding limits and import size decide whether the cut itself succeeds.',
      ], links: [
        ['Preparing an SVG cut file for Cricut and Silhouette', '/guides/cricut-cut-file-prep/'],
      ] },
    ],
    faq: [
      ['Why does Cricut say file too large when my SVG is only 400 KB?', 'Because the limit is 5,000 paths, not bytes. A small file full of tiny shapes fails; a bigger file with few clean shapes passes. Count paths, not megabytes.'],
      ['Does resizing the design smaller fix the error?', 'No. The path count doesn’t change when you scale the design. Reduce the number of shapes: delete specks and hidden layers, merge same-colour pieces, or retrace with fewer colours.'],
      ['Will an SVG compressor fix the 5,000-path error?', 'No. Compressors shrink bytes and round numbers; the path count stays the same. You need fewer shape objects, which comes from cleanup or a cleaner trace.'],
      ['Why did my PNG upload to Design Space come out blurry?', 'Design Space traces raster uploads itself, and since the Simple/Complex choice was removed, one-colour line art often traces soft with broken thin lines. Convert to SVG first and upload the vector, which is used as designed.'],
      ['How many paths should a normal cut file have?', 'A typical decal or layered design is tens to a few hundred paths. If you are in the thousands, the trace captured noise, texture or hidden extras that the blade never needed.'],
    ],
    related: [
      ['PNG to SVG for Cricut converter', '/png-to-svg-for-cricut/'],
      ['Preparing an SVG cut file', '/guides/cricut-cut-file-prep/'],
      ['Layered SVG maker', '/layered-svg-maker/'],
      ['How to reduce SVG nodes', '/guides/how-to-reduce-svg-nodes/'],
      ['Image to stencil generator', '/image-to-stencil-generator/'],
      ['Black and white image to SVG', '/black-and-white-image-to-svg-converter/'],
    ],
  },
  whiteBox: {
    title: 'White Box Behind Your SVG? How to Remove a Traced Background',
    desc: 'Your SVG has a white rectangle behind the artwork. Why opaque backgrounds get traced, how to diagnose the background shape, and how to remove it without losing white details.',
    h1: 'White Box Behind Your SVG? How to Remove a Traced Background',
    lead: 'On a white page your converted SVG looks perfect. Put it on a dark website header, a coloured shirt design or a presentation slide, and there it is: a glaring white rectangle around the artwork. Nothing is broken. The converter did exactly what it was asked. It traced everything in the image, including the background.',
    crumb: 'White box behind SVG',
    cta: { label: 'Open the transparent image to SVG converter', path: '/transparent-image-to-svg-converter/' },
    sections: [
      { h: 'Why the white box appears', p: [
        'A PNG can have a transparent background or an opaque one, and from the outside they often look identical. If the image is a logo on solid white, no transparency at all, the tracer sees a big white region with artwork inside it, and faithfully draws both. The white becomes a full-canvas rectangle shape sitting behind everything else. On white it’s invisible. Everywhere else it’s a box.',
        'The same thing happens in other colours: a logo photographed on a desk, a screenshot with a grey backdrop, artwork on a brand-coloured square. Whatever fills the corners of the image becomes a shape in the SVG unless something tells the tracer to treat it as background. The file size clue is tiny, in a test file I built, the background rectangle added just 47 bytes, which is why the box surprises people: the file looks clean in every way except visually, on the wrong background.',
      ], img: { src: '/images/guides/svg-white-box-background.webp', alt: 'Logo with a traced white background rectangle on a dark page compared with the same logo after background removal, white text preserved', cap: 'Left: background traced as a white rectangle. Right: background removed, white lettering inside the artwork kept.' } },
      { h: 'Diagnose the background shape before deleting', p: [
        'First confirm the box is really a shape and not just your preview. Place the SVG on a dark or saturated background; a traced background shows as a solid rectangle with hard corners, while a transparent file lets the colour through everywhere outside the artwork. A checkerboard preview proves the same thing from the other side: squares visible around the artwork mean transparency, solid white means a shape.',
        'Then open the file in a vector editor and select the suspected rectangle. A true background object spans the full canvas, sits behind everything, and is one flat colour. Hide it temporarily and look at what remains. That hide-and-check step is the whole diagnosis, because the dangerous mistake is deleting every white object in the file: white lettering, highlights, the white of an eye in a mascot, and the holes inside letters are also white shapes, and they are part of the artwork. The background is one specific rectangle, not a colour.',
      ] },
      { h: 'Removing it without losing white details', list: [
        'Best case, reconvert with background removal on: tell the tracer the background colour is empty before it draws anything. Edges are handled during tracing, which is cleaner than surgery afterwards.',
        'Check interior whites after reconverting. If the artwork contains white that touches the background, white text on a badge edge, a pale highlight at the border, background removal may punch holes where they connect. Zoom into those areas before downloading.',
        'If interior whites got eaten, trace without removal and delete only the background rectangle in a free editor. In Inkscape: open the SVG, click the white area outside the artwork once to select the background shape, then check the fill colour shown at the bottom of the window and the selection outline. If the outline spans the whole canvas, press the eye icon in the Layers panel (Layer > Layers) to hide it and confirm the artwork, white lettering included, is still complete. Then unhide it and press Delete. If clicking selects the artwork instead, press Tab to cycle through objects until the full-canvas rectangle is selected.',
        'For cutting machines, always remove the box: a background rectangle is a cut line, and the machine will happily cut a big square around your design or treat the whole thing as one solid block.',
        'Verify on dark and on a mid-tone colour, and at the size it will be used. Fringe rings from the old background edge show up at this step too.',
      ] },
      { h: 'The fake-transparent PNG: checkerboard baked into the image', p: [
        'A cousin of the white box deserves its own warning, because it wastes so much time. Image searches are full of "transparent PNGs" that are actually pictures of a checkerboard: someone screenshotted or saved the preview, so the grey-and-white squares are baked into the pixels. There is no transparency to preserve. Trace it and the checkerboard becomes dozens of little square shapes behind your artwork; place it anywhere and the squares travel with it.',
        'Spot it before converting: zoom into the "transparent" area. Real transparency in an editor shows the checkerboard as a preview pattern that stays fixed while you scroll and zoom; baked-in squares scale with the image and have soft, compressed edges. If you downloaded the file and the squares are in the pixels, find a genuinely transparent source or remove the background as a solid pattern, but know that the artwork edges in such files are usually contaminated with grey, and results will be rough. A clean source beats any cleanup.',
      ] },
      { h: 'Prevent the white box: start transparent', p: [
        'Whenever a transparent version of the artwork exists, use it. Fully transparent pixels produce no shapes, so no background rectangle is ever drawn and the SVG drops onto any colour. If only a white-background version exists, switch on background removal during conversion rather than deleting shapes afterwards, and keep the colour count close to the real palette so near-white edge pixels get absorbed instead of forming a pale fringe ring around the artwork.',
        'That fringe is the white box in miniature: edge pixels that blended artwork colour with white during anti-aliasing, traced as their own near-white shapes. It hides on white pages and glows on dark ones. Fewer colours, background removal, and a dark-background check before downloading catch nearly all of it. For signatures, scans and one-colour line art, monochrome mode sidesteps the whole family of problems: paper becomes empty, ink becomes shapes, and there’s no background to remove.',
      ] },
      { h: 'When the background is actually part of the design', p: [
        'Sometimes the rectangle should stay: a badge, a label, a sticker with a white border, artwork designed on a coloured card. The question is intent. If the shape has rounded corners, a border, or padding that looks designed, it’s probably artwork. If it’s a hard-edged rectangle filling the exact canvas, it’s probably a traced background. And if you are sending the file to someone else, a printer, a client, a marketplace, a transparent version plus a version on white covers both uses and prevents the confused email later.',
      ] },
      { h: 'Still seeing a fringe or halo?', p: [
        'Box gone but a pale outline remains on dark backgrounds? That is edge contamination from the original background, and the fix is colour count, background removal settings, or cleaning the source edge before tracing.',
      ], links: [
        ['Tracing transparent and white-background images without halos', '/guides/transparent-background-tracing/'],
      ] },
    ],
    faq: [
      ['Why does my SVG have a white background after converting?', 'The source PNG had an opaque white background, so the tracer drew it as a rectangle shape. Reconvert with background removal on, or delete the background rectangle in a vector editor.'],
      ['How do I remove the white box without deleting white text?', 'Delete only the full-canvas background rectangle, not every white shape. Hide it first in an editor and check that lettering, highlights and letter holes survive before deleting.'],
      ['My PNG was transparent but the SVG still has a box. Why?', 'The PNG may be fake-transparent, with a checkerboard baked into the pixels, or the converter filled transparency with white. Zoom into the transparent area of the source to check which one you have.'],
      ['Will the white box affect Cricut cutting?', 'Yes. The rectangle is a shape, so the machine treats it as a cut line or one solid block. Always remove traced backgrounds from cut files and verify on a dark preview.'],
      ['What is the pale outline around my artwork on dark backgrounds?', 'A fringe of near-white edge pixels traced as their own shapes, left over from the original white background. Lower the colour count, use background removal, and check on dark before downloading.'],
    ],
    related: [
      ['Transparent image to SVG converter', '/transparent-image-to-svg-converter/'],
      ['Transparent and white-background tracing', '/guides/transparent-background-tracing/'],
      ['Logo to SVG converter', '/logo-to-svg-converter/'],
      ['PNG to SVG converter', '/'],
      ['Image to stencil generator', '/image-to-stencil-generator/'],
      ['Why your SVG is blurry', '/guides/why-svg-blurry-after-conversion/'],
    ],
  },
};
