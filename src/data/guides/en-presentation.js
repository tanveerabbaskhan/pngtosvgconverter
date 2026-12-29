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
