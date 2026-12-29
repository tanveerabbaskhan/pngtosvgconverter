// T5 additions: measured worked example + decision/checklist section + extra FAQs
// for the five thinnest SVG tools. Numbers measured 2026-12-30 with a local
// script on constructed test files (badge icon, check icon, flat vs detailed
// 1200x800 test graphics, editor-export style SVG). Method stated in copy.
const ADD = {
'svg-to-webp-converter': {
 sections:[
  {h:'Worked example: when WebP wins and when it doesn\'t',
   p:['We rendered two test graphics at 1200×800 and encoded each one four ways. The first was a flat badge: one blue background, a white circle and white peaks, the kind of artwork most SVG logos look like. The second was a detailed, photo-like scene with hundreds of soft overlapping shapes. The results point in opposite directions, which is exactly why the size tile matters more than any rule of thumb.'],
   table:{cap:'Measured export sizes for two 1200×800 test graphics',cols:['Export','Flat badge','Detailed scene'],rows:[
    ['PNG','9,551 bytes','448,278 bytes'],
    ['WebP quality 90','11,874 bytes','59,928 bytes'],
    ['WebP quality 80','9,852 bytes','38,938 bytes'],
    ['WebP quality 70','9,136 bytes','31,812 bytes'],
    ['JPG quality 90','34,113 bytes','104,956 bytes']]},
   list:['Flat artwork: PNG won. At quality 80 the WebP was slightly larger than the PNG, because flat colour compresses almost perfectly in PNG and lossy WebP still has to describe every edge.','Detailed artwork: WebP won by a lot. At quality 80 it was 38,938 bytes against 448,278 for PNG, about 91% smaller, and well under half the JPG size.','So don\'t assume WebP is automatically the smallest export. Export once, read the size tile, and compare with PNG if your artwork is flat.']},
  {h:'Choosing WebP settings without guessing',
   p:['Start from what the artwork is, not from a favourite quality number.'],
   list:['Flat logo, icon or diagram: try PNG first. Use WebP only if the size tile beats it, or if you need transparency plus a smaller file than PNG gives you.','Gradients, shadows and photo-like detail: WebP at quality 80 is a good first export. Drop to 70 if the size is still too big and the preview still looks clean.','Text and thin lines: stay at quality 90 or above, or use PNG. Lossy compression puts faint artefacts around sharp letter edges first.','Retina screens: export at 2× scale, then lower quality to win the bytes back. A 2× WebP at quality 80 usually looks sharper than a 1× PNG and weighs less.','Keep the SVG as your master file. WebP is a delivery format, so you can\'t edit shapes or scale it up cleanly later.']}],
 faq:[['Is quality 100 lossless?','No. The browser encoder used here is lossy at every quality setting, including 100. Quality 100 keeps the most detail but can still change pixels slightly, and the file is often larger than a PNG of flat artwork.'],
      ['Why does my WebP look fuzzy around text?','Lossy compression spends its budget on smooth areas and smears sharp edges. Raise quality to 90 or more, export at 2× scale, or use PNG for text-heavy artwork.'],
      ['Should I replace my SVG with WebP on a website?','Only where SVG won\'t work, such as some email clients, app stores and social uploads. On a normal web page the SVG itself is usually smaller and stays sharp at every size.']]
},
'svg-to-base64-converter': {
 sections:[
  {h:'Worked example: the real cost on a small icon',
   p:['We took a 24×24 check-circle icon, 227 bytes of SVG, and encoded it both ways. Base64 is often described as 33% overhead, but on a tiny icon the data URI prefix itself is a fixed cost, so the real overhead is higher.'],
   table:{cap:'Measured sizes for a 227-byte check icon',cols:['Form','Bytes','Against the SVG'],rows:[
    ['SVG source','227','The original'],
    ['Base64 data URI','330','45% larger, prefix included'],
    ['URL-encoded data URI','344','52% larger before gzip'],
    ['SVG after gzip','179','What a server would send'],
    ['Base64 after gzip','276','Still the heaviest option'],
    ['URL-encoded after gzip','211','Closest to the source']]},
   list:['The 26-character prefix data:image/svg+xml;base64, is charged on every icon, so the smaller the SVG, the worse Base64 looks.','URL-encoded text looks bigger raw, but it gzips far better because the markup stays readable and repetitive. If your CSS or HTML is gzipped, and most servers do that, URL-encoded usually wins.','Minifying first still helps: the same icon pasted with line breaks was 236 bytes, so nine bytes of whitespace would have been encoded and shipped for nothing.']},
  {h:'Where Base64 is the right choice, and where it isn\'t',
   p:['Base64 earns its overhead when the receiving system can\'t take a file or a URL-encoded string. Everywhere else, compare first.'],
   table:{cap:'Choosing an embedding form by destination',cols:['Destination','Use','Why'],rows:[
    ['CSS background-image','URL-encoded','Smaller after gzip, and you can still read and tweak the code'],
    ['HTML img src','URL-encoded','Same reason, plus no extra request for a tiny icon'],
    ['JSON or an API payload','Base64','Safe inside strings, no escaping surprises'],
    ['A tool that asks for Base64','Base64','Some design and email tools only accept this form'],
    ['Email','Neither, host a PNG','Many email clients block data URIs, so a hosted image is safer'],
    ['A logo reused on every page','A separate SVG file','Data URIs can\'t be cached, so the bytes repeat in every page']]}}],
 faq:[['Can I use a Base64 SVG in email?','It\'s risky. Many email clients block data URIs entirely, so the image shows as broken. Host a PNG and link to it instead.'],
      ['Does embedding hurt caching?','Yes. A separate SVG file is downloaded once and cached. A data URI is part of the CSS or HTML, so its bytes are sent again with every page that includes it. That is fine for one small icon and wasteful for a logo in a shared stylesheet used site-wide, unless the stylesheet itself is cached.'],
      ['Can I turn Base64 back into an SVG file?','Yes. Base64 is just an encoding, not encryption. Any Base64 decoder, or this site\'s viewer after decoding, gives you the original SVG text back exactly.']]
},
'svg-code-formatter': {
 sections:[
  {h:'Worked example: one line in, eleven lines out',
   p:['We formatted a minified badge icon: a gradient, a circle and a mountain path on a single line. The numbers show what formatting costs, which is very little, and why you would never ship the formatted version to a website.'],
   table:{cap:'Measured formatting cost on a badge icon',cols:['Version','Lines','Bytes','After gzip'],rows:[
    ['Minified input','1','426','281'],
    ['Formatted, 2-space indent','11','466','295']]},
   list:['Formatting added 40 bytes, about 9%, and gzip clawed most of it back: 295 bytes against 281. Indentation is cheap because it repeats.','What you gain is structure. In the formatted version you can see at a glance that the gradient lives in defs, that the rect, circle and path are siblings, and where a stray closing tag would break the nesting.','The depth count in the tool tells the same story. If most lines sit at depth 4 or deeper, the file is probably wrapped in editor groups you could flatten.']},
  {h:'Formatting checklist for real projects',
   p:['A formatter only moves whitespace, but where you use it in your workflow matters.'],
   list:['Format before code review, not before shipping. Reviewers read the formatted version; visitors should get the minified one. Run the minifier as the last step.','Match your project style: 2 spaces is the common default for SVG in web projects, 4 spaces suits print and desktop work, and tabs match codebases that already use them.','Switch on one attribute per line when a tag has a long path or transform. Diffs then show the one attribute that changed instead of the whole line.','Watch text elements. Whitespace inside a text node can change how words are spaced, especially with xml:space="preserve". If your SVG has live text, compare the preview after formatting.','If formatting reveals a structure you didn\'t expect, such as everything nested inside one group, fix that in your editor rather than by hand-editing the formatted output.']}],
 faq:[['How much bigger does formatting make the file?','On our measured badge icon it added 40 bytes on 426, about 9%, and only 14 bytes after gzip. Heavily nested files grow a little more, but indentation compresses so well that the shipped cost is small. You should still minify before publishing.'],
      ['Should I format or minify first?','Format first while you work, so you can read and edit the code. Minify last, when the file is finished. They are opposite ends of the same workflow, not rivals.'],
      ['Can formatting change text spacing?','It can in one case: whitespace inside a text element. Browsers collapse most of it, but xml:space="preserve" keeps it exactly. If your SVG contains live text, check the preview after formatting.']]
},
'svg-minifier': {
 sections:[
  {h:'Worked example: a pretty-printed badge, minified',
   p:['We built the kind of file an editor hands you: an XML declaration, a generator comment, a metadata block, Inkscape attributes, a title, and a badge drawn with a rect, a circle and a path, all indented with section comments. Then we minified it with the default switches.'],
   table:{cap:'Measured minification of an editor-style badge SVG',cols:['Version','Bytes','After gzip'],rows:[
    ['As exported','736','432'],
    ['Minified, defaults','271','210']]},
   list:['That is 63% smaller raw, and the gzipped size more than halved, from 432 to 210 bytes. Most of the saving was not whitespace. It was the metadata block and editor attributes that browsers never read.','The title survived, because it is kept by default. Screen readers use it, and at 30 bytes it is cheap insurance.','Notice what minifying didn\'t need: no numbers were rounded and no shapes were touched, so the badge renders identically. That is the line between minifying and optimizing.']},
  {h:'Before you minify: a short safety checklist',
   p:['Lossless doesn\'t mean thoughtless. Four things are worth checking first.'],
   list:['Licence comments: the minifier removes all comments, including a licence or attribution comment an icon set may require you to keep. If your SVG came with one, note it down and re-add it, or keep the licence in your project files.','IDs and classes: they are not renamed or removed, so CSS and JavaScript that target them keep working. That is a deliberate difference from aggressive optimizers.','Live text: whitespace between tags is safe, but check any text element that relies on preserved spaces after minifying.','Keep your editable master. Minify a copy for the website and keep the formatted original in your project, so the next edit starts from readable code.']}],
 faq:[['Does the minifier remove licence comments?','Yes, it removes every comment, including licence and attribution comments. If an icon licence requires the notice to stay with the file, re-add it after minifying or keep the notice in your project documentation.'],
      ['Can I minify an SVG that sits inline in HTML?','Yes, and it is where minifying helps most, because inline SVG bytes are part of the page weight. Paste the SVG here, minify it, and paste the result back. Keep the IDs your CSS or JavaScript uses; they are preserved.'],
      ['If the server gzips everything, is minifying still worth it?','Yes. In our measured example the gzipped size fell from 432 to 210 bytes, because metadata and editor data don\'t compress away to nothing. Gzip shrinks what is left; minifying removes what shouldn\'t be there.']]
},
'svg-metadata-remover': {
 sections:[
  {h:'Worked example: what an editor export was hiding',
   p:['We built an Inkscape-style export of a simple badge: a rect, a circle and a path. The artwork itself is tiny, but the file around it carried a creator name, a date, a document filename, window settings and a project tag. Here is where the bytes were, category by category, measured as each switch removed its share.'],
   table:{cap:'Measured hidden data in a 1,310-byte editor export',cols:['Category','Bytes removed'],rows:[
    ['Editor data: namedview, Inkscape and Sodipodi attributes','408'],
    ['Metadata block: creator, title, date','394'],
    ['Title and desc','75'],
    ['Comments','58'],
    ['XML declaration','55'],
    ['data-* attributes','31'],
    ['Artwork left behind','289']]},
   list:['With the default switches, which keep title, desc and data-* attributes, the file drops from 1,310 to 395 bytes. That is about 70% of the file gone without touching a single shape.','The two biggest categories are the ones you never see in the artwork: editor window state and RDF metadata. Together they were 802 of the 1,310 bytes.','One field deserves a look before you delete it: the document name. In real exports it is often a full file path from the designer\'s computer, which is exactly the kind of detail you don\'t want to publish.']},
  {h:'What to check before you share an SVG',
   p:['Cleaning is quick, but two categories carry obligations, not just bytes.'],
   list:['Licence and attribution: metadata sometimes holds the licence and creator credit an icon set requires. Removing it can break the licence terms, so check first and keep the credit where the licence asks for it.','Title and desc: these are accessibility text, not clutter. Keep them unless you provide the description another way. They are off by default here for that reason.','data-* attributes: your own JavaScript may read them. They are also off by default; only strip them from files you received, not files your site depends on.','IDs stay put. Gradients, clips and CSS often reference them, so this tool never removes or renames IDs.','After cleaning, open the file once in the viewer or your editor. The picture should be unchanged; only the invisible parts are gone.']}],
 faq:[['Does removing metadata break the licence of a downloaded icon?','It can, if the licence requires attribution to stay inside the file. Check the licence first. Many sets only ask for credit on the page or in your project, but some want the notice kept with the artwork.'],
      ['What personal details can an SVG leak?','Creator names, document filenames and sometimes full folder paths from the designer\'s computer, plus dates, software versions and project notes. None of it is visible in the picture, which is why it gets shared by accident.'],
      ['Why are IDs never removed?','Because other parts of the file point at them. Gradients, clip paths, masks and CSS rules reference IDs by name, so deleting one can break the artwork. Metadata removal only targets data nothing renders from.']]
}
};
module.exports = ADD;
