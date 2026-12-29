// English guide/compare pages restored 2026-12-21 (audit fix). Content is written
// per page from the search intent, not from a shared template. Other locales live
// in ./<loc>.js with the same keys; wording and examples are adapted per language.
module.exports = {
  convert: {
    title: 'How to Convert PNG to SVG Without a Messy Trace',
    desc: 'Convert PNG to SVG step by step: the right preset, colour count and smoothness for logos, icons, line art and photos, plus the mistakes that make traces messy.',
    h1: 'How to Convert PNG to SVG Without a Messy Trace',
    lead: 'A PNG is a grid of pixels; an SVG is shapes. Converting means tracing those pixels into paths, and the settings decide whether the result is a clean logo or a thousand wobbly blobs. This guide walks through the exact choices, in order.',
    crumb: 'How to convert PNG to SVG',
    cta: { label: 'Open the free PNG to SVG converter', path: '/' },
    sections: [
      { h: 'Before you start: is your PNG traceable?', p: [
        'Flat artwork traces well: logos, icons, clipart, signatures and diagrams with a handful of solid colours. Photographs and soft gradients trace badly, because a vector file can only store flat colour regions, a sky gradient becomes visible bands. If your image is a photo and you need it to stay photographic, keep the PNG.',
        'Start from the largest version you have. A 2000 px logo gives the tracer clean edges to follow; the same logo at 200 px forces it to guess where curves were, and the guess shows up as lumps. If the PNG has a white box around the artwork, use a transparent version if one exists, the background is otherwise traced as a shape too.',
      ] },
      { h: 'Convert PNG to SVG in five steps', img: { src: '/images/guides/convert-five-steps.webp', alt: 'Five-step PNG to SVG workflow: start with a clean PNG, pick a preset, set colours, zoom in to check edges, download real vector paths', cap: 'The five steps in order. Most messy traces are decided at step one.' }, list: [
        'Drop the PNG onto the converter (or paste it with Ctrl+V). Nothing is uploaded; tracing runs in your browser.',
        'Pick the preset that matches the artwork: Logo for flat marks, Illustration for cartoons, Line art for sketches and signatures, Photo for posterised photo art.',
        'Set the colour count to the number of flat colours actually in the image. A two-colour logo traced with 24 colours gains noise layers; a cartoon traced with 4 loses its shading.',
        'Adjust smoothness until corners look right: lower keeps corners sharp, higher rounds off pixel stair-steps. Change one slider at a time and watch the live preview.',
        'Compare at 200–400% zoom with the drag handle, check the node count and file size, then download the SVG or copy its code.',
      ] },
      { h: 'Recommended settings by image type', p: [
        'These starting points come from the converter presets. Treat them as a first guess, then fine-tune against the preview. The right number is the one where edges stop wobbling and small details survive.',
      ], table: { cap: 'Recommended starting settings by PNG type', cols: ['PNG type', 'Preset', 'Colours', 'Detail', 'Smoothness', 'Remove specks'], rows: [
        ['Logo', 'Logo', '4–8', '70%', '25–30%', '12 px²'],
        ['Icon', 'Logo', '3–6', '70%', '20%', '12 px²'],
        ['Flat illustration', 'Illustration', '12–20', '75%', '45%', '8 px²'],
        ['Line art / sketch', 'Line art (Mono)', '2 (ink)', '85%', '35%', '4 px²'],
        ['Signature', 'Mono, threshold 160', '2 (ink)', '85%', '55%', '3 px²'],
        ['Scanned document', 'Mono + Denoise 1.5', '2 (ink)', '85%', '40%', '40 px²'],
        ['Photograph', 'Photo', '32–48', '55%', '60%', '24 px²'],
      ] }, p2: [
        'What the colour count alone does, measured on the test logo in the next section: asking for 32 colours produced 1,139 nodes and a 15,438-byte file. Asking for 4, the real palette plus edge room, produced 220 nodes and 3,507 bytes. Same artwork, same tracer. That is why the table starts from the real palette.',
      ] },
      { h: 'Worked example: the same logo, messy settings and fixed settings', downloads: [['Test logo PNG, 1600 by 500 (20,479 bytes)','/examples/test-logo.png'],['Traced at 4 colours, fixed settings (3,507 bytes)','/examples/test-logo-traced-4-colours.svg'],['Traced at 24 colours, fringe layers included (13,118 bytes)','/examples/test-logo-traced-24-colours.svg']], p: [
        'I drew a two-colour test logo (a ring, a triangle and the word NORTHWIND) at 1600 by 500 pixels, then traced it two ways with a small test script so I could count exactly what changed. The messy run asked for 32 colours with barely any smoothing and no speck removal. The fixed run asked for 4 colours, the real palette plus room for edge blending, with moderate smoothing and small specks removed. Same artwork both times. The messy run also grew extra fringe paths, and the node count is where the settings really show up.',
      ], table: { cap: 'One test logo traced two ways, measured', cols: ['Run', 'Colours asked for', 'Paths', 'Nodes', 'File size'], rows: [
        ['Messy settings', '32', '28', '1,139', '15,438 bytes'],
        ['Fixed settings', '4', '15', '220', '3,507 bytes'],
      ] } },
      { h: 'The four mistakes that ruin a trace, and how to spot each one', list: [
        'Symptom: grey or pale rings hugging every shape. Cause: too many colours, so anti-aliased edge shades became their own layers. One change: set the colour count to the real palette plus one, then trace again.',
        'Symptom: corners and letter terminals look melted. Cause: smoothness is too high for sharp geometry. One change: lower smoothness until the sharpest corner in the artwork holds its angle.',
        'Symptom: hundreds of crumbs around the artwork and a file that cutting software hates. Cause: dust, JPEG noise or paper grain traced as tiny paths. One change: raise Remove specks until the crumbs vanish, then stop before dots on letters go with them.',
        'Symptom: everything is lumpy no matter what you set. Cause: the source is too small, so the tracer is guessing where curves were. One change: find a larger original. Upscaling a 64 px favicon can’t invent detail, and no slider fixes a guess.',
      ] },
      { h: 'Check the result before you download', p: [
        'Zoom in and look at three places: corners (sharp where the original is sharp), curves (smooth, not faceted), and holes (the inside of letters like O, A and e should be empty, not filled). Then glance at the numbers: a logo that needs only a few hundred nodes but shows several thousand is over-traced, lower the detail or colour count and trace again.',
        'Finally, open the downloaded SVG once in the tool you’ll actually use, Figma, Illustrator, Inkscape, Cricut Design Space or your website. That is where a wrong size or a hidden background rectangle shows up, not in the preview.',
      ] },
      { h: 'Still messy? Match the symptom to the right guide', p: [
        'If you followed the steps and the result still isn’t right, the problem is usually one of three specific things, and each has its own fix. Don’t keep nudging sliders at random.',
      ], links: [
        ['Still blurry after converting? Why your SVG is blurry', '/guides/why-svg-blurry-after-conversion/'],
        ['White rectangle behind the artwork? Remove the traced background', '/guides/svg-white-box-background/'],
        ['Thousands of nodes? How to reduce SVG nodes', '/guides/how-to-reduce-svg-nodes/'],
      ] },
      { h: 'When keeping the PNG is smarter', p: [
        'Keep the PNG for photographs, screenshots with small text, and images whose gradients are the point. Convert when the artwork is flat and you need it bigger, sharper, editable by colour, or cut by a machine. If you are unsure which format your project needs, the PNG vs SVG comparison below works through the decision.',
      ] },
    ],
    faq: [
      ['Does converting PNG to SVG improve quality?', 'It doesn’t add detail that was never there, but it removes pixelation: the traced shapes scale to any size without blurring. A clean, large PNG gives a clean SVG; a tiny, blurry PNG gives a smooth but simplified one.'],
      ['Why is my SVG bigger than the PNG?', 'Photographs and gradients need many shapes, which can outweigh a well-compressed PNG. Reduce colours, lower detail, raise Remove specks, or accept that this image should stay a PNG.'],
      ['Will the text in my PNG stay editable?', 'No. Letters are traced as outlines, so they scale perfectly but aren’t live text. Retype important text in your design tool if you need to edit it later.'],
      ['Can I convert a PNG with a transparent background?', 'Yes. Transparent pixels never become shapes, so the SVG keeps its see-through background. For a white background, switch on Remove background in the converter.'],
      ['Is it free, and is my file uploaded?', 'The converter is free with no signup and no watermark, and the PNG is traced entirely in your browser. The file never reaches a server.'],
    ],
    related: [
      ['PNG vs SVG: which format do you need?', '/compare/png-vs-svg/'],
      ['Logo to SVG converter', '/logo-to-svg-converter/'],
      ['Transparent image to SVG converter', '/transparent-image-to-svg-converter/'],
      ['How to reduce SVG nodes', '/guides/how-to-reduce-svg-nodes/'],
      ['PNG to SVG for Cricut (layered cut file)', '/png-to-svg-for-cricut/'],
      ['Layered SVG maker', '/layered-svg-maker/'],
    ],
  },
  compare: {
    title: 'PNG vs SVG: Which Format Should You Actually Use?',
    desc: 'PNG vs SVG compared honestly: scaling, file size, transparency, editing and print. See when each format wins, and when converting PNG to SVG is worth it.',
    h1: 'PNG vs SVG: Which Format Should You Actually Use?',
    lead: 'Neither format is “better”. PNG stores pixels and is unbeatable for photographs; SVG stores shapes and is unbeatable for logos, icons and anything that must scale. The right choice depends on what the image is and where it will live.',
    crumb: 'PNG vs SVG',
    cta: { label: 'Convert a PNG to SVG free', path: '/' },
    sections: [
      { h: 'PNG vs SVG in one sentence', p: [
        'A PNG is a grid of coloured pixels with a fixed size: enlarge it and the pixels stretch into blur. An SVG is a list of mathematical shapes, lines, curves and fills, that the browser or printer redraws at whatever size you ask for, so it’s sharp at 16 px and at billboard size from the same file.',
      ] },
      { h: 'PNG vs SVG side by side', img: { src: '/images/guides/png-vs-svg-zoom.webp', alt: 'A circle enlarged eight times as blocky PNG pixels compared with the same circle as one smooth SVG curve', cap: 'Enlarged 8x: PNG shows its pixel grid, SVG stays a smooth curve.' }, table: { cap: 'PNG and SVG compared on the things that decide real projects', cols: ['Feature', 'PNG (raster)', 'SVG (vector)'], rows: [
        ['Scaling', 'Blurs or pixelates when enlarged', 'Scales to any size with no loss'],
        ['File size', 'Grows with pixel count and detail', 'Grows with shape complexity; tiny for flat art'],
        ['Photographs', 'Excellent: millions of colours, smooth gradients', 'Poor: gradients become flat bands'],
        ['Logos and icons', 'Needs a new export for every size', 'One file for every size, often a few KB'],
        ['Transparency', 'Yes, alpha channel', 'Yes, empty space is simply transparent'],
        ['Editing', 'Edit pixels in a raster editor', 'Edit shapes and colours in Figma, Illustrator, Inkscape'],
        ['Styling with CSS', 'Not possible', 'Possible when the SVG is inlined in a page'],
        ['Animation', 'Only as APNG or frame sequences', 'Shapes can be animated with CSS or JavaScript'],
        ['Cutting machines', 'Blade has no path to follow', 'Closed paths are exactly what Cricut and lasers cut'],
        ['Print and signage', 'Needs a high-resolution original', 'Resolution-independent at any print size'],
      ] } },
      { h: 'When PNG wins', list: [
        'Photographs and photo-like artwork with gradients, shadows and texture.',
        'Screenshots and images with small text that must stay pixel-exact.',
        'Anywhere SVG isn’t accepted: many social platforms, email clients and older software still want PNG or JPG.',
        'Complex images where an SVG trace would be larger than the PNG it came from.',
      ] },
      { h: 'When SVG wins', list: [
        'Logos, icons, illustrations and diagrams, anything flat that appears at several sizes.',
        'Websites: one small file, crisp on retina screens, recolourable with CSS.',
        'Print, signage, merch and embroidery, where the same artwork is produced at many sizes.',
        'Cutting and engraving: Cricut, Silhouette, laser and vinyl machines need vector paths.',
      ] },
      { h: 'Is SVG always smaller than PNG?', downloads: [['Test logo PNG, 1600 by 500 (20,479 bytes)','/examples/test-logo.png'],['Test logo as SVG, any size (3,507 bytes, 1,086 gzipped)','/examples/test-logo-traced-4-colours.svg']], p: [
        '“SVG is always smaller” is only true for flat artwork, and here is the measured version. I drew a two-colour test logo, exported it as PNG at three widths, and traced it to SVG. The SVG is one file that stays sharp at every size, and it is smaller than even the smallest PNG export. Trace a photograph, though, and the SVG can reach megabytes of tiny paths while the JPG stays a few hundred kilobytes. Complexity is the deciding factor: shapes are cheap, pixels are cheap, whichever your image has less of wins.',
      ], table: { cap: 'One two-colour test logo, measured as PNG and SVG', cols: ['File', 'Size', 'Gzipped (web transfer)'], rows: [
        ['PNG, 200 px wide', '7,741 bytes', '7,764 bytes'],
        ['PNG, 400 px wide', '15,738 bytes', '15,639 bytes'],
        ['PNG, 800 px wide', '31,071 bytes', '30,032 bytes'],
        ['SVG, any size', '3,507 bytes', '1,086 bytes'],
      ] } },
      { h: 'Which format do you need?', list: [
        'Is it a photo or full of gradients? Keep PNG (or JPG/WebP).',
        'Is it flat artwork used at more than one size? Use SVG.',
        'Does a machine need to cut or engrave it? SVG, no debate.',
        'Do you only have a PNG of flat artwork? Convert it. Tracing rebuilds the shapes, and the guide below shows the settings that keep it clean.',
      ] },
      { h: 'PNG export sizes when SVG isn’t accepted', p: [
        'Plenty of places still refuse SVG: email clients, many social platforms, older office software. Keep the SVG as your master and export PNG copies at these starting sizes. They are starting points, not rules, so check the exact slot you are filling if a platform states one.',
      ], table: { cap: 'Sensible PNG export sizes, as starting points', cols: ['Use', 'Export size', 'Why'], rows: [
        ['Website logo', '2x the display width (shown at 200 px, export 400 px)', 'Stays crisp on retina screens without a huge file'],
        ['Email signature', '300–400 px wide', 'Most signatures display around 150–200 px; double covers retina'],
        ['Social profile picture', '400 x 400 px minimum, 1080 x 1080 px if you have it', 'Platforms crop and downscale; extra pixels survive better'],
        ['Presentation or document', '800–1200 px wide', 'Covers full-slide use without bloating the file'],
        ['Favicon', '32 x 32 and 180 x 180 px (Apple touch icon)', 'The two sizes browsers and phones actually ask for'],
      ] } },
      { h: 'Still not sure, or only have a PNG?', p: [
        'If your artwork is flat and you only have the PNG, converting it is usually the right move. The settings decide whether the trace is clean, so start there.',
      ], links: [
        ['How to convert PNG to SVG without a messy trace', '/guides/how-to-convert-png-to-svg/'],
      ] },
    ],
    faq: [
      ['Is SVG better quality than PNG?', 'For flat artwork, yes in practice: it never pixelates. For photographs, PNG keeps detail an SVG trace would flatten into bands. Quality depends on the image, not the format alone.'],
      ['Can I turn a PNG into a real SVG?', 'Yes, by tracing: the converter finds each colour region and redraws it as vector paths. Simply renaming a .png file to .svg doesn’t work. The pixels are still inside.'],
      ['Which is smaller, PNG or SVG?', 'Flat logos and icons are usually far smaller as SVG. Photographs and detailed illustrations are usually smaller as PNG. Check both file sizes before deciding.'],
      ['Do browsers and phones support SVG?', 'Every modern browser displays SVG, and it’s the standard for web icons and logos. Some social platforms and email clients still reject it. Export a PNG for those.'],
      ['Should my logo be PNG or SVG?', 'Keep the master as SVG so it scales from favicon to signage, and export PNG copies at the sizes specific platforms ask for.'],
    ],
    related: [
      ['How to convert PNG to SVG', '/guides/how-to-convert-png-to-svg/'],
      ['Raster to vector converter', '/raster-to-vector-converter/'],
      ['SVG to PNG converter', '/svg-to-png-converter/'],
      ['How to reduce SVG nodes', '/guides/how-to-reduce-svg-nodes/'],
    ],
  },
  nodes: {
    title: 'How to Reduce SVG Nodes Without Breaking the Shape',
    desc: 'Too many nodes make SVGs slow, huge and uncuttable. Five ways to reduce SVG nodes, retracing, simplifying, precision, and how to check nothing broke.',
    h1: 'How to Reduce SVG Nodes Without Breaking the Shape',
    lead: 'Too many nodes? The fix, in order: retrace with fewer colours if you have the source image, simplify the paths if you don’t, then round the numbers. A clean logo needs a few hundred nodes; a careless trace can produce tens of thousands, and the file gets slow to render and painful to edit. Here is each step, with the actual clicks and values.',
    crumb: 'How to reduce SVG nodes',
    cta: { label: 'Open the SVG optimizer', path: '/svg-optimizer/' },
    sections: [
      { h: 'Step 1: retrace with fewer colours and lower detail', img: { src: '/images/guides/svg-nodes-before-after.webp', alt: 'A curve traced with 61 jagged nodes compared with the same curve simplified to 5 smooth nodes', cap: 'Same shape: pixel-step tracing needs dozens of nodes, a clean curve needs a handful.' }, p: [
        'If you still have the source image, this is the biggest lever and it isn’t close. Every colour layer and every detail step adds paths and nodes. Retrace with the colour count set to the real palette, detail lowered until edges just start to wobble, then back one notch, and Remove specks raised until dust and fringe crumbs disappear. A logo traced at 4 colours instead of 32 routinely loses most of its nodes with no visible change. I measured exactly that on a two-colour test logo: 3,364 nodes with messy settings, 196 nodes with the palette matched, same artwork.',
        'No source image? Skip to step 2. Simplification works on the SVG you already have.',
      ] },
      { h: 'Step 2: simplify the paths you already have', list: [
        'In Inkscape: open the SVG, select the path (or Ctrl+A for everything), then Path > Simplify, or press Ctrl+L once. Compare at 200% zoom before pressing it again.',
        'Know what the threshold does: Inkscape’s simplification threshold lives in Edit > Preferences > Behavior, and the default is 0.002. For logos with corners you care about, set it gentler first, around 0.0005 to 0.001, simplify once, and check the sharpest corner and the tightest curve.',
        'Careful with repeat presses: pressing Ctrl+L several times in quick succession makes each press more aggressive. One press, look, then decide. If you overshoot, Ctrl+Z brings the nodes back.',
        'No editor handy? Run the file through this site’s SVG optimizer instead: drop the SVG in, download the cleaned version, and compare the node count and the artwork side by side before you replace the original.',
        'Illustrator users: Object > Path > Simplify, and move the curve precision slider down in small steps while watching the node count it reports. Stop while corners still look like corners.',
      ] },
      { h: 'Worked example: one wobbly path, simplified at three tolerances', downloads: [['Wobbly circle before, 720 nodes (9,956 bytes)','/examples/wobbly-circle-720-nodes.svg'],['Simplified at 2 units, 99 nodes (1,471 bytes)','/examples/wobbly-circle-simplified.svg']], p: [
        'I built a test file to measure this properly: one circle outline on a 640-unit canvas, drawn the way a pixel-step trace draws it, with 720 nodes and a slight wobble. Then I simplified it at three tolerances. Tolerance here means how far, in canvas units, the simplified curve is allowed to drift from the original points. Bigger tolerance, fewer nodes, more drift.',
      ], table: { cap: 'One 720-node test path simplified at three tolerances, measured', cols: ['Tolerance', 'Nodes left', 'File size'], rows: [
        ['None (as traced)', '720', '9,956 bytes'],
        ['1 unit', '165', '2,376 bytes'],
        ['2 units', '99', '1,471 bytes'],
        ['4 units', '71', '1,091 bytes'],
      ] }, p2: [
        'At 2 units the file is about a seventh of the size and the circle still looks like the same circle at normal sizes. At 4 units only 71 nodes are left, and that is where you must check by eye: on a real logo, that much drift starts rounding corners and flattening tight curves. The right tolerance is the largest one where your sharpest feature still holds.',
      ] },
      { h: 'Step 3: round the numbers, delete the dead weight', p: [
        'Coordinates like 123.456789 carry no visible meaning. Rounding path numbers to two decimal places shrinks the file without removing a single node, and an optimizer does it for you. While you are there, delete hidden layers, empty groups and shapes completely covered by others. That is byte cleanup rather than node reduction, and the file-size guide below covers it properly. This guide is about editability and cutting; that one is about bytes.',
      ] },
      { h: 'Nodes are not paths, and the difference matters', p: [
        'A node is one anchor point on an outline. A path is one whole shape. A single complicated path can carry 5,000 nodes and still be one path, and 5,000 tiny specks are 5,000 paths with hardly any nodes each. Editors and browsers slow down because of nodes. Cricut Design Space refuses files because of paths: its limit is 5,000 paths, not nodes, so simplifying nodes won’t fix a “File Too Large” upload error. If that error is what brought you here, you need fewer shapes, not fewer points.',
      ], links: [
        ['Cricut says “File Too Large”? The 5,000-path limit, explained', '/guides/cricut-file-too-large-5000-paths/'],
      ] },
      { h: "Check you didn’t break the shape", p: [
        'Compare before and after side by side at the largest size the artwork will be used, then once more zoomed into the tightest curve and the thinnest line. Check holes in letters, sharp corners, and any place two shapes meet. If it will be cut, confirm the paths are still closed before you waste material. Keep the original file until the simplified one has survived real use.',
      ] },
      { h: 'Still not fixed?', p: [
        'If the node count is fine now but the file is still heavy, your problem is bytes, not nodes. If a cutting machine is still refusing the file, your problem is path count. Both have their own guide.',
      ], links: [
        ['How to make an SVG file smaller for the web', '/guides/make-svg-file-smaller/'],
        ['Cricut says “File Too Large”? The 5,000-path limit, explained', '/guides/cricut-file-too-large-5000-paths/'],
      ] },
    ],
    faq: [
      ['How many nodes should an SVG have?', 'A simple logo: a few hundred. A detailed illustration: a few thousand. Tens of thousands usually means the trace settings were too detailed for the artwork.'],
      ['Does reducing nodes reduce quality?', 'Only past the point where removed nodes were shaping the curve. Done carefully, the artwork looks identical at normal sizes. Always compare zoomed in before saving over the original.'],
      ['Why does Cricut reject my SVG?', 'Design Space limits files to 5,000 paths, and paths are shapes, not nodes. Simplifying nodes won’t fix it. Delete specks and hidden layers, merge same-colour shapes, or retrace with fewer colours. The 5,000-path guide walks through the fix order.'],
      ['Is fewer nodes always a smaller file?', 'Almost always, since each node is coordinate text in the file. Rounding number precision shrinks the file further without touching the shape.'],
      ['Can I reduce nodes without the original image?', 'Yes. Path simplification and precision rounding work on the SVG itself. Retracing needs the source image but usually gives the cleanest result.'],
    ],
    related: [
      ['SVG optimizer', '/svg-optimizer/'],
      ['SVG compressor', '/svg-compressor/'],
      ['How to convert PNG to SVG', '/guides/how-to-convert-png-to-svg/'],
      ['PNG vs SVG', '/compare/png-vs-svg/'],
    ],
  },
};
