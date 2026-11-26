#!/usr/bin/env node
// Builds the site into public/. The trip page is encrypted, so the public Vercel address shows only a lock screen.
//
//   node build.js            build with the key in .trip-key (or the TRIP_KEY environment variable)
//   node build.js --plain    also write preview.html, unencrypted, for looking at locally (never commit it)
//
// The key is the part after "#k=" in the trip link. It is never written into public/ or committed.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = __dirname, SRC = path.join(ROOT, 'src'), OUT = path.join(ROOT, 'public');
const SALT = 'sr3J1EEcIE8rN44/NIZ4kA==';      // same salt as the Paris trip app, so the same passphrase opens both
const trip = require('./src/trip');
const render = require('./src/render');

function readKey() {
  let k = process.env.TRIP_KEY;
  if (!k && fs.existsSync(path.join(ROOT, '.trip-key'))) k = fs.readFileSync(path.join(ROOT, '.trip-key'), 'utf8');
  if (!k) throw new Error('No key. Put the part after "#k=" from the trip link in .trip-key, or set TRIP_KEY.');
  const raw = Buffer.from(k.trim().replace(/-/g, '+').replace(/_/g, '/'), 'base64');
  if (raw.length !== 32) throw new Error('The key should be 32 bytes, got ' + raw.length);
  return raw;
}

// AES-256-GCM. File layout: 12-byte IV, ciphertext, 16-byte tag (what WebCrypto expects).
// The IV is derived from the key and the content, so an unchanged page builds to the same file.
function encrypt(key, plain) {
  const iv = crypto.createHmac('sha256', key).update(plain).digest().subarray(0, 12);
  const c = crypto.createCipheriv('aes-256-gcm', key, iv);
  return Buffer.concat([iv, c.update(plain), c.final(), c.getAuthTag()]);
}
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');

const key = readKey();
const html = render(trip);
if (/[—]/.test(html.replace(/<style>[\s\S]*?<\/style>/, ''))) throw new Error('An em dash got into the page text.');
const page = encrypt(key, Buffer.from(html, 'utf8'));
const pageName = 't-' + sha(page).slice(0, 16) + '.enc';
const lockSrc = fs.readFileSync(path.join(SRC, 'lock.html'), 'utf8');
const swSrc = fs.readFileSync(path.join(SRC, 'sw.js'), 'utf8');
const build = sha(Buffer.concat([page, Buffer.from(lockSrc), Buffer.from(swSrc)])).slice(0, 12);
const version = { build, page: pageName, packs: [] };

fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(OUT)) if (/\.enc$/.test(f)) fs.unlinkSync(path.join(OUT, f));
fs.writeFileSync(path.join(OUT, pageName), page);
fs.writeFileSync(path.join(OUT, 'version.json'), JSON.stringify(version) + '\n');
fs.writeFileSync(path.join(OUT, 'index.html'), lockSrc
  .replace(/__TITLE__/g, trip.title).replace(/__TABTITLE__/g, trip.tabTitle).replace(/__DATES__/g, trip.dates)
  .replace(/__ID__/g, trip.id).replace('__SALT__', SALT).replace('__KEPT__', JSON.stringify(version)));
fs.writeFileSync(path.join(OUT, 'sw.js'), swSrc
  .replace(/__PREFIX__/g, trip.id.replace(/\d+$/, '')).replace('__BUILD__', build)
  .replace('__KEEP__', JSON.stringify([pageName, 'icon-180.png', 'icon-512.png'])));
for (const f of ['icon-180.png', 'icon-512.png']) fs.copyFileSync(path.join(SRC, f), path.join(OUT, f));
fs.writeFileSync(path.join(OUT, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
if (process.argv.includes('--plain')) fs.writeFileSync(path.join(ROOT, 'preview.html'), html);

const k64 = key.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
console.log('build ' + build + ' · page ' + (html.length / 1024).toFixed(0) + ' KB · ' + pageName);
console.log('link: https://<your-site>/#k=' + k64.slice(0, 4) + '… (the key from .trip-key)');
