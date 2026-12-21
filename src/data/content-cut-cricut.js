// English content for /png-to-svg-for-cricut/ — authored for the Cricut cut-file
// journey (Design Space upload, Make It, mirror, material, weeding), not templated
// from other tool pages. Machine sizes checked against Cricut's official help and
// machine pages on 2026-12-21; anything not confirmed there is phrased as a
// starting point to test-cut, never as an official limit.
module.exports = {
  lead: 'Turn a PNG, JPG or WebP into a layered SVG sized for your Cricut, with a weedability check at the final cut size before you waste vinyl finding out.',
  desc: 'Free PNG to SVG for Cricut: 2–8 colour layers, exact cut width, weedability check, layered SVG, DXF and per-layer ZIP for Design Space.',
  def: 'A PNG to SVG converter for Cricut traces flat artwork into real cut paths, one layer per colour, at the width you will actually cut. That is the difference between a picture Design Space can only print and a file it can send to the blade.',
  how: [
    ['Trace colours into layers', 'The image is reduced to 2–8 flat colours, each traced into closed paths — one layer, one mat of material.', 'Colour quantise · per-colour trace', 'pal'],
    ['Stack or slice the layers', 'Stacked layers sit on a solid base, forgiving to align. Sliced (knockout) layers fit edge to edge, for inlays and Infusible Ink.', 'Stacked · sliced knockout', 'vec'],
    ['Size it for your machine', 'Set cut width in inches or millimetres, pick Joy, Explore, Maker or a custom maximum, and the file opens at cutting size.', 'Cut width · machine preset', 'wire'],
    ['Check it will weed', 'At final size it flags tiny pieces, thin lines and narrow gaps, and warns on high path counts.', 'Weedability cut-check', 'compare:Before|After'],
  ],
  why: ['Why a cut file is not just an SVG', [
    ['Layers are mats', 'Design Space cuts one colour at a time; separate layers let you load each material colour in turn.'],
    ['Size changes everything', 'Detail that weeds at 10 inches can tear at 3. Checking at your real cut width catches it first.'],
    ['Paths, not pixels', 'A PNG wrapped in an SVG still prints as a picture. Traced paths are what the blade follows; O and A holes stay holes.'],
  ]],
  pdef: 'Set the size before judging detail — the cut-check only means something at final size.',
  steps: [
    ['Add your image', 'Drop in a PNG, JPG or WebP, or press Sample first. Bold, flat artwork traces cleanest.', 'Start with the largest, cleanest version you have.'],
    ['Pick colours and layer style', 'Choose 2–8 colours, stacked for easy alignment or sliced for exact fit. One layer should mean one material colour.', 'Fewer colours almost always weed better.'],
    ['Set cut width and machine', 'Enter finished width in inches or millimetres, select your machine, and fix what the weedability warnings name.', 'If it warns, cut bigger or simplify — do not just hope.'],
    ['Download and upload', 'Download the layered SVG, the DXF, or the per-layer ZIP. Registration marks are optional.', 'Keep the SVG grouped when you upload it.'],
  ],
  cdef: 'Mat sizes are Cricut\u2019s published sizes; the rest are starting settings — test-cut on scrap first.',
  table: {
    cap: 'Starting settings by design type, material and machine',
    cols: ['Design type', 'Material', 'Machine', 'Start with'],
    rows: [
      ['Logo or clipart decal', 'Adhesive vinyl', 'Explore / Maker, 12×12 in mat', '2–4 colours, stacked, width up to 11.5 in'],
      ['T-shirt graphic', 'Iron-on (HTV)', 'Explore / Maker, 12×12 in mat', '2–4 colours, stacked, Mirror on for every mat'],
      ['Small labels and cards', 'Adhesive vinyl / cardstock', 'Joy, 4.5×6.5 in mat', '2–3 colours, keep width inside the 4.5 in mat'],
      ['Layered paper art', 'Cardstock', 'Explore / Maker, 12×12 or 12×24 in mat', '3–6 colours, stacked, registration marks on'],
      ['Mug or coaster design', 'Infusible Ink', 'Explore / Maker', '2–4 colours, sliced, Mirror on, no overlap'],
      ['Stencil', 'Stencil vinyl / Mylar', 'Any, sized to the blank', '2 colours, sliced, bridges kept wide'],
    ],
  },
  bars: {
    title: 'Typical layers by project type',
    cap: 'More layers mean more mats, more weeding, more misalignment.',
    rows: [['Stencil or silhouette', 2], ['Vinyl decal', 3], ['Iron-on shirt graphic', 4], ['Layered cardstock art', 6]],
    max: 8,
    unit: 'layers',
  },
  sections: [
    {
      h: 'Cut file or Print Then Cut? Decide before you trace',
      p: [
        'Trace when the design is flat shapes to cut from vinyl, iron-on, cardstock or stencil material. Choose Print Then Cut for gradients, shading or photographs — a watercolour sticker, say: Design Space prints it, reads its registration marks, and cuts around the outside. Tracing that into 2–8 colours throws away what makes it look good, and the printable area is smaller than the sheet because the sensor marks need room, so follow Design Space\u2019s size warning for your paper.',
        'Test: if you can name every colour and would buy a sheet of each, trace it; if not, print it. Simple black artwork may only need our <a href="/black-and-white-image-to-svg-converter/">black and white image to SVG converter</a>, and flat clip art usually traces well with the <a href="/clipart-to-svg-converter/">clipart to SVG converter</a>.',
      ],
    },
    {
      h: 'From download to Make It: the Design Space walkthrough',
      p: [
        'In Design Space: Upload → Upload Image → pick the layered SVG → Insert. Check Layers — one per colour, still grouped; ungrouping early is how layers drift. The file carries your cut width, but confirm it on the canvas.',
        'Select Make It: Design Space separates mats by colour. Check each material size matches your sheet, and turn Mirror on for iron-on and Infusible Ink, cut liner-side down so the design must be reversed to read correctly once pressed. Mirror is per mat and may switch on automatically with the material — look anyway. Then pick the matching material setting and test-cut on scrap.',
      ],
      list: [
        'Upload → Upload Image → layered SVG → Insert.',
        'Layers: one per colour, still grouped; confirm finished width.',
        'Make It → check each mat and material size.',
        'Mirror on for iron-on and Infusible Ink, every mat.',
        'Pick the real material setting, test-cut, then cut.',
      ],
    },
    {
      h: 'Weedability: checked at your final size',
      p: [
        'Weeding — pulling away everything that is not your design — is where cut files fail, and whether detail tears depends on finished size. So this tool checks at your cut width, not a default.',
        'Three problems, each with a fix. Tiny pieces lift with the waste: remove, merge, or cut bigger. Thin lines tear while weeding: thicken them, drop a colour, or increase width. Narrow gaps trap waste: widen spacing or simplify. Pieces around a millimetre or narrower at final size deserve suspicion on vinyl — a warning is a prompt to test-cut, not a verdict.',
        'High path counts also warn: detailed traces slow Design Space and uploads can fail. Fewer colours help; see <a href="/guides/how-to-reduce-svg-nodes/">how to reduce SVG nodes</a>.',
      ],
    },
    {
      h: 'Troubleshooting: the failures everyone hits once',
      p: ['Most problems are the file, the size, or one forgotten toggle — check these before the blade.'],
      list: [
        'Print image / will not cut: the SVG holds a picture, not paths. Re-trace here; set operation to Cut.',
        'Double lines: an outline around a fill traced both edges. Simplify, reduce colours, or delete the duplicate layer.',
        'Tiny pieces everywhere: noisy source or cut too small. Cleaner image, fewer colours, re-check warnings.',
        'O/A/e holes fill in: counters too small, or letter insides kept as a layer. Cut bigger, bolder lettering, transparent insides.',
        'Layer gaps: sliced layers fit exactly, so shifts show background. Use stacked or registration marks.',
        'Too many paths: reduce colours and detail, remove specks.',
        'Backwards iron-on: Mirror was off on that mat. Check every mat and re-cut.',
        'Too wide: 12×12 in mats cut at most 11.5 in wide; Joy mats are 4.5 in. Shrink or set your preset.',
      ],
    },
    {
      h: 'Material notes: vinyl, iron-on, cardstock, Infusible Ink, stencil',
      p: [
        'Vinyl is the forgiving default: stacked, unmirrored, transfer tape to apply. Iron-on is cut liner-side down and mirrored; keep shirt graphics lean, as layers add thickness. Cardstock loves stacked layers and registration marks, punishes thin bridges. Infusible Ink needs sliced, mirrored, no overlap — sheet colour is not pressed colour. Stencils need wide bridges. For colour separation beyond one project, the <a href="/layered-svg-maker/">layered SVG maker</a> makes the same layers for any cutter or laser.',
      ],
      table: {
        cap: 'Material starting points (test-cut to confirm)',
        cols: ['Material', 'Layers', 'Mirror', 'Watch out for'],
        rows: [
          ['Adhesive vinyl', 'Stacked', 'No', 'Tiny pieces lifting with the waste'],
          ['Iron-on (HTV)', 'Stacked, few colours', 'Yes, every mat', 'Thick stacks, backwards text'],
          ['Cardstock', 'Stacked + registration marks', 'No', 'Thin bridges tearing'],
          ['Infusible Ink', 'Sliced, no overlap', 'Yes', 'Gaps showing the blank through'],
          ['Stencil vinyl', 'Sliced, wide bridges', 'Depends on use', 'Letter centres falling out'],
        ],
      },
    },
    {
      h: 'Stacked, sliced and registration marks',
      p: [
        'Stacked layers put a solid base underneath, hiding small alignment errors — right for vinyl, iron-on and paper. Sliced (knockout) layers share exact edges: thinner, and necessary where overlap would show or block transfer (Infusible Ink, inlays), but no base forgives a shift.',
        'Registration marks sit outside the design on each layer: cut with every colour, align to them, weed away. If your software prefers DXF (Silhouette Studio Basic), download it here or use the <a href="/png-to-dxf-converter/">PNG to DXF converter</a>; the per-layer ZIP suits cutting each colour as its own job.',
      ],
    },
    {
      h: 'Machine sizing without the guesswork',
      p: [
        'Explore and Maker use 12×12 in and 12×24 in mats; Cricut states the maximum cutting area on a 12×12 in mat is 11.5×11.5 in. Joy and Joy 2 mats are 4.5×6.5 in and 4.5×12 in, so Explore-sized designs will not fit a Joy. Pick your preset and the tool warns before you download an uncuttable width.',
        'Length is flexible (12×24 in mat, or matless Smart Materials where supported); width is the hard limit. Too wide? Cut in sections, splitting at a natural gap, not through a face or word.',
      ],
    },
  ],
  faq: [
    ['Why does Design Space treat my SVG as a print image?', 'It holds a picture, not paths, or operation is Print Then Cut. This tool outputs paths — check operation is Cut.'],
    ['How many colours should I choose?', 'The fewest that read as the design — two to four for most decals and shirts. Extra colours mean extra mats and weeding.'],
    ['Stacked or sliced layers — which one?', 'Stacked for vinyl, iron-on, cardstock. Sliced for Infusible Ink, inlays, stencils.'],
    ['What size will the SVG open at in Design Space?', 'Your set cut width; confirm on canvas. A 12×12 in mat cuts at most 11.5 in wide.'],
    ['Do I need to mirror the design?', 'Only iron-on and Infusible Ink, every mat. Vinyl and cardstock are not mirrored.'],
    ['Can I use the DXF or per-layer ZIP instead?', 'Yes — DXF for Silhouette Studio Basic and similar; ZIP for one file per colour.'],
    ['What images make bad cut files?', 'Photos, gradients, shadows, tiny text. Bold flat artwork cuts best; print the rest.'],
  ],
};
