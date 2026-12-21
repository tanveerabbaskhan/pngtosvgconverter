// Cache-busting for /assets/*: browsers and the CDN edge can hold an old
// style.css/JS after a deploy, which once left the cut-tool preview blank
// (new HTML + stale CSS missing the .cut-viewer rules). Version every asset
// URL with a content hash so a changed file always gets a fresh URL.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DIR = path.join(__dirname, '..', '..', 'public', 'assets');
const cache = {};

function assetUrl(name) {
  if (!cache[name]) {
    try {
      const buf = fs.readFileSync(path.join(DIR, name));
      cache[name] = 'assets/' + name + '?v=' + crypto.createHash('sha1').update(buf).digest('hex').slice(0, 10);
    } catch {
      cache[name] = 'assets/' + name;
    }
  }
  return cache[name];
}

module.exports = { assetUrl };
