// English content for /svg-to-dxf-converter/ — geometry/scale-first, from competitor-gap blueprint.
module.exports = {
  lead: 'Convert SVG to DXF at the exact width you set, in millimetres or inches, with layers kept by colour or group and a preflight check before you cut. No account, no upload: conversion runs in your browser.',
  desc: 'Free SVG to DXF converter: exact mm/inch size, 96/72/90 DPI handling, layers by colour, batch ZIP and preflight check for Silhouette and LightBurn.',
  def: 'An SVG to DXF converter rewrites vector outlines as DXF polylines for cutting, laser and CAD software. The hard part is scale: SVG sizes are often unitless, while a cutter needs a real physical width.',
  how: [
    ['Read the SVG geometry', 'Paths, shapes, groups and transforms are read as outlines. <use> elements are resolved into real copies at each placement.', 'DOMParser · transforms · <use>', 'code:<svg>|<path>'],
    ['Set a real physical size', 'Type an exact width in mm or inches, or keep the saved size. For unitless files, pick the authoring DPI: 96, 72 or 90.', 'Width mm/in · DPI 96/72/90', 'vec'],
    ['Flatten curves, keep layers', 'Curves become short straight polyline segments following the curve closely. Colours and groups stay as separate DXF layers.', 'Polyline flattening · layers', 'wire'],
    ['Declare units and download', 'The DXF header declares its units ($INSUNITS), so importing software knows if numbers mean millimetres or inches. Batches download as one ZIP.', 'DXF · $INSUNITS', 'file:DXF|units declared']
  ],
  why: ['Why convert SVG to DXF here', [
    ['Exact size, not a guess', 'Set the finished width directly; height follows the artwork ratio, so 254 mm does not arrive as 190.5 mm.'],
    ['Layers survive', 'Cut, score and engrave colours stay on separate DXF layers, not one merged outline.'],
    ['Checked before download', 'Preflight flags open paths, duplicates, tiny shapes and skipped text while you can still fix the source.']
  ]],
  pdef: 'Four steps: add the SVG, set the finished width, read the preflight report, then download one DXF or a ZIP of several.',
  steps: [
    ['Add your SVG', 'Drop one or more .svg files, paste SVG code, or load the sample SVG first.', 'Batch files convert together into one ZIP.'],
    ['Set width and units', 'Type the exact width in mm or inches. Keeping a unitless file\u2019s saved size? Choose 96, 72 or 90 DPI to match its source.', 'Illustrator usually needs 72; old Inkscape may need 90.'],
    ['Read the preflight report', 'Check path count, extents, open paths, duplicates, tiny shapes and skipped text.', 'Fix warnings in the source, then reconvert.'],
    ['Download and import', 'Download the DXF or ZIP and import it using the per-software steps below.', 'Measure one known dimension before cutting material.']
  ],
  cdef: 'The table gives each program\u2019s key import setting. The chart compares the scale factors behind common wrong-size errors.',
  table: {
    cap: 'SVG to DXF settings by software',
    cols: ['Software', 'Export units', 'Layers', 'Import note'],
    rows: [
      ['LightBurn', 'mm', 'Per colour', 'Confirm the DXF import unit is mm; assign each layer to cut, score or engrave.'],
      ['Silhouette Studio Basic', 'mm or in, matching Studio', 'Per colour', 'Basic opens DXF, not SVG. Re-set the width in Studio after opening; size is not reliably kept.'],
      ['AutoCAD / Fusion 360', 'mm or in', 'Per colour or group', 'Units are declared in the header; if an older reader ignores them, set drawing units to match.'],
      ['xTool Creative Space', 'mm', 'Per colour', 'Import, confirm the displayed width, then assign each layer a process.']
    ]
  },
  bars: {
    title: 'Wrong-size factors, relative to expected size',
    cap: 'Imported width divided by expected width matching one of these factors means a DPI or unit mismatch, not damaged geometry.',
    rows: [['0.75× (72 read as 96 DPI)', 0.75], ['0.9375× (90 read as 96 DPI)', 0.9375], ['1× (correct)', 1], ['1.333× (96 read as 72 DPI)', 1.333]],
    max: 1.333,
    unit: '×'
  },
  sections: [
    {
      h: 'Wrong size after import? Diagnose it by the ratio',
      p: [
        'Divide the width you got by the width you expected; that ratio names the cause. At 1.333×, a 96 DPI file was read at 72 DPI. At 0.75×, the reverse happened, typical when an Illustrator SVG (72 DPI) is read at the web standard 96 DPI. At 0.9375×, an old Inkscape file authored at 90 DPI was read at 96. At 25.4×, millimetres were read as inches; its mirror, inches read as millimetres, gives about 0.0394×.',
        'Worked example: a unitless SVG 960 px wide is 960 ÷ 96 × 25.4 = 254 mm at 96 DPI. Read at 72 DPI it becomes 338.7 mm, exactly 1.333× too large. Never fix this by dragging corners by eye. Pick the correct DPI here, type the exact finished width so DPI stops mattering, or correct the importer\u2019s units for the 25.4× case. Units are declared in the DXF header ($INSUNITS), but some older readers ignore that declaration.'
      ],
      table: {
        cap: 'Scale-error diagnosis',
        cols: ['You got', 'Likely cause', 'Fix'],
        rows: [
          ['1.333× expected', '96 DPI read at 72 DPI', 'Reconvert at 96 DPI, or set exact width'],
          ['0.75× expected', '72 DPI (Illustrator) read at 96 DPI', 'Reconvert at 72 DPI, or set exact width'],
          ['0.9375× expected', '90 DPI (old Inkscape) read at 96 DPI', 'Reconvert at 90 DPI, or set exact width'],
          ['25.4× expected', 'Millimetres read as inches', 'Set import units to mm'],
          ['0.0394× expected', 'Inches read as millimetres', 'Set import units to inches']
        ]
      }
    },
    {
      h: 'Importing into LightBurn, Silhouette, Fusion and xTool',
      p: [
        'LightBurn: export in millimetres, one layer per colour, then File → Import and confirm LightBurn\u2019s DXF import unit is also millimetres. Assign each arriving layer to cut, score or engrave, and measure the overall width before running the job.',
        'Silhouette Studio Basic: the free edition opens DXF but not SVG, the usual reason for converting. Open the DXF in Studio, then immediately re-set the design width in its size panel, because DXF import there does not reliably preserve size. Only then assign cut settings by layer and check the design fits your mat.',
        'Fusion 360 and AutoCAD: insert or open the DXF and check declared units match your drawing units first. Closed polylines can become sketch profiles; open paths cannot. xTool Creative Space: import in millimetres, verify the displayed width, then set each layer\u2019s process type.'
      ]
    },
    {
      h: 'The preflight report, in plain words',
      p: ['Preflight runs before download, while the source is still open in your editor. It reports path count and extents (the outlines\u2019 real width and height), then flags four fixable problems.'],
      list: [
        'Open paths: ends that do not meet. A cutter makes a slit, not a closed shape, so the piece will not drop out. Close the path in your editor.',
        'Duplicate lines: the same outline stacked on itself. A laser cuts twice and scorches edges; a blade re-cuts the same line. Delete the copy.',
        'Tiny shapes: details smaller than your blade, kerf or bit can reproduce. Enlarge, simplify or remove them on purpose.',
        'Skipped text: text is not converted (below). The count stops lettering vanishing silently.'
      ]
    },
    {
      h: 'Flattening, clipping and text: the honest limits',
      p: [
        'Curves are flattened: every Bézier curve and arc becomes short straight polyline segments. The output contains no true ARC or CIRCLE entities. Fine segments cut smoothly in practice, but a CAD workflow needing an exact arc for machining or measurement will not get one here, and no setting changes that.',
        'Clipping paths are not applied. A shape partly hidden by a clip or mask exports whole, including the part you could not see, so apply or release clips, or crop to real outlines, before converting. Text elements are skipped with a preflight warning, because cut lines need outlines, not font references. Convert text to paths or outlines in Illustrator, Inkscape or Figma first.'
      ]
    },
    {
      h: 'Layers, groups and reused symbols',
      p: [
        'Colour and group structure carry over as DXF layers, so red cut outlines, blue score lines and black engrave areas stay separable in LightBurn, Silhouette Studio or xTool software. Keep the source meaningful: one colour per operation, no decorative colours that become pointless layers.',
        'Reused artwork is expanded. A shape defined once and placed repeatedly with <use> elements becomes a real outline at each position and scale. Nothing stays as a reference importing software might drop, and the preflight path count includes every copy, matching what will actually cut.'
      ]
    },
    {
      h: 'Batch conversion and pasted code',
      p: [
        'Add several SVGs at once; each converts with the same width, unit and DPI settings and downloads in a single ZIP. That suits matching parts, a split sticker sheet or a folder of laser icons. Check preflight per file: one open path in one part is easy to miss in a batch.',
        'No file yet? Paste SVG code, including code from an AI assistant, or load the sample SVG to inspect layers and preflight first. Pasted code rarely carries a trustworthy physical size, so set the width yourself.'
      ]
    },
    {
      h: 'Related tools for the next step',
      p: [
        'Only have a picture, not vector artwork? Use the PNG to DXF converter (/png-to-dxf-converter/), which traces images into cut outlines. Resize an SVG before converting with the SVG resizer (/svg-resizer/), inspect its layers and size in the SVG viewer (/svg-viewer/), or build one-colour-per-layer artwork in the layered SVG maker (/layered-svg-maker/), whose layers this converter preserves in DXF.'
      ]
    }
  ],
  faq: [
    ['Is it free, and are files uploaded?', 'Yes, free with no account. Conversion runs in your browser, so files are not uploaded to a server.'],
    ['Why did my DXF import at the wrong size?', 'Usually a DPI or unit mismatch: 1.333× or 0.75× is a 96/72 DPI mix-up, 0.9375× a 90 DPI file, 25.4× millimetres read as inches. Reconvert with the right DPI or an exact width.'],
    ['Does it work for Silhouette Studio Basic?', 'Yes. Basic opens DXF but not SVG. After opening, re-set the design width in Studio, which does not reliably keep DXF size.'],
    ['Will layers and colours be kept?', 'Layers are preserved by colour and group. DXF layer colours are approximate, so rely on layer separation, not exact colour values.'],
    ['What happens to text?', 'Text elements are skipped, with a preflight count. Convert text to outlines in your editor first, then reconvert.'],
    ['Are curves exported as true arcs?', 'No. Curves are flattened into short polyline segments that cut smoothly, but there are no true ARC or CIRCLE entities.'],
    ['Can I convert several files at once?', 'Yes. Add multiple SVGs, apply one size and unit setting, check each preflight report, and download one ZIP.']
  ]
};
