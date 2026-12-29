// Presentation layer for English guides (competitor best practices, 2026-12-30):
// short-answer boxes, symptom tables, checklist endings, sources footers.
// Content restates what each article already says; no new claims.
const CRICUT_UPLOAD = ['Cricut Help: How to upload images into Design Space (5,000-path limit)', 'https://help.cricut.com/hc/en-us/articles/360009556313-How-to-upload-images-into-Design-Space?page=1'];
const SILHOUETTE = ['Silhouette America: Silhouette Studio software and editions', 'https://www.silhouetteamerica.com/software'];
const INKSCAPE = ['Inkscape: Avoid performance issues (Path > Simplify and the simplification threshold)', 'https://inkscape.org/learn/tutorials/avoid-performance-issues/'];
const MICROSOFT_SVG = ['Microsoft Support: Edit SVG images in Microsoft 365', 'https://support.microsoft.com/en-us/office/graphics-visuals/edit-svg-images-in-microsoft-365'];

module.exports = {
  convert: {
    shortAnswer: [
      'Flat artwork (logo, icon, line art): pick the matching preset, set the colour count to the real palette, and trace.',
      'Photo or soft gradient: it will posterise into bands. Convert only if you want that poster look, otherwise keep the PNG.',
      'Messy result? It is almost always too many colours, too much smoothness, or a source that was too small.',
    ],
    checklist: [
      'Source is the largest version you have, with a transparent background if one exists',
      'Colour count matches the real palette, not the maximum',
      'Corners sharp at 200 to 400% zoom, letter holes (O, A, e) empty',
      'Node count in the hundreds for a logo, not the thousands',
      'Downloaded SVG opened once in the tool you will actually use it in',
    ],
  },
  compare: {
    shortAnswer: [
      'Drawn artwork (logo, icon, diagram) that must scale: SVG.',
      'Photograph, screenshot, or soft gradient: PNG.',
      'A place that refuses SVG (email, some social uploads): export a PNG at the sizes in this guide.',
    ],
    checklist: [
      'Image is drawn shapes, not a photograph, before choosing SVG',
      'File will be shown at more than one size, or edited by colour',
      'PNG export is at least twice the display size where SVG is not accepted',
      'Traced SVG checked for a hidden background rectangle before shipping',
    ],
  },
  nodes: {
    shortAnswer: [
      'You still have the source image: retrace with fewer colours and lower detail. That removes the most nodes with the least damage.',
      'You only have the SVG: simplify the paths (Inkscape Path > Simplify, once, then check), then round the numbers.',
      'Cricut refusing the file? That is a path count problem, not a node problem. See the 5,000-path guide.',
    ],
    symptom: { cap: 'Node problems and the right lever for each', cols: ['What you see', 'Likely cause', 'The fix'], rows: [
      ['Tens of thousands of nodes in a simple logo', 'Traced with far more colours than the artwork has', 'Retrace at the real colour count'],
      ['Every curve is a chain of tiny straight segments', 'Detail set too high, or a noisy source', 'Simplify once, check corners, repeat only if needed'],
      ['File is heavy but shapes look clean', 'Long decimal coordinates and editor baggage', 'Round precision and delete dead weight'],
      ['Cricut says File Too Large', 'More than 5,000 paths, a different number', 'Count and reduce paths, not nodes'],
    ] },
    checklist: [
      'Worked on a copy, original file kept untouched',
      'Corners still sharp and letter holes still open after simplifying',
      'Small details (dots, full stops) still present',
      'Node count and file size both lower than before',
      'File opened in the target tool or machine software before relying on it',
    ],
    sources: [INKSCAPE, CRICUT_UPLOAD],
  },
  logoSettings: {
    shortAnswer: [
      'Two or three flat colours: request that many colours, keep smoothness low (around 20 to 30%), and check the letter holes.',
      'Gradient logo: trace the shapes, then rebuild the gradient in an editor. A tracer turns gradients into bands.',
      'Tiny or blurry source: tracing cannot invent detail. Redrawing beats slider time.',
    ],
    checklist: [
      'Largest source version used, transparent if available',
      'Colour count equals the real palette, no grey fringe layers',
      'Corners sharp, thin strokes not fattened',
      'Counters and dots (O, A, e, i) checked at high zoom',
      'No white box when the logo sits on a dark background',
    ],
  },
  cricutPrep: {
    shortAnswer: [
      'Every shape a closed path, one colour per layer, details big enough to weed, size verified after import.',
      'Iron-on vinyl: mirror the design before cutting.',
      'Silhouette Studio Basic: it cannot open SVG. Use the DXF version instead.',
    ],
    checklist: [
      'All paths closed, no stray specks or hidden layers',
      'Layers match colours, attach or weld used on purpose',
      'Smallest detail big enough to weed, weeding box added for fine work',
      'Path count under 5,000 for Design Space',
      'Size checked in inches or millimetres after import',
      'Iron-on designs mirrored',
      'Test cut done on scrap before the real material',
    ],
    sources: [CRICUT_UPLOAD, SILHOUETTE],
  },
  fileSize: {
    shortAnswer: [
      'First find where the bytes are. Usually it is nodes, then editor baggage, then whitespace, in that order.',
      'Minify alone saves little. Optimizing (removing dead weight) and reducing nodes save the real weight.',
      'On the web, gzip or Brotli does the final squeeze. Check the transferred size, not just the file size.',
    ],
    checklist: [
      'Biggest byte source identified before changing anything',
      'Metadata, hidden layers and unused definitions removed',
      'Precision rounded, icon grids checked after rounding',
      'Artwork compared before and after at high zoom',
      'Transferred (gzipped) size checked in the browser Network tab',
    ],
  },
  transparent: {
    shortAnswer: [
      'Pale outline around every shape: that is a halo from anti-aliased edge pixels. Reduce colours or defringe the source.',
      'Solid white rectangle: the background was traced as a shape. That is the white-box guide, linked below.',
      'Signature or scan: use mono mode and set the threshold for your source using the table in this guide.',
    ],
    symptom: { cap: 'Background symptoms and what each one means', cols: ['What you see', 'Likely cause', 'The fix'], rows: [
      ['White rectangle behind the artwork', 'Opaque background traced as a shape', 'Remove the background shape, or start from a transparent PNG'],
      ['Pale fringe outlining every shape', 'Anti-aliased edge pixels traced as their own colour', 'Fewer colours, or contract and defringe the source edge'],
      ['Checkerboard inside the artwork', 'Fake-transparent PNG, checkerboard baked into the pixels', 'Get a genuinely transparent source, or remove the pattern first'],
      ['Grey blobs where a shadow was', 'Semi-transparent shadow forced into flat shapes', 'Drop the shadow before tracing, add it back in the editor'],
      ['Thin signature strokes broken or fattened', 'Mono threshold wrong for the source', 'Adjust threshold using the starting points table'],
    ] },
    checklist: [
      'Result checked on dark, light and checkerboard backgrounds',
      'No white rectangle and no pale fringe at 200% zoom',
      'White details inside the artwork still present',
      'Signature strokes continuous, loops still open',
      'Shadow handled on purpose, not traced by accident',
    ],
  },
  photoLimits: {
    shortAnswer: [
      'A traced photo becomes flat colour bands, never a scalable photograph.',
      'Few colours: bold poster look, small file. Many colours: muddy detail and a file bigger than the photo.',
      'If it must stay photographic, keep the photo. That is not a settings failure.',
    ],
    checklist: [
      'Poster style is actually the look you want',
      'Colour count chosen from the measured table, not the maximum',
      'File size compared against the original photo',
      'Faces, hair and texture checked for banding you cannot accept',
      'Kept the photo instead where the trace adds nothing',
    ],
  },
  blurrySvg: {
    shortAnswer: [
      'Soft at every size: the SVG probably wraps an embedded PNG. Open it in a text editor and check.',
      'Sharp shapes but melted corners: over-smoothing during the trace. Retrace with less smoothness.',
      'Sharp in the browser, blurry in PowerPoint or print: the file is fine, the export or insert route is rasterising it.',
    ],
    symptomFromSection: 'Diagnosis checklist: which blur do you have?',
    checklist: [
      'Text-editor check done: real paths, no embedded PNG',
      'Source PNG was large and clean enough to trace',
      'Corners checked at 400% zoom after retracing',
      'PowerPoint or print route tested with the SVG itself inserted',
      'Print export sized in pixels: inches times 300',
    ],
    sources: [MICROSOFT_SVG],
  },
  cricut5000: {
    shortAnswer: [
      '"File Too Large" on upload: Design Space counts paths, and the limit is 5,000. It is not about megabytes.',
      'Design bigger than the mat, or a huge artboard: that is a dimensions problem. Resize on the canvas.',
      'Upload worked but the design is blurry or thin lines vanished: that is the upload route, covered near the end of this guide.',
    ],
    symptom: { cap: 'Three look-alike Design Space problems', cols: ['What you see', 'The actual problem', 'The fix'], rows: [
      ['"File Too Large" refused at upload', 'More than 5,000 paths in the SVG', 'Count paths, delete specks and hidden extras, combine same-colour paths'],
      ['Design measures bigger than the mat', 'Physical dimensions, not path count', 'Resize the design on the canvas'],
      ['Small design still called too large', 'Huge page or artboard size inside the file', 'Shrink the document page to the artwork and re-upload'],
      ['Uploads, but soft with thin lines missing', 'Raster upload route instead of a vector', 'Upload the SVG itself so Design Space keeps the paths'],
    ] },
    checklist: [
      'Path count measured, not guessed from file size',
      'Backup copy saved before deleting or combining anything',
      'Specks, hidden layers and duplicate colourways removed',
      'Same-colour pieces combined where they cut as one',
      'Path count under 5,000 and design still complete',
      'Size verified on the canvas after upload',
    ],
    sources: [CRICUT_UPLOAD],
  },
  whiteBox: {
    shortAnswer: [
      'White rectangle on dark backgrounds: the opaque background was traced as one shape. Delete that shape.',
      'White lettering inside the artwork: hide the background shape first and check before deleting, so you do not lose it.',
      'Checkerboard showing through: the source PNG was fake-transparent. No setting fixes baked-in pixels.',
    ],
    symptom: { cap: 'White-box symptoms and the right move', cols: ['What you see', 'Likely cause', 'The fix'], rows: [
      ['Solid white rectangle around everything', 'Opaque background traced as a shape', 'Select the background shape, hide to verify, then delete'],
      ['White letters vanish with the box', 'Lettering and background are the same colour', 'Hide first, check what survives, keep or rebuild the lettering'],
      ['Checkerboard pattern inside the design', 'Fake-transparent PNG source', 'Replace the source with a genuinely transparent file'],
      ['Thin pale outline instead of a box', 'Halo from edge pixels, a different problem', 'See the transparent-background guide for defringe steps'],
    ] },
    checklist: [
      'Background shape identified as one specific rectangle',
      'Hide-and-check done before deleting anything',
      'White details inside the artwork still present',
      'Result tested on dark, colour and checkerboard backgrounds',
      'Next trace starts from a transparent source',
    ],
  },
};

