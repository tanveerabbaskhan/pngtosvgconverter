// Additional English guides, written per page from the search intent rather
// than from a shared template. Same shape as ./en.js.
module.exports = {
  logoSettings: {
    title: 'Tracing a Logo to SVG: Settings That Keep Edges Sharp',
    desc: 'Trace a logo to SVG cleanly: match the real colour count, keep corners sharp, check letter holes, and know when redrawing beats tracing.',
    h1: 'Tracing a logo to SVG: get the settings right first',
    lead: 'A logo is the best case for tracing — flat colour, bold shapes, no gradients — and still the easiest trace to spoil. One slider too far and corners melt, thin strokes fatten, and a two-colour mark quietly grows a dozen grey fringe layers. This guide is about the handful of decisions that decide the result.',
    crumb: 'Logo tracing settings',
    cta: { label: 'Open the logo to SVG converter', path: '/logo-to-svg-converter/' },
    sections: [
      { h: 'Start with the best source you can find', p: [
        'Ask where the PNG came from before you trace it. A logo pulled from a website header might be 300 px wide; the same logo in an old press kit, a PDF, or an email signature attachment could be 2000 px. Tracing follows edges, so every extra pixel is evidence about where a curve really runs. Below roughly 500 px on the long side, expect the tracer to guess at corners and letterforms, and expect to see those guesses when the SVG is used large.',
        'Check the file at 400% zoom before converting. If edges already look soft, stair-stepped or ringed with compression artefacts, the trace will faithfully reproduce that softness as wobbly paths. A slightly blurry source can still work for a small website placement; it will not become a crisp sign or vehicle graphic no matter how you set the sliders.',
      ] },
      { h: 'Set the colour count to the real palette', p: [
        'Count the flat colours in the mark itself, not the shades along its edges. Anti-aliasing blends each colour into the background, so a navy-and-gold logo on white contains dozens of in-between pixels — but only two colours you actually want. Ask for two to four and the tracer assigns those edge pixels to the nearest real colour. Ask for twenty-four and it dutifully builds thin halo shapes out of them, which show up as dirty outlines when the logo sits on a different background.',
      ], table: { cap: 'Colour count starting points for common logo types', cols: ['Logo type', 'Colours to request', 'Watch out for'], rows: [
        ['Single-colour wordmark or icon', '2', 'Grey fringe layers if you ask for more'],
        ['Two or three flat brand colours', '3–5', 'One extra slot absorbs edge blending'],
        ['Flat mark with a shaded fold or ribbon', '6–10', 'Shading bands merging into the main colour'],
        ['Mascot or illustrated logo', '12–20', 'Small facial details disappearing first'],
        ['Gradient or metallic-effect logo', 'Trace will band', 'Consider redrawing with a real SVG gradient'],
      ] } },
      { h: 'Corners: smoothness is a trade, not a quality dial', p: [
        'Smoothness decides how literally the tracer follows the pixel staircase. Too low and straight edges keep a faint tremble, with extra nodes along every line. Too high and the things that make a logo look designed — square terminals, sharp apexes, the notch in a letterform — get rounded into something that looks slightly melted. For most flat marks the useful range is narrow, around 20–35%.',
        'Judge it on the sharpest feature in the artwork, not the average curve. Zoom into a corner that should be a perfect right angle and a curve that should be a clean arc, then move the slider until both hold at once. If no setting satisfies both, the source is probably too small, and more smoothness is only hiding that.',
      ] },
      { h: 'Text becomes outlines, and holes need checking', p: [
        'Any lettering in the PNG is traced as filled shapes. That is fine for a fixed logo — the wordmark scales exactly and needs no font installed — but it is not editable text, and you cannot fix a typo, change a tagline, or extract the font name from it. If the wording will ever change, retype it in a design tool and trace only the symbol.',
        'Then inspect the counters: the enclosed holes in letters like O, A, D, e and a, plus gaps inside icons such as a padlock shackle or a location pin. At low detail settings, or when speck removal is set aggressively, small counters fill in solid. The dots on i and j and full stops in abbreviations are the opposite risk — set speck removal too high and they are deleted as noise. Both errors are easy to miss at preview size and obvious on a printed sign.',
      ] },
      { h: 'Transparent background, white background, or a white box?', list: [
        'Transparent PNG: transparent pixels produce no shapes, so the SVG drops onto any background. This is the version you want whenever it exists.',
        'White background with Remove background on: the white is dropped, but pale parts of the logo itself — light grey text, a white highlight inside the mark — can be dropped with it. Check those areas after tracing.',
        'White background left in: you get a white rectangle behind the artwork. It looks fine on a white page and wrong everywhere else, including on a coloured shirt or a dark website header.',
        'Dark logo, dark background check: place the finished SVG on black and on a mid-tone colour once. Fringe layers and leftover background shapes announce themselves immediately.',
      ] },
      { h: 'When tracing is the wrong tool and redrawing wins', p: [
        'Trace when the artwork is flat, the source is reasonably large, and close-enough geometry is acceptable. Redraw — or pay the original designer for the vector master — when the logo is mostly fine linework, when it contains a gradient or photographic element, when the only source is a tiny favicon-sized image, or when the result must match a trademark exactly. A traced logo is an interpretation of the pixels; for legal, signage and packaging use, that distinction matters.',
        'One practical test: if you find yourself nudging sliders for ten minutes trying to rescue letterforms, the source has already told you its limit. A clean redraw of a simple mark in Figma or Inkscape often takes less time than fighting a bad trace, and it produces a handful of editable paths instead of hundreds.',
      ] },
    ],
    faq: [
      ['How many colours should I use for a two-colour logo?', 'Start with three or four rather than exactly two. The extra slot gives edge-blend pixels somewhere to go without forming their own layer. If a stray shade appears in the result, drop back to two and compare.'],
      ['Why do the corners of my traced logo look rounded?', 'Smoothness is set too high for artwork with sharp geometry, or the source PNG is small enough that its corners were already soft. Lower smoothness first; if corners stay round, find a larger source.'],
      ['Can I edit the text in a traced logo afterwards?', 'No. Letters become outline shapes, so they scale perfectly but cannot be retyped or spell-checked. Retype the wording in your design tool if it needs to stay editable.'],
      ['My logo has a gradient. Will tracing keep it?', 'Not as a gradient. The tracer slices it into flat bands of similar colour, which can look like a deliberate posterised style or like a mistake, depending on the logo. A real gradient has to be rebuilt in a vector editor.'],
      ['Is my logo file uploaded when I convert it?', 'No. Tracing runs in your browser on this site, so the PNG never leaves your device — worth knowing when the artwork is an unreleased brand.'],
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
    h1: 'Preparing an SVG cut file that survives the mat',
    lead: 'A file can look perfect on screen and still fail on the machine: open paths the blade cannot follow, details too fine to weed, layers in the wrong order, a size that changed on import. Cut files have physical rules that screen graphics do not, and most failed cuts are decided before the mat is loaded.',
    crumb: 'Preparing an SVG cut file',
    cta: { label: 'Open the PNG to SVG for Cricut converter', path: '/png-to-svg-for-cricut/' },
    sections: [
      { h: 'Every shape needs a closed path', p: [
        'A cutting blade follows an outline and must return to its starting point, so each piece of vinyl or cardstock needs a closed path. Traced artwork usually provides this, but hand-drawn strokes, hairline outlines and single lines from a sketch trace do not — the software either ignores them, cuts them as a slit, or asks you to convert them to outlines first. If a detail matters, it needs two edges and a filled middle, however thin.',
        'Zoom in on the tightest parts of the design before uploading. Gaps between path ends, doubled outlines sitting almost on top of each other, and self-intersecting loops are where blades hesitate, drag and tear material. Fixing one bad junction in the file is cheaper than re-cutting a whole sheet.',
      ] },
      { h: 'Layers are colours, and colours are separate cuts', p: [
        'On a cutting machine, each colour in the SVG becomes its own layer and its own pass on its own material. That makes colour count a practical decision, not just an aesthetic one: a six-colour design is six cuts, six weedings and six alignments. Traced files are notorious for extra near-identical shades — three reds that differ by a hair — each demanding its own mat. Merge shades that no eye can tell apart before you upload.',
      ], list: [
        'Group or attach pieces that must keep their relative positions, such as the dots over letters in a word, so the software does not rearrange them to save material.',
        'Check layer order for stacked designs: background shapes should be identifiable, because you will assemble from the bottom layer up.',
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
        'Cricut Design Space refuses or chokes on SVGs with more than about 5,000 paths, and files well below that can still be sluggish to open, resize and send. Traced photographs and over-detailed traces blow through the limit easily. The fix is upstream: fewer colours, higher speck removal, lower detail, so the design is built from hundreds of meaningful shapes rather than thousands of crumbs. If a design genuinely needs that much detail, it is probably a print-then-cut project, not a layered vinyl one.',
      ] },
      { h: 'Size in inches or millimetres, then verify after import', p: [
        'Decide the finished physical size first — the width on the shirt, mug or sign — and set it deliberately. SVG files carry their own dimensions, and design software does not always interpret them the way the exporting tool meant, so a design can arrive at a fraction or a multiple of the intended size. After importing, read the size the software reports and resize to your target before cutting; 1 inch is 25.4 mm if you are converting between a pattern and your mat markings.',
        'Remember the material limits too: the cut area is smaller than the mat, and wider than 12 inches means tiling, a larger mat, or a different machine. Scaling a design up also scales its thinnest lines, which sometimes rescues detail that was unweedable at the original size.',
      ] },
      { h: 'Test cut, and the Silhouette Basic exception', p: [
        'Always run a small test cut on scrap of the actual material, ideally including the finest detail in the design, not just a calibration square. Blade pressure, material batch and mat grip all vary, and a two-minute test is the difference between adjusting a setting and wasting a full sheet. Weed the test piece completely — that is where you learn whether the detail survives.',
        'One software exception worth knowing: Silhouette Studio Basic edition does not import SVG files; that arrives with the Designer edition upgrade. On Basic, export the design as DXF instead, which the free edition accepts, accepting that DXF carries no colour layer information — you will separate colours by selecting shapes manually. Cricut Design Space imports SVG directly, so no conversion is needed there.',
      ] },
    ],
    faq: [
      ['Why does Design Space say my SVG is too complex?', 'It most likely exceeds the path limit of about 5,000 paths, usually from an over-detailed trace. Retrace with fewer colours and stronger speck removal, or simplify the paths, then upload again.'],
      ['Why did my design import at the wrong size?', 'SVG dimensions are interpreted differently by different tools. Check the size shown after import and resize to the physical width you want before cutting — never trust that it arrived correct.'],
      ['Do I need SVG or DXF for Silhouette?', 'Silhouette Studio Basic edition cannot import SVG, so use DXF there. Designer edition and above accept SVG with its colour layers intact, which makes multi-colour work much easier.'],
      ['How small can details be before weeding fails?', 'Below about 1 mm, vinyl pieces start tearing or lifting with the waste. Thicken or remove the finest details, or scale the whole design up, and confirm with a test cut on scrap.'],
      ['Can I turn a PNG into a layered cut file here?', 'Yes. The Cricut converter traces each colour as its own layer, ready to upload. Keep the colour count close to the real palette so you are not cutting near-duplicate shades.'],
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
    h1: 'Making an SVG smaller without wrecking it',
    lead: 'An SVG is text, so its size is simply how much text you ship: path coordinates, editor baggage, whitespace. That gives you several independent levers, and they are not interchangeable. Pulling the wrong one either saves almost nothing or quietly deforms the artwork.',
    crumb: 'Making an SVG smaller',
    cta: { label: 'Open the SVG optimizer', path: '/svg-optimizer/' },
    sections: [
      { h: 'First, find out where the bytes actually are', p: [
        'Open the file and look at its proportions before changing anything. A 200 KB SVG might be 190 KB of path data from an over-detailed trace, or 20 KB of paths wrapped in 180 KB of embedded fonts, editor metadata and a base64 raster image someone pasted inside. The first needs retracing or simplification; the second just needs the baggage deleted. Guessing wastes effort and risks the artwork for no gain.',
        'Also check whether the file is really vector at all. An SVG that contains an embedded PNG is a raster image in a trench coat: it will not scale cleanly and no optimizer setting will fix that. The honest move is to trace it properly or serve the raster directly.',
      ] },
      { h: 'Node reduction: the biggest lever, the only risky one', p: [
        'Every node is a pair of coordinates in the file, so path data shrinks roughly in proportion to node count. For traced artwork, the cleanest reduction happens at trace time — fewer colours, lower detail, stronger speck removal — because the tracer then builds simpler shapes from the start. For an SVG you already have, path simplification removes nodes that barely affect the curve.',
        'This is also the only lever that can visibly change the artwork. Simplify too aggressively and curves facet, corners round, and thin features collapse or merge. Work on a copy, compare at the largest size the graphic will actually be displayed, and stop while the two versions are still indistinguishable at that size — not at 800% zoom, where nobody will ever see it.',
      ] },
      { h: 'Precision rounding: free size, almost always', p: [
        'Design tools love coordinates like 123.456789. On a screen, the third decimal place of a pixel is meaningless, and even for print, two decimal places are generous. Rounding path numbers to one or two decimals commonly cuts path data by a third or more with zero visible change, because you are deleting digits, not shapes. The exception is very small viewBox artwork — an icon drawn on a 16-unit grid — where rounding to whole numbers would move points by a visible fraction. Match the precision to the grid: small canvas, keep more decimals.',
      ] },
      { h: 'Metadata, hidden layers and other dead weight', list: [
        'Editor metadata: Inkscape, Illustrator and Figma exports carry comments, layer names, document settings and sometimes entire unused definitions. None of it renders.',
        'Hidden layers and display:none shapes: invisible in the browser, fully present in the download. Delete them rather than hiding them.',
        'Empty groups and nested wrappers: each group tag is small, but traced files can carry thousands.',
        'Unused gradients, filters and symbols in defs: definitions nothing references still travel with the file.',
        'Long IDs and class names: id="Layer_1_copy_47_final" repeated across a file adds up; short or removed IDs save real bytes in big files.',
      ] },
      { h: 'Minify, optimize or compress?', table: { cap: 'What each cleanup approach actually does', cols: ['Approach', 'Changes the artwork?', 'Typical saving', 'Use it when'], rows: [
        ['Minify', 'No — whitespace, comments, formatting only', 'Small to moderate', 'Hand-written or lightly exported SVGs'],
        ['Optimize', 'No, if settings are sane — cleanup plus precision', 'Moderate to large', 'Any SVG going on a website'],
        ['Compress (aggressive)', 'Possibly — hard rounding, path rewriting', 'Largest', 'Icons and logos where every byte counts'],
        ['Retrace the source', 'Rebuilds it simpler from scratch', 'Largest for bad traces', 'The trace itself was over-detailed'],
      ] } },
      { h: 'Gzip and Brotli change the maths — and sometimes raster wins', p: [
        'Web servers compress text before sending it, and SVG text compresses extremely well — often to a quarter or less of its file size, because coordinates and repeated commands are predictable. Brotli typically beats gzip by a further margin on the same file. Two consequences follow. First, the size that matters for visitors is the transferred size, so check that in your browser dev tools rather than obsessing over the file on disk. Second, minification still helps, but its win shrinks after compression, since the compressor was already removing much of that redundancy. Node reduction keeps its full value either way: fewer coordinates is fewer coordinates, compressed or not. Make sure compression is actually enabled for SVG on your server or CDN; it usually is by default, but a misconfigured mime type can leave SVGs travelling uncompressed while everything else shrinks.',
        'And sometimes the honest answer is a raster file. If the artwork is photographic, full of gradients, or traced into tens of thousands of paths, a well-compressed WebP or PNG at the display size will often be smaller and look better. SVG wins when shapes are few and scaling matters: logos, icons, diagrams, flat illustration. Forcing a photo into SVG to chase a format preference produces a bigger file that renders slower. Compare transferred sizes at the real display dimensions and let the numbers decide.',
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
    title: 'Tracing Transparent and White-Background Images to SVG',
    desc: 'Trace transparent or white-background images without halos: how alpha is handled, fringe fixes, mono mode for signatures, and shadow problems.',
    h1: 'Transparent and white backgrounds: tracing without the halo',
    lead: 'Backgrounds cause more disappointing traces than the artwork itself. A white box sneaks into the SVG, a pale fringe outlines every shape, or a soft shadow turns into grey blobs. The fix depends on what kind of background your image actually has — and they are not all the same problem.',
    crumb: 'Transparent backgrounds',
    cta: { label: 'Open the transparent image to SVG converter', path: '/transparent-image-to-svg-converter/' },
    sections: [
      { h: 'How transparency is handled in a trace', p: [
        'A transparent PNG stores an alpha value per pixel: fully see-through, fully solid, or somewhere between. When tracing, fully transparent pixels simply produce no shapes, so the SVG keeps an empty, see-through background that works on any colour. That is the clean case, and if your source has real transparency, most background problems never happen.',
        'The in-between pixels are where it gets interesting. Anti-aliased edges blend the artwork colour with transparency, so edge pixels are semi-transparent versions of the shape colour. A tracer must decide which side of the boundary they belong to. Handled well, you get a smooth edge; handled badly, a fringe. This is also why a transparent PNG that looks perfect on a checkerboard can still trace with a faint outline.',
      ] },
      { h: 'Halos and fringes: where the pale outline comes from', p: [
        'The classic halo is a thin light outline around dark artwork, and it usually means the source was cut out from a white background at some point. The edge pixels still carry white mixed into them, and the tracer, asked for enough colours, builds a real shape out of that near-white ring. On a white page you never see it; on a dark header or a coloured shirt it glows.',
      ], list: [
        'Reduce the colour count so near-white edge shades get absorbed into the artwork or the background instead of forming their own layer.',
        'If the source has a white background, use Remove background rather than tracing the white as a shape and deleting it later — the edge handling is cleaner.',
        'Check the result on a dark background and a saturated colour before downloading. Fringes hide on white and confess everywhere else.',
        'If the fringe survives everything, the source edge itself is contaminated; a slightly tighter crop of the artwork, or a better original, beats more slider work.',
      ] },
      { h: 'White backgrounds and the Remove background switch', p: [
        'Many logos and product images arrive on solid white with no transparency at all. Remove background tells the tracer to treat white as empty instead of as a colour. It works well when the artwork contains no white of its own. It bites when it does: white text on a coloured badge, highlights inside an icon, the white of an eye in a mascot — those areas can be punched out as holes, because the tracer cannot tell background white from artwork white when they touch.',
        'After tracing with background removal, inspect exactly those pale areas, plus anywhere the artwork nearly touches the image edge. If interior whites were eaten, trace again without removal and delete the background rectangle manually in an editor, or find a transparent version of the source.',
      ] },
      { h: 'Mono mode for signatures, scans and line art', p: [
        'Signatures, handwriting, stamps and scanned line art are really one colour of ink on paper, and they trace best when you say so. Mono mode reduces the image to ink-or-nothing using a threshold: pixels darker than the cutoff become shapes, lighter ones become background. Paper texture, scanner shading and show-through from the other side of the page fall away instead of becoming grey speck paths.',
        'The threshold is the whole game. Too low and faint pen strokes break into dashes; too high and paper grain joins the artwork while letter counters fill in. Move it slowly and watch the thinnest stroke and the tightest loop in the signature — both should survive at the same setting. A transparent result is the norm here, which is what you want for placing a signature over a document.',
      ] },
      { h: 'The checkerboard check, and its limits', p: [
        'Previewing on a checkerboard pattern is the standard way to see transparency, and it is worth doing: leftover background rectangles, stray specks and semi-transparent smudges all show against the squares. But the checkerboard only proves the background is empty — it says nothing about edge quality. Follow it with the dark-background check for fringes, and a zoom into the finest detail to confirm nothing filled in or vanished.',
      ] },
      { h: 'Semi-transparent shadows: the honest problem case', p: [
        'Drop shadows, glows and soft reflections are semi-transparent gradients, and vector tracing has no graceful answer for them. The tracer slices the shadow into flat grey or black bands, usually with hard edges where the original faded out, and those bands sit in the SVG as solid shapes that look wrong on any background except the original. There is no setting that turns a soft shadow into a soft shadow.',
        'Your realistic options: remove the shadow before tracing and re-add one in your design tool or with CSS, where it stays soft and adjustable; keep the image as a transparent PNG if the shadow is essential; or accept a flat, hard-edged shadow as a deliberate style. For logos and icons, the first option is almost always right — shadows belong to the layout, not the artwork.',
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
    title: 'Converting Photos to Vector: What Actually Happens',
    desc: 'Photo-to-vector tracing, honestly: posterized bands, colour counts, gradient limits, file-size blowup, and when keeping the photo is smarter.',
    h1: 'Converting a photo to vector: the honest version',
    lead: 'Photo-to-vector tools work, but not in the way the phrase suggests. They do not turn a photograph into a scalable photograph. They redraw it as flat colour shapes — sometimes a striking poster style, sometimes a muddy mess — and knowing which outcome you are buying saves a lot of slider time.',
    crumb: 'Photo to vector limits',
    cta: { label: 'Open the photo to vector converter', path: '/photo-to-vector-converter/' },
    sections: [
      { h: 'Why photographs resist tracing', p: [
        'A photograph is continuous tone: skin shading, sky gradients, out-of-focus backgrounds, thousands of colours changing pixel by pixel. A vector file stores flat regions with hard boundaries. Tracing a photo therefore means deciding where one flat region ends and the next begins in an image that has no such boundaries. Every result is a simplification, and the only question is whether the simplification looks intentional.',
        'This is also why traced photos never become truly resolution-independent in the way a logo does. The shapes scale, but the detail was discarded at trace time. Enlarging a traced photo gives you bigger flat bands, not a sharper photograph.',
      ] },
      { h: 'Posterization and banding are the same thing', p: [
        'When a gradient is forced into a handful of flat colours, it breaks into visible steps called bands. In a sky or a studio backdrop, banding reads as a printing error. Across a whole image with a deliberate palette, the same effect is posterization — the screen-print, pop-art look — and it can be genuinely attractive. The difference is intent and consistency: bands that follow the forms of the subject look designed; bands that slice across a face at random do not.',
        'Faces are the hardest test. Skin is a subtle gradient with almost no hard edges, so banding lands as contour lines across cheeks and foreheads, and small colour shifts around eyes and lips get exaggerated. Portraits traced at low colour counts often look sunburned or bruised. If the photo is a person and the result must flatter them, tracing is usually the wrong process.',
      ] },
      { h: 'Colour count: the dial that decides everything', table: { cap: 'What different colour counts do to a traced photo', cols: ['Colours', 'Result looks like', 'File behaviour'], rows: [
        ['4–8', 'Bold poster or stencil art; detail mostly gone', 'Small file, cuts and prints easily'],
        ['12–24', 'Illustration style; subject clearly readable', 'Moderate size; good for merch and posters'],
        ['32–48', 'Detailed posterised photo; banding still visible', 'Large file, many thousands of paths'],
        ['64+', 'Closer to the photo, still visibly banded', 'Very large; slower to render and edit'],
      ] }, p: [
        'Notice the trap at the top end: chasing photographic fidelity with more colours buys diminishing resemblance at rapidly growing file size, and the banding never fully leaves because flat regions are all a trace can make. The sweet spot for most creative uses is the illustration range, where the result stops pretending to be a photo and starts looking like artwork.',
      ] },
      { h: 'Gradients, texture and detail that will not survive', list: [
        'Smooth gradients — skies, walls, studio backdrops — band first and worst, because there is no texture to hide the steps.',
        'Fine texture — hair strands, foliage, fabric weave, gravel — collapses into noise shapes or vanishes, depending on speck removal.',
        'Small text and logos inside the photo become unreadable blobs; tracing never sharpens lettering.',
        'Shallow depth of field turns into arbitrary flat shapes where the blur used to guide the eye.',
        'Specular highlights and reflections become hard white cutouts, which can look graphic or broken depending on the subject.',
      ] },
      { h: 'The file-size blowup, in plain terms', p: [
        'Each colour region in the trace is path data, and a detailed photo trace contains thousands of regions. It is entirely normal for the SVG to be several times larger than the JPG it came from — megabytes where the photo was hundreds of kilobytes — while looking less like the subject. That file is also slow for browsers to render and painful to edit, with far too many paths for cutting machines.',
        'Before committing to a traced photo for a website, compare honestly: the transferred size of the SVG against a WebP or JPG sized for the actual display dimensions. The raster wins that comparison for photographic content almost every time, and it keeps the gradients too.',
      ] },
      { h: 'Trace like you mean it, or keep the photo', p: [
        'Plenty of good uses exist: poster art, T-shirt graphics, stickers, album covers, a consistent illustrated style across a set of images. For those, lean into the simplification. Choose a photo with strong shapes, clear subject separation and good contrast — backlit silhouettes and bold landscapes trace far better than busy group shots. Use a moderate colour count, raise speck removal so texture noise does not become confetti, and increase smoothness so region boundaries flow instead of trembling. Judge the result at the size it will be seen, not zoomed in: a trace that looks rough at 400% can look deliberate and clean on a poster across the room. And because processing happens in your browser here, experimenting with several photos and settings costs nothing and uploads nothing.',
        'When the photo must stay a photo, the alternatives are better than any trace setting:',
      ], list: [
        'Keep the raster: serve JPG or WebP at the display size, with a larger version for high-density screens. This is what photographs on the web are for.',
        'Need it bigger for print? Start from the highest-resolution original you have; upscaling software can help modestly, tracing cannot add photographic detail.',
        'Need a cut file or stencil from a photo? Trace at a low colour count on purpose and design around bold shapes, rather than fighting for detail the blade cannot cut.',
        'Need an illustration of the subject? A trace in the 12–24 colour range is a starting point an illustrator — or you, in a vector editor — can clean up, which is faster than drawing from zero.',
      ] },
    ],
    faq: [
      ['Can a photo be converted to a true vector?', 'It can be traced into vector shapes, but the result is a flat-colour interpretation, not a scalable photograph. Gradients band, fine detail is discarded, and enlarging shows bigger bands rather than more detail.'],
      ['Why does my traced photo have stripes across the sky?', 'That is banding: a smooth gradient forced into a few flat colours. More colours make the bands thinner but never remove them. A photo with texture or a busier sky hides the effect better.'],
      ['How many colours should I use for a photo trace?', 'For a poster or illustration look, 12–24. Below that you get stencil art; above 32 the file grows fast while still looking banded. Match the count to the style you actually want.'],
      ['Why is the SVG larger than the original photo?', 'Thousands of traced regions mean thousands of paths, each stored as text coordinates. Photographic detail is exactly what raster compression handles well and vector shapes handle badly.'],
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
};
