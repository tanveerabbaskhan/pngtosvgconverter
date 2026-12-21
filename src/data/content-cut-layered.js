// English content for /layered-svg-maker/ — authored from competitor-gap blueprint.
// Layer mechanics only: image -> layers AND SVG -> split layers, stacked vs
// knockout, per-layer SVG/DXF, registration marks, mat-fit, batch ZIP.
// No HEIC claim (not shipping). Sizes/counts are guidance, not measured stats.
module.exports = {
  lead: "Turn a flat image into one cut layer per color, or split an SVG you already have into tidy color layers. Set the exact width, choose stacked or knockout, and download each layer as SVG or DXF.",
  desc: "Free layered SVG maker: split an image or SVG into color layers, stacked or knockout, exact size in inches or mm, per-layer SVG and DXF downloads.",
  def: "A layered SVG holds a design as separate groups of paths, one group for each color of material you plan to cut. Each color then goes on its own sheet of vinyl, iron-on or cardstock, bottom layer first. This tool builds layers two ways: tracing a flat image into color regions, or separating paths already inside an existing SVG.",
  how: [
    ["Group the picture by color", "The image is reduced to the colors on the 2 to 12 slider, then each region is traced as its own layer. Fewer colors cut and weed more cleanly.", "Color reduction · trace", "pal"],
    ["Split an SVG you already have", "An existing SVG has its paths separated by fill color and group: one layer per color, no retracing.", "SVG paths · by color/group", "wire"],
    ["Decide how layers overlap", "Stacked keeps layers whole, upper colors sitting on the layer below. Knockout cuts the upper shape out of the layer beneath: side by side, one thickness.", "Stacked · knockout", "compare:Stacked|Knockout"],
    ["Size it, export per layer", "Set width in inches, cm or mm, add registration marks if wanted, then download the all-layers SVG, single layers, or a per-layer ZIP.", "in · cm · mm · ZIP", "file:SVG|layered"]
  ],
  why: ["Why build layers here instead of in your cutting software", [
    ["Both starting points", "Trace a picture, or split a downloaded SVG, in one place."],
    ["A file you keep", "SVG and DXF per layer, not layers locked in one app: Cricut, Silhouette, Brother or laser."],
    ["Problems shown early", "Path and node counts expose an over-detailed color before it wastes vinyl."]
  ]],
  pdef: "Four steps, from flat picture or tangled SVG to layers in cutting order. Color count and stacked-or-knockout matter most.",
  steps: [
    ["Add an image or an SVG", "An image to trace, or an SVG to split by color and group. No file handy? Load the sample image.", "Flat, bold artwork layers better than a detailed photo."],
    ["Set colors, clean the layers", "Set 2 to 12 colors, turn on remove background so the backdrop is not cut as a rectangle, and hide layers to check what sits underneath.", "Start low: most vinyl designs work at 2 to 5 colors."],
    ["Choose overlap and size", "Pick stacked or knockout, enter width in inches, cm or mm, and add registration marks if alignment worries you.", "Check the width against your mat below."],
    ["Download the layers", "All-layers SVG, per-layer SVG or DXF, or the ZIP with both. Several designs at once: batch into one ZIP.", "Silhouette Studio Basic cannot open SVG; use DXF there."]
  ],
  cdef: "Width decides mat fit and finished size on a shirt or tumbler. Practical maximum widths below allow a small edge margin; treat them as guidance and confirm against your mat.",
  table: {
    cap: "Mat sizes and practical maximum design width (guidance — check your mat)",
    cols: ["Mat", "Mat size", "Largest practical width", "Typical use"],
    rows: [
      ["Cricut Joy", "4.5 × 6.5 in (114 × 165 mm)", "About 4.25 in (108 mm)", "Labels, small decals, cards"],
      ["Cricut Joy Xtra", "8.5 × 12 in (216 × 305 mm)", "About 8.25 in (210 mm)", "Decals, small shirt designs"],
      ["Explore / Maker", "12 × 12 in (305 × 305 mm)", "About 11.5 in (292 mm)", "Shirts, signs, shadow boxes"],
      ["Explore / Maker long", "12 × 24 in (305 × 610 mm)", "About 11.5 in wide, longer than tall", "Banners, long decals"]
    ]
  },
  bars: {
    title: "Typical layer counts by design type",
    cap: "Typical guidance, not a measured limit: most designs sit well below the 12-color maximum, and fewer layers weed and align more easily.",
    rows: [["Simple logo", 2], ["Tumbler decal", 3], ["Iron-on shirt design", 4], ["Cardstock shadow box", 5], ["Detailed clipart", 8]],
    max: 12,
    unit: "layers"
  },
  sections: [
    {
      h: "Two ways in: trace an image, or split an SVG",
      p: [
        "Most layered tools accept only a picture, leaving nowhere to go when a downloaded SVG arrives as hundreds of loose pieces in near-identical colors. Here both inputs land in the same layer list. An image is traced region by region; an SVG is not retraced, its paths are grouped by fill color and existing group, edges preserved exactly.",
        "That second route is the repair job: 23 shades of red become one layer when you drop the color count, and path/node counts show which color carries the detail. Flat artwork traces best, so <a href='/clipart-to-svg-converter/'>clipart</a> and simple <a href='/logo-to-svg-converter/'>logos</a> layer cleaner than photographs, where gradients force invented boundaries."
      ]
    },
    {
      h: "Stacked or knockout? Decide by material",
      p: [
        "Stacked: every layer complete, upper colors pressed onto the whole layer below. Knockout: the upper shape cut out of the layer beneath, each color touching the surface, one material thick. The material decides."
      ],
      table: {
        cap: "Stacked vs knockout by material (general guidance)",
        cols: ["Material / project", "Usually choose", "Why"],
        rows: [
          ["Iron-on (HTV) shirt", "Stacked", "Layers press onto each other; keep the count low so the design stays flexible."],
          ["Adhesive vinyl decal", "Knockout", "One thickness sits flatter on glass, tumblers and cars, with no overlap ridge."],
          ["Cardstock, shadow boxes", "Stacked", "Each sheet is a full layer; depth comes from spacing sheets apart."],
          ["Infusible Ink", "Knockout", "Colors need direct contact with the blank; overlaps block transfer."]
        ]
      }
    },
    {
      h: "Registration marks: lining layers up without guessing",
      p: [
        "Alignment, not cutting, is where layered vinyl fails. Registration marks add small squares at the same position on every layer: cut each color with its squares, line them up under transfer tape, peel them away last. They are in every per-layer file, SVG and DXF.",
        "They double as a scale check: measure a square after importing, and if its known size is wrong, the import rescaled your design. Fix a wrong swatch in the <a href='/svg-color-changer/'>SVG color changer</a> rather than rebuilding layers."
      ]
    },
    {
      h: "Batch work: team shirts and repeat orders in one ZIP",
      p: [
        "Fine for one shirt, painful for twelve. Batch mode applies one color count, overlap choice, width and unit to several images and returns one ZIP, a folder per design with per-layer SVG and DXF. A team order where only the name changes becomes one download.",
        "Check the most detailed design first; it weeds worst. One shared width also gives long and short names different heights. For Design Space upload steps, see <a href='/png-to-svg-for-cricut/'>PNG to SVG for Cricut</a>."
      ]
    },
    {
      h: "Troubleshooting layered files",
      p: ["Most layer problems have a short list of causes:"],
      list: [
        "Layers merged into one color: flattened on import, or two fills nearly identical. Ungroup after uploading; if still merged, lower the color count.",
        "White rectangle cuts around the design: the background became a layer. Turn on remove background, hide layers to confirm none is full-size. This also clears enclosed white in O, A and R.",
        "Imports huge or tiny: width set in one unit, read in another, often mm as inches. Re-enter with the right unit; verify against the registration squares.",
        "Too many paths / file refused: detailed traces can pass Design Space's 5,000-path limit. Lower colors, simplify art, or upload per-layer files separately.",
        "One layer is just specks: edge blending made a near-duplicate color. Drop the count by one, or hide that layer."
      ]
    },
    {
      h: "Selling what you make, and using the files anywhere",
      p: [
        "Files made here from your own artwork are yours, including on products you sell; no licence tier unlocks commercial use. That covers the file, not the art inside it: tracing someone else's character does not make it yours. Use art you drew, bought commercially, or public domain.",
        "SVG and DXF per layer means one ZIP serves Cricut today, Silhouette or laser later. Studio Basic cannot open SVG, so take DXF there; for single-color DXF only, the <a href='/png-to-dxf-converter/'>PNG to DXF converter</a> is shorter."
      ]
    }
  ],
  faq: [
    ["Can an SVG actually have layers, and will Design Space keep them separate?", "Yes: one named group per color, bottom layer first. Design Space keeps them separate if you ungroup rather than flatten; each group takes its own material color."],
    ["How many colors for vinyl, and for iron-on?", "Vinyl: 2 to 5 colors covers most decals. Iron-on: 2 to 4 stacked layers, since each adds stiffness and a press. Twelve suits cardstock, but more layers means more weeding."],
    ["Why more colors than my image has?", "Edge blends, especially in JPGs, look like extra colors to a tracer. Lower the slider and they fold into the nearest real color."],
    ["Stacked or knockout for iron-on, a car decal and cardstock?", "Iron-on stacks. Car and tumbler decals knock out, one thickness flat. Cardstock and shadow boxes stack by nature."],
    ["Why is the background cutting as a rectangle?", "It was traced as its own layer. Turn on remove background and hide layers to confirm no full-size rectangle remains."],
    ["Silhouette Studio Basic will not open my SVG. What now?", "Use DXF: every layer downloads in both formats, and Basic opens DXF. Measure a registration square after importing to confirm the width."],
    ["Can I split an SVG I already have, or convert a batch at once?", "Both. Existing SVGs split by color and group, unretraced. Several images share one batch setting and return as a single ZIP."]
  ]
};
