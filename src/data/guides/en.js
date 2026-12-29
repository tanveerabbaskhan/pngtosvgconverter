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
      ] } },
      { h: 'The four mistakes that ruin a trace', list: [
        'Too many colours. Anti-aliased edges contain in-between shades; asking for 64 colours turns them into halo layers around every shape. Match the real palette instead.',
        'Smoothing everything. High smoothness melts sharp logo corners and thin letter strokes. Logos usually want 20–30%, not 80%.',
        'Ignoring specks. Dust, JPEG-style noise and paper grain become hundreds of tiny paths that bloat the file and break cutting machines. Raise Remove specks until they vanish, then stop, too far and full stops and dots in letters vanish too.',
        'Tracing a tiny source. Upscaling a 64 px favicon can’t invent detail. Expect a soft result, or redraw the mark at a larger size first.',
      ] },
      { h: 'Check the result before you download', p: [
        'Zoom in and look at three places: corners (sharp where the original is sharp), curves (smooth, not faceted), and holes (the inside of letters like O, A and e should be empty, not filled). Then glance at the numbers: a logo that needs only a few hundred nodes but shows several thousand is over-traced, lower the detail or colour count and trace again.',
        'Finally, open the downloaded SVG once in the tool you’ll actually use, Figma, Illustrator, Inkscape, Cricut Design Space or your website. That is where a wrong size or a hidden background rectangle shows up, not in the preview.',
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
      { h: 'Is SVG always smaller than PNG?', p: [
        '“SVG is always smaller” is only true for flat artwork. A simple logo might be 3 KB as SVG and 80 KB as a large PNG. Trace a photograph, though, and the SVG can reach megabytes of tiny paths while the PNG stays a few hundred kilobytes. Complexity is the deciding factor: shapes are cheap, pixels are cheap, whichever your image has less of wins.',
      ] },
      { h: 'Which format do you need?', list: [
        'Is it a photo or full of gradients? Keep PNG (or JPG/WebP).',
        'Is it flat artwork used at more than one size? Use SVG.',
        'Does a machine need to cut or engrave it? SVG, no debate.',
        'Do you only have a PNG of flat artwork? Convert it. Tracing rebuilds the shapes, and the guide below shows the settings that keep it clean.',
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
    lead: 'Every point on a path is a node. A clean logo needs a few hundred; a careless trace can produce tens of thousands, and the file gets slow to render, painful to edit and refused by cutting software. Here is how to bring the count down safely.',
    crumb: 'How to reduce SVG nodes',
    cta: { label: 'Open the SVG optimizer', path: '/svg-optimizer/' },
    sections: [
      { h: 'Why node count matters', img: { src: '/images/guides/svg-nodes-before-after.webp', alt: 'A curve traced with 61 jagged nodes compared with the same curve simplified to 5 smooth nodes', cap: 'Same shape: pixel-step tracing needs dozens of nodes, a clean curve needs a handful.' }, p: [
        'Nodes are the anchor points a path is built from. Browsers must compute every one on each render, editors slow down when selecting them, and Cricut Design Space refuses SVGs with more than about 5,000 paths. File size follows the same curve: each node is numbers in the file, so halving the nodes roughly halves the path data.',
        'The goal isn’t the smallest possible number. Remove too many and curves turn faceted, corners round off and thin details collapse. The goal is the fewest nodes that still look identical at the size the artwork will be used.',
      ] },
      { h: 'Find where the extra nodes are', p: [
        'Open the file in an SVG viewer or editor and check the totals: paths, nodes and file size. A single path with 20,000 nodes points to an over-detailed trace. Hundreds of tiny paths point to speck noise. Long decimal numbers everywhere point to excess precision. Each cause has a different fix, so diagnose before you optimise.',
      ] },
      { h: 'Five ways to reduce nodes, in order', list: [
        'Retrace with fewer colours and lower detail. This is the biggest lever for traced artwork: every colour layer and every detail step adds paths. A logo traced at 8 colours instead of 32 often loses most of its nodes with no visible change.',
        'Raise Remove specks and smoothness while tracing. Dust and anti-aliasing fringes become tiny paths; removing them at trace time is cleaner than deleting them afterwards.',
        'Simplify existing paths. Path simplification (in Inkscape, Illustrator or an optimizer) removes nodes that barely change the curve. Work on a copy and compare at 200% zoom.',
        'Round number precision. Coordinates like 123.456789 carry no visible meaning; two decimal places are plenty for screen and most print. This shrinks the file without removing a single node.',
        'Delete what nobody sees: hidden layers, empty groups, editor metadata and shapes completely covered by others. Merging paths that share the same fill also cuts overhead.',
      ] },
      { h: 'Optimizer, compressor or minifier?', table: { cap: 'Which cleanup tool does what to your SVG', cols: ['Tool', 'Removes nodes?', 'Rounds numbers?', 'Best for'], rows: [
        ['SVG optimizer', 'Indirectly, via cleanup', 'Yes, safely', 'Everyday cleanup that keeps the artwork identical'],
        ['SVG compressor', 'Aggressively, with precision loss', 'Yes, hard', 'Smallest possible file for the web'],
        ['SVG minifier', 'No', 'Optional', 'Lossless whitespace and comment removal'],
        ['Retracing the source image', 'Yes, at the source', 'Not applicable', 'Traces that were over-detailed from the start'],
      ] } },
      { h: "Check you didn’t break the shape", p: [
        'Compare before and after side by side at the largest size the artwork will be used, then once more zoomed into the tightest curve and the thinnest line. Check holes in letters, sharp corners, and any place two shapes meet. If it will be cut, confirm the paths are still closed and the path count is inside your machine software limit before you waste material.',
      ] },
    ],
    faq: [
      ['How many nodes should an SVG have?', 'A simple logo: a few hundred. A detailed illustration: a few thousand. Tens of thousands usually means the trace settings were too detailed for the artwork.'],
      ['Does reducing nodes reduce quality?', 'Only past the point where removed nodes were shaping the curve. Done carefully, the artwork looks identical at normal sizes. Always compare zoomed in before saving over the original.'],
      ['Why does Cricut reject my SVG?', 'Design Space has a path limit (about 5,000 paths) and struggles with very complex files. Retrace with fewer colours and higher speck removal, or simplify the paths, then upload again.'],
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