// Missed-items additions (2026-12-30, from guide-ai-overview-analysis.md):
// definition lines, extra sections, extra FAQs and symptom rows for all 11
// guides. Merged in page-model.js guideData(); other locales untouched.
Object.assign(module.exports.fileSize, {
  definition: 'An SVG file is XML text, so its size is mostly path data: every node and every decimal place is characters you ship to the browser.',
  extraSections: [
    { h: 'SVGO: the optimizer the pros actually run', p: [
      'SVGO is the standard open-source SVG optimizer, and it is what most build tools run under the hood. If you have Node.js, one command does it: npx svgo your-file.svg. It strips metadata, comments, editor namespaces and dead defs, rounds coordinates, and collapses redundant groups. Add --multipass and it repeats until the file stops shrinking, which catches leftovers the first pass exposes.',
      'The settings that matter live in a small config file, svgo.config.js. floatPrecision controls decimal places (2 is a sane default for traced art, 1 for simple icons). cleanupIds shortens or removes id attributes, which is safe only if nothing references them. removeViewBox is the dangerous one, covered below. In a build pipeline the same engine appears as a Vite, webpack or gulp plugin, so the optimization happens on every deploy instead of when someone remembers.',
      'Two warnings before you run any optimizer, SVGO included. Keep the viewBox: it is the coordinate system that lets the SVG scale, and removing it can make the file render at the wrong size or not scale at all. SVGO leaves it alone in recent versions unless you turn removeViewBox on, so leave that plugin off. And protect ids and classes your CSS, JavaScript or animation targets. An optimizer that renames id="logo-dot" breaks the hover effect that referenced it, silently. If the SVG is animated or scripted, turn cleanupIds off or list the ids to keep.',
    ], list: [
      'Export settings help before SVGO ever runs: Illustrator decimal places at 1 or 2, Figma with the id attribute off unless you need it, Inkscape saved as Plain SVG rather than Inkscape SVG so editor data never ships.',
      'WordPress blocks SVG uploads by default because an SVG can carry script. Use a sanitizer plugin such as Safe SVG, or upload through your theme files. Never disable the block for untrusted users.',
      'Accessibility survives optimization if you add it back: a title element inside the SVG plus role="img" and aria-label on the tag, so screen readers announce the graphic instead of silence.',
      'Icons used more than once belong in a sprite: define each once as a symbol, then reference it with use. One download, every instance reuses the same paths.',
      'Cache headers finish the job. An SVG logo that never changes can carry a long max-age with a versioned filename, so returning visitors download zero bytes for it.',
    ] },
  ],
  extraFaq: [
    ['How much smaller do SVG files get after optimizing?', 'It depends where the bytes were. Editor exports with metadata and six-decimal coordinates often drop by a third to a half, as the worked example above shows: 17,554 bytes became 10,089. A file that is mostly nodes barely moves until you simplify the paths themselves.'],
    ['Should I remove the viewBox to save space?', 'No. The viewBox is a few dozen bytes and it is what makes the SVG scale to its container. Removing it is the classic optimizer breakage: the file still opens, but sizing goes wrong on the page.'],
    ['Is it safe to upload SVG files to WordPress?', 'Only sanitized ones. An SVG is XML and can contain script, which is why WordPress blocks the format by default. A plugin such as Safe SVG strips the dangerous parts on upload. Your own traced logos are low risk, user-submitted SVGs are not.'],
  ],
});
Object.assign(module.exports.convert, {
  definition: 'Converting PNG to SVG means tracing: software reads the flat colour regions in the pixels and redraws them as vector paths. It is a redraw, not a format swap.',
  extraSections: [
    { h: 'Four ways to convert, and when each one wins', p: [
      'An online converter is not the only route, and for some artwork it is not the best one. The honest comparison: what each method costs, how much control you get, and where it falls down.',
    ], table: { cap: 'PNG to SVG methods compared', cols: ['Method', 'Cost', 'Control', 'Best for', 'Limits'], rows: [
      ['Online converter (this site)', 'Free, in your browser', 'Presets plus colour, detail and smoothness sliders', 'Logos, icons, line art, quick jobs', 'No node-level editing afterwards'],
      ['Inkscape Trace Bitmap', 'Free desktop app', 'Full: threshold, speckles, smoothing, node editing after', 'Signatures, scans, artwork you will refine by hand', 'Slower, steeper learning curve'],
      ['Illustrator Image Trace', 'Paid Creative Cloud', 'Full, inside a pro vector editor', 'Brand work already in Illustrator, print output', 'Subscription cost, trace can still be messy'],
      ['Hand redraw with the pen tool', 'Your time', 'Total, every node placed by you', 'Simple logos, lettering, anything that must be exact', 'Slow, needs vector skill'],
    ] }, p2: [
      'Inkscape Trace Bitmap is built on the Potrace tracing engine, the same family of algorithm most converters use, so the difference is control after the trace, not magic during it. Hand redraw sounds extreme until the artwork is a five-letter wordmark: twenty minutes with the pen tool beats an hour of slider nudging, and the file is a fraction of the size.',
      'One check whichever method you use: a real conversion contains paths. Open the SVG in a text editor and search for path. If you find an image element with a long base64 string instead, the PNG was wrapped, not traced, and it will blur exactly like the original. Renaming a .png file to .svg does the same nothing. Some design tools export that wrapper when the artwork contains effects they cannot express as paths.',
      'SVG is also not always the file you actually need. Printers often ask for EPS or PDF. Laser cutters and Silhouette Basic edition want DXF. Embroidery machines want DST or PES, which is a different conversion entirely, digitizing, not tracing. Convert to SVG first for editing, then export the delivery format from your vector editor.',
    ] },
  ],
  extraFaq: [
    ['Can I just rename a .png file to .svg?', 'No. The file is still pixels with a new name, and most tools will refuse it or show it blurry. A real SVG contains path data, which only tracing or redrawing creates.'],
    ['What is the best free way to convert PNG to SVG?', 'For flat artwork, a browser converter like this one or Inkscape Trace Bitmap, both free. The converter is faster, Inkscape gives node-level control afterwards. Neither makes photographs truly vector, because that is not possible.'],
    ['Does converting improve a blurry picture?', 'No. Tracing redraws the shapes it can see, so a blurry source gives smooth but simplified shapes, and small text under roughly 10 pixels usually melts. Start from the largest, sharpest version you have.'],
  ],
});
Object.assign(module.exports.blurrySvg, {
  definition: 'A true SVG cannot blur from scaling, because it stores shapes, not pixels. If yours looks soft, something inside the file or the viewer is rasterising it.',
  extraSections: [
    { h: 'Fifth suspect: the vector is real, but the file softens itself', p: [
      'Two file-level causes hide inside otherwise genuine SVGs. The first is a missing viewBox with fixed width and height attributes. The shapes are vector, but the file declares one pixel size, and some tools stretch that fixed canvas instead of rescaling the drawing. The fix is a viewBox matching the artwork bounds and no hard-coded width and height, or values in percentages, so the SVG can render at whatever size the page asks for.',
      'The second is raster filters. Effects such as feGaussianBlur, and drop shadows built from it, are computed on a pixel grid at render size. A logo with a soft shadow filter can look fuzzy at large sizes even though every path is crisp, and the shadow region is often where the softness shows. Remove the filter, or replace the shadow with a flat offset shape, and the same file turns sharp.',
      'The twin symptom is jagged, not blurry: curves built from straight segments, thin lines eaten away, colour bands where a gradient was. That is over-aggressive tracing, a corner threshold set too high, speckle removal swallowing thin strokes, or too few colours for the artwork. The cure is the opposite of the blur cure: retrace with more detail and gentler cleanup.',
      'Finally, check the viewer before you blame the file. Chat apps, thumbnail grids and some editor canvases show a raster preview at a fixed resolution. Open the SVG directly in a browser tab and zoom to 400%. If it is crisp there, the file is fine and the preview was lying. The same trap in reverse: exporting the SVG back to a small PNG and enlarging that PNG brings the blur straight back, because you are back to pixels.',
    ] },
  ],
  extraSymptomRows: [
    ['Soft only around shadows or glows', 'Raster filter such as feGaussianBlur inside the SVG', 'Remove the filter or rebuild the shadow as a flat shape'],
    ['Sharp in a browser tab, soft in chat or thumbnails', 'Viewer showing a raster preview', 'Trust the browser test at 400% zoom, the file is fine'],
    ['Jagged curves, thin lines missing', 'Over-aggressive trace settings, the opposite problem', 'Retrace with more detail, gentler speckle removal'],
  ],
  extraFaq: [
    ['Can an SVG file be blurry?', 'A pure vector SVG cannot blur from scaling. It looks blurry when it secretly contains a PNG, when raster filters soften parts of it, or when the viewer shows a low-resolution preview. Each cause has a different fix, which is why diagnosis comes first.'],
    ['Why are my curves made of straight lines?', 'The trace simplified too hard, so curves became polygon segments. Retrace with higher detail and lower smoothness, and check the result at 200 to 400% zoom before downloading.'],
    ['How do I make a converted SVG sharper?', 'Start from a larger source, match the colour count to the real palette, keep smoothness low on logos, and confirm the output contains paths rather than an embedded image. Sharpness is decided at trace time, not afterwards.'],
  ],
});
Object.assign(module.exports.cricut5000, {
  definition: 'Cricut Design Space accepts at most 5,000 paths in one uploaded SVG. A path is one drawable shape, and the count is about shapes, not file size.',
  extraSections: [
    { h: 'What counts as a path, in full', p: [
      'Counting path elements in a text editor is a floor, not the total. Design Space also counts basic shapes such as rect, circle and polygon elements, each subpath inside a single path (every move command that starts a new outline), copies made with use elements, and shapes that are hidden, off the artboard, or under other layers. A file can show 3,000 path elements in a text editor and still be refused.',
      'Bought files, the Etsy kind especially, carry extra weight: alternate colourways of the same design, watermark preview layers, registration marks, and hidden backup copies the seller left in. Open the file in Inkscape or Illustrator, unhide everything, delete what you will not cut, and only then count. Simplify does not help here, because simplifying reduces nodes inside paths, not the number of paths.',
      'A different error, unsupported items, is not the path limit at all. It means the file contains things Design Space cannot cut: gradients and patterns, clipping paths, live text that was never converted to outlines, embedded photos, and strokes with no fill shape under them. The fix is editor prep, expanding or outlining those items, not path reduction.',
      'If the design genuinely needs more than 5,000 shapes, split it. Export two SVG files, upload both, and align them on the canvas using a shared registration mark you delete before cutting. Aim to land under roughly 4,500 paths per file rather than exactly at the ceiling, so one extra layer or a recount difference does not bounce the upload again.',
    ] },
  ],
  extraFaq: [
    ['What is Cricut\u2019s actual SVG file size limit?', 'The documented limit is 5,000 paths per upload, not a megabyte number. Small files fail when they hold thousands of tiny shapes, and large simple files upload fine.'],
    ['Does reducing the megabytes help?', 'No. Zipping, resizing the design, or rounding numbers changes bytes, not path count. Only deleting shapes or combining same-colour shapes into compound paths moves the number Design Space checks.'],
    ['How do I reduce paths in an SVG I bought?', 'Unhide all layers first and delete colourways, watermarks and backups you will not cut. Then combine same-colour pieces, delete specks, and split the design across two uploads if it is still over the limit.'],
  ],
});
Object.assign(module.exports.whiteBox, {
  definition: 'An SVG has no background of its own. A white box means something added one: a traced shape, an exported artboard rectangle, or CSS painting behind it.',
  extraSections: [
    { h: 'Deleted the rectangle and the box is still there?', p: [
      'Then the box is probably not a shape. Inline SVG on a web page inherits page CSS, and a background rule on the svg element or its container paints a rectangle no editor will show you. Dark mode exposes it: the logo looks fine on the white page and sits in a white box on the dark theme. Check the element styles in browser dev tools before editing the file again. The same applies to a background set in the root svg tag itself, an inline style some exporters add.',
      'There is also the two-shape version: an artboard rectangle plus a traced background path, so deleting one leaves the other. Illustrator and Figma exports commonly include a full-size rectangle such as a rect at 100% width and height filled white. Deleting it in code is safe when it is the first element and spans the whole viewBox. Search the file for rect, check its size against the viewBox, and remove that one element.',
      'Near-white backgrounds slip past white removal: cream, light grey and paper tints from scans. A remove-white tool sees a colour, not a background, and keeps it. Sample the actual corner colour and remove that, or retrace from a version with real transparency.',
      'And mind the format trap at the end of the job. Converting SVG to JPG fills transparency with white, because JPG has no alpha channel. A JPG source can never be transparent either. If the deliverable must sit on colour, deliver SVG or PNG, and test the result on white, black and mid-grey backgrounds before you call it done. An SVG needs no background colour at all unless the design itself includes one.',
    ] },
  ],
  extraSymptomRows: [
    ['Fine on the white page, white box in dark mode', 'CSS background on the svg element or its container', 'Remove the background rule in dev tools, not in the file'],
    ['Box survives deleting the rectangle', 'Second background shape, or an exported artboard rect', 'Search the code for a full-size rect and remove it'],
    ['Cream or grey box instead of white', 'Near-white background the white removal missed', 'Remove the sampled corner colour, or retrace transparent'],
  ],
  extraFaq: [
    ['Why is it fine on my website but a white box in dark mode?', 'The file is transparent and your page CSS is painting white behind it, which only shows against the dark theme. Remove the background from the svg element or its wrapper.'],
    ['Does an SVG need a background colour at all?', 'No. Transparency is the default. Add a background shape only when the design itself calls for one, such as a badge or a button.'],
  ],
});
Object.assign(module.exports.nodes, {
  definition: 'A node is one anchor point on a path. Nodes decide how editable and how heavy a shape is, which is why traced files with tens of thousands of them feel broken.',
  extraSections: [
    { h: 'How many nodes is normal?', p: [
      'For a simple logo or icon, a few hundred nodes is normal and a few thousand means the trace was too generous. One competitor sample of 30 logos and icons found a median of 96 nodes, which fits hand-finished artwork. Our own measured test logo, a two-colour mark with lettering, traced cleanly at 220 nodes and badly at 1,139 with the wrong colour count. Use those as smell tests, not laws: lettering and detail legitimately cost nodes, and a detailed illustration can carry thousands without anything being wrong.',
      'Tolerance only means something at real size. Simplification tolerance is in the file\u2019s own units, so translate it: if your design is 100 mm wide on a 1000-unit viewBox, one unit is 0.1 mm, and a tolerance of 2 moves the outline by up to about 0.2 mm. For vinyl cutting that is invisible. For a small logo at favicon size it can eat a letter counter. Decide the tolerance from the smallest size the artwork will be used at.',
      'The algorithm doing this work in most tools is Ramer-Douglas-Peucker simplification: it keeps the points that define the shape and drops points that sit within the tolerance of a straight line between their neighbours. Inkscape Simplify, Illustrator Simplify and LightBurn\u2019s Optimize Selected Shapes are all variations on that idea, which is why their results look similar at the same tolerance. Laser users should know the LightBurn route, since it simplifies in place on the cut file.',
      'Know when not to simplify. Thin strokes, signatures, small text and fine line art live in their nodes, and aggressive simplification welds counters shut and flattens hand-drawn character. Merge near-identical colours first instead: every colour you remove deletes whole paths and their nodes with them, often the biggest node saving available and the safest.',
    ] },
  ],
  extraFaq: [
    ['How many nodes should a logo have?', 'A simple mark usually lands in the low hundreds or fewer. Our measured two-colour test logo traced cleanly at 220 nodes. Thousands on a simple logo means too many colours or too much detail at trace time.'],
    ['Will fewer nodes load faster?', 'Yes, on the page and in the editor. Fewer nodes means fewer characters to download and less geometry to render, and the file stays editable. The gain matters most on traced artwork used at small sizes.'],
  ],
});
Object.assign(module.exports.logoSettings, {
  definition: 'A vector logo is the mark redrawn as paths, so it can be printed on a van or shrunk to a favicon from one master file. Tracing is how you get there from a PNG.',
  extraSections: [
    { h: 'Hunt for the real source before you trace', p: [
      'The best logo trace starts with not tracing. A PDF letterhead, invoice or brand sheet often contains the actual vector, which you can extract in Illustrator or Inkscape with no quality loss at all. Ask the client for the original files first, and check any PDF they send before opening the converter. The website logo is the last resort: a 300-pixel image is one inch at 300 DPI print resolution, so it will not carry a brochure cover no matter how well you trace it.',
      'When a printer asks for vector, EPS or AI, they mean paths they can scale and separate for print. SVG satisfies most modern workflows, and EPS or PDF can be exported from the same traced master. Colour is the trap: screens use RGB hex values, print uses CMYK or Pantone spot colours, and tracing can drift the hex by a shade or two where anti-aliased edge pixels got averaged in. Sample the flat interior of each colour, set the exact brand hex by hand, and note the CMYK or Pantone equivalent in the handover if print is planned.',
      'Hand over a small brand kit, not one file: full-colour SVG, one-colour black and one-colour white versions, PNG exports at the sizes the client actually uses, symbol-only and full wordmark versions if the mark has both, and a one-line colour note. Five print-ready checks before delivery: zoom to 800% and look for wobbles, count the shapes, verify each fill is the exact brand hex, view outlines to spot stray specks, and confirm the file size is sane for a logo. One caution: only vectorise logos you have the rights to use. Tracing a mark found online does not transfer its trademark.',
    ] },
  ],
  extraFaq: [
    ['Will the text in my logo stay editable?', 'No. Traced letters are outlines, perfect for scaling and printing, useless for retyping. If the wording may change, reset the text in a matching font in your editor and keep the traced symbol.'],
    ['Can I trace a JPG logo?', 'You can, but JPG compression halos around edges become extra shapes and colour noise. A PNG or PDF source traces far cleaner. If JPG is all that exists, use the largest version and expect cleanup.'],
    ['Will the traced logo be identical to the original?', 'Close, not identical. Tracing approximates curves and can drift colours slightly. For a primary brand mark, a hand redraw or the original vector file is the exact route.'],
  ],
});
Object.assign(module.exports.photoLimits, {
  definition: 'Photo-to-vector conversion posterises: it replaces millions of pixel colours with a small set of flat colour shapes. The result is poster art, not a photograph.',
  extraSections: [
    { h: 'What you probably actually need', p: [
      'Most people searching this have a job behind the query, and the job decides the method. Route yourself first.',
    ], table: { cap: 'Photo jobs and the right route', cols: ['Your situation', 'What actually works'], rows: [
      ['Printer asked for vector', 'Ask what for. A photo prints as a high-resolution raster inside a PDF, no tracing needed'],
      ['Bigger print of the photo', 'Upscale the raster or reshoot. Tracing destroys the detail you are enlarging for'],
      ['Poster or screen-print look', 'Trace at 2 to 3 colours for screen print, 4 to 6 for a pop-art portrait, 8 to 12 for detail, 16 to 32 only for print posters'],
      ['Stencil or silhouette', 'Threshold to pure black and white, invert if needed, then trace the single shape'],
      ['Flat logo trapped inside a photo', 'Crop tightly, correct perspective, then trace the artwork, not the photo around it'],
    ] }, p2: [
      'Which photos survive tracing is predictable. A clear subject, strong directional light and a plain background posterise into bold, deliberate shapes. Foliage, crowds, flat overcast light and fine texture become confetti, because every leaf and face is its own colour region. If the thumbnail does not read as strong light and dark shapes, the trace will not either.',
      'The stencil route deserves its own minute because it is the one photo conversion that fully works. Convert to greyscale, push contrast until the subject is solid black on white, clean stray specks, then trace in mono mode. Invert before tracing if the stencil needs the negative. One colour, one shape family, cuts and sprays cleanly.',
      'AI redraw tools are a different thing from tracing and should be judged differently. A classical tracer redraws colour regions honestly. An AI tool invents a plausible illustration of your photo, which can look great and can also change faces, text and details. Paid human redraw by an illustrator is the exact option. Pick based on whether the result must be your photo, or merely inspired by it.',
    ] },
  ],
  extraFaq: [
    ['How many colours should I use for a photo trace?', 'By use, not by hope: 2 to 3 for screen print, 4 to 6 for a pop-art portrait, 8 to 12 for a detailed poster. Our measured test showed 48 colours producing a file over four times the photo\u2019s size for little visible gain.'],
    ['Can the vector look exactly like the photo?', 'No. Flat shapes cannot hold photographic gradients, texture or fine detail. Anyone promising an exact photo vector is wrapping the photo inside an SVG file.'],
    ['Is AI conversion better than tracing?', 'It produces a nicer illustration and a less faithful one. AI redraws invent detail, tracing preserves regions. For logos and exact artwork, tracing or hand redraw wins. For a stylised portrait, AI may.'],
  ],
});
Object.assign(module.exports.transparent, {
  definition: 'Transparency in a PNG is an alpha channel: every pixel carries an opacity value from 0, fully transparent, to 255, fully opaque. Tracing has to decide what to do with everything in between.',
  extraSections: [
    { h: 'White logos that vanish, and the alpha ring', p: [
      'A white logo on transparency is the nastiest case in this whole topic. On a white preview it is invisible, some tracers treat white as background and output an empty or near-empty SVG, and the user concludes the file is broken. Test white artwork on a dark background before and after tracing, and if your tracer keeps dropping it, trace a black copy of the artwork and recolour the paths white in an editor. The shapes are identical, only the fill changes.',
      'The alpha ring is the quieter problem. Anti-aliased edges are semi-transparent pixels, values between 0 and 255, and a tracer must either include them, giving a faint ghost outline and an extra cut path, or drop them, thinning the artwork slightly. A hard alpha threshold before tracing, forcing every pixel to fully opaque or fully transparent, makes that decision yours instead of the tracer\u2019s. The visible side effect either way is edge thickening: the soft anti-aliased spread becomes a solid opaque boundary, so fine lines trace a touch heavier than they looked.',
      'For web use, stop fixing the colour at all. An inline SVG filled with currentColor inherits the text colour of its container, so one file serves light mode, dark mode and hover states. That beats shipping a white version and a black version and swapping them with CSS. It only works inline, not through an img tag, which is worth knowing before you plan the theme.',
    ] },
  ],
  extraSymptomRows: [
    ['White logo traces to an empty file', 'Tracer treated white artwork as background', 'Trace a black copy, recolour paths white, test on dark'],
    ['Faint extra outline around everything', 'Semi-transparent edge pixels became a ghost shape', 'Hard alpha threshold before tracing, or delete the outline shape'],
    ['Lines look thicker after tracing', 'Anti-aliased edge spread became opaque path', 'Trace at larger size, or offset paths inward slightly'],
  ],
  extraFaq: [
    ['Why is there a faint extra outline around my trace?', 'Semi-transparent edge pixels were traced as their own pale shape. Threshold the alpha hard before tracing, or select and delete the outline shape in an editor.'],
    ['Should I put a black background behind a dark logo to trace it?', 'For checking visibility, yes. For the file itself, no: trace on transparency and preview on dark. A baked-in background becomes a shape you then have to remove.'],
  ],
});
Object.assign(module.exports.cricutPrep, {
  definition: 'A cut file is an SVG whose shapes are closed paths a blade can follow, one layer per colour, sized in real units. Pretty on screen is not the same as cuttable.',
  extraSections: [
    { h: 'Editor prep: outlines, strokes and live effects', p: [
      'Three things must happen in your editor before upload, and skipping any of them causes the classic failures. Convert text to outlines, because Design Space does not have your font and live text imports wrong or not at all. Convert strokes to paths, because a stroke is a visual thickness with no shape under it, and the blade needs the outline of that thickness as a closed path. Expand live effects such as shadows, warps and blends into plain shapes, because effects are instructions the cutting software cannot follow.',
    ], table: { cap: 'Unsupported items and the fix for each', cols: ['In your file', 'What Design Space does', 'The fix'], rows: [
      ['Live text', 'Wrong font or missing text', 'Convert text to outlines before export'],
      ['Strokes with no fill shape', 'Ignored or cut as a centre line', 'Outline the stroke into a closed path'],
      ['Gradients and patterns', 'Unsupported items error', 'Replace with flat colour layers'],
      ['Clipping masks', 'Hidden parts may cut anyway', 'Release the mask, delete what was hidden'],
      ['Embedded or linked images', 'Unsupported, or a print-then-cut layer', 'Trace to paths, or use print then cut on purpose'],
      ['Hundreds of tiny layers', 'Slow canvas, path limit risk', 'Combine same-colour pieces, delete specks'],
    ] }, p2: [
      'Slice is the tool people forget: it cuts one shape out of another, which is how you make knockouts, windows in a badge, or a name reversed out of a solid shape, without boolean headaches. Material sets the floor for detail. Adhesive vinyl weeds finer than heat-transfer vinyl, cardstock tears at thin bridges, and felt needs bold shapes with generous spacing. The weeding limits earlier in this guide are vinyl numbers, so scale your caution up for fabric and felt.',
      'If you sell cut files, two extra duties apply. Test the file on the machine and material your listing promises, and state the licence plainly: personal use or commercial use, and whether selling the finished physical item is allowed. Buyers forgive a lot, but a file that does not cut and a licence they cannot parse are the two that generate refunds.',
    ] },
  ],
  extraFaq: [
    ['Weld or union, what is the difference?', 'Same idea, different apps. Weld in Design Space and union in editors merge overlapping shapes into one outline. Use it for joined script lettering, and duplicate the design first because it is permanent.'],
    ['Why is my text missing or in the wrong font?', 'The text was still live text and Design Space does not have your font. Convert text to outlines in your editor before exporting the SVG.'],
    ['Why did my design import as one layer?', 'Everything was one colour, or the shapes were combined into a single compound path. Separate colours into their own layers before export if you need separate cuts.'],
  ],
});
Object.assign(module.exports.compare, {
  definition: 'SVG, Scalable Vector Graphics, is XML text describing shapes. PNG, Portable Network Graphics, is a lossless raster of pixels with an alpha channel for transparency. That one difference decides almost everything below.',
  extraSections: [
    { h: 'Animation, security and styling: the quieter differences', p: [
      'Both formats can move, differently. PNG animation exists as APNG, supported in modern browsers, and it is still pixels, so files get heavy at large sizes. SVG animates with CSS or JavaScript, and SMIL animation inside the file itself still works in browsers, which makes small logo and icon animation nearly free in bytes. If the motion is shapes drawing or colours shifting, SVG wins. If it is a photographic loop, neither is ideal and video beats both.',
      'Security is the difference nobody mentions until WordPress refuses an upload. An SVG is XML and can contain script, so an untrusted SVG is an XSS risk, which is why WordPress blocks the format and sanitizer plugins exist. PNG cannot carry script. Your own traced logos are fine after sanitizing, stranger-uploaded SVGs are an attack surface.',
      'Styling depends on how the SVG is embedded. Inline in the page, CSS can recolour it, currentColor makes it follow the text colour and dark mode for free, and JavaScript can animate its parts. Loaded through an img tag, it is a sealed picture: no recolouring, but simple and safe. PNG is always the sealed picture, so retina sharpness means shipping a 2x file with srcset and paying the bytes. Either format should carry width and height attributes so the browser reserves space and the layout does not jump. For print, both are RGB screen formats: a printer asking for CMYK wants a PDF workflow, with the SVG as the editable master inside it.',
    ] },
  ],
  extraFaq: [
    ['Is SVG higher quality than PNG?', 'For drawn artwork, yes at every size, because shapes re-render crisply. For photographs, PNG holds quality SVG cannot express. Quality follows the artwork type, not the format badge.'],
    ['Logo: SVG or PNG?', 'Keep the master as SVG, export PNG at the sizes places demand, such as email signatures and social profiles. One master, many exports, never the reverse.'],
    ['Which is better for printing?', 'A vector master inside a print PDF, with colours converted to CMYK for the press. A PNG print file needs enough pixels for the physical size at 300 DPI, which large formats make heavy.'],
    ['Why can\u2019t I upload SVG to WordPress?', 'Because SVG can contain script, WordPress blocks it by default. A sanitizer plugin such as Safe SVG cleans the file on upload and lifts the block safely.'],
  ],
});
