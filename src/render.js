// Turns src/trip.js into the app page. The markup follows the Paris trip app, so src/base.css styles it.
const fs = require('fs');
const path = require('path');
const art = require('./art');
const mapArt = require('./maps');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;');
const ico = (n) => `<svg class="ico" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const maps = (addr) => 'https://maps.apple.com/?daddr=' + encodeURIComponent(addr) + '&amp;dirflg=d';
const read = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8');

// kinds of stop: label, icon, color token, and whether the marker is a numbered meal dot
const KIND = {
  prep: ['Get ready', 'bag', 'rest'], go: ['On the road', 'taxi', 'accent'], stop: ['Stop', 'cup', 'rest'],
  meal: ['Meal', 'fork', 'meal'], arrive: ['Arrive', 'bed', 'show'], rest: ['Rest', 'bed', 'rest'],
  do: ['Do', 'spark', 'accent'], park: ['Park', 'castle', 'accent'], ride: ['Rides', 'ride', 'accent'], show: ['Show', 'spark', 'show']
};

module.exports = function render(T) {
  const days = T.days, N = days.length;
  const flat = [];
  T.bookings.forEach((g) => g.items.forEach((b) => flat.push(b)));
  if (flat.length > 17 || N > 7) throw new Error('base.css covers 17 bookings and 7 days');

  // ---- hidden inputs that hold the state (tabs, days, bookings), as in the Paris app
  let inputs = '<input type="checkbox" id="brief" class="vh" aria-label="Brief view: show only the schedule">';
  flat.forEach((b, i) => { inputs += `<input type="checkbox" class="bkx vh" id="bk${i}" data-k="${esc(b.k)}" aria-label="Done: ${esc(b.k)}"${b.done ? ' checked' : ''}>`; });
  inputs += '<input type="radio" class="vh" name="tab" id="t-home" checked aria-label="Home"><input type="radio" class="vh" name="tab" id="t-plan" aria-label="Plan"><input type="radio" class="vh" name="tab" id="t-map" aria-label="Route"><input type="radio" class="vh tixs" name="tab" id="t-tix" aria-label="Tickets">';
  T.tickets.items.forEach((k) => { inputs += `<input type="radio" class="vh tixs" name="tab" id="t-tix-${k.id}" aria-label="Tickets: ${esc(k.name)}">`; });
  inputs += '<input type="radio" class="vh" name="tab" id="t-info" aria-label="Info">';
  inputs += '<input type="radio" class="vh" name="day" id="d0" checked aria-label="The trip">';
  days.forEach((d, i) => { inputs += `<input type="radio" class="vh" name="day" id="d${i + 1}" aria-label="Day ${i + 1}">`; });

  // ---- home
  const quick = `<div class="quick"><label for="t-plan" class="pill">${ico('list')}The trip and each day</label><label for="t-map" class="pill">${ico('pin')}Maps</label><label for="t-tix" class="pill">${ico('ticket')}Tickets</label></div>`;
  const homes = T.homes.map((h) => `<section class="hb"><p class="eyebrow mute">${esc(h.label)}</p><p class="hba">${esc(h.name)}</p><p class="place"><span>${esc(h.line)}</span></p><p class="acts"><a href="${maps(h.addr)}">${ico('route')}${esc(h.action)}</a></p></section>`).join('');
  let n = 0;
  const pips = flat.map((b, i) => `<i class="pip b${i}"></i>`).join('');
  const groups = T.bookings.map((g) => `<p class="eyebrow sub">${esc(g.group)}</p><ul class="bks">` + g.items.map((b) => {
    const i = n++;
    const cost = (b.cost ? esc(b.cost) : '') + '<small class="done">Done</small>';
    const link = b.url ? `<a class="bl" href="${esc(b.url)}"><span>Open the booking page</span><span class="arr" aria-hidden="true">↗</span></a>` : '';
    const tix = b.tix ? `<label class="bl" for="t-tix-${b.tix}"><span>Details on the Tickets page</span><span class="arr" aria-hidden="true">›</span></label>` : '';
    return `<li class="b${i}"><label for="bk${i}"><span class="box"></span><span class="bw"><b class="nm">${esc(b.k)}</b><small>${esc(b.sub)}</small></span><span class="bc">${cost}</span></label>${link}${tix}</li>`;
  }).join('') + '</ul>').join('');
  const home = `<div class="pane p-home"><div class="col">
<header class="cover">${art.cover()}<div class="in"><h1>${esc(T.title)}</h1><p class="dates">${esc(T.dates)}</p><p class="who">${esc(T.who)}</p><p class="count" id="count"></p></div></header>
<div class="wrap"><div class="nowcard" id="nowcard"></div>${quick}${homes}
<section class="sec" id="bookings"><h2>To book</h2><p class="intro"><span class="bkn"></span> of ${flat.length} ${esc(T.bookingsIntro)}</p><p class="cap">${esc(T.bookingsCap)}</p><div class="pips" aria-hidden="true">${pips}</div>${groups}</section>
</div></div></div>`;

  // ---- plan: the overview, then one pane per day
  const dstrip = '<div class="dstrip"><label for="d0" class="ds0"><svg class="dsi" aria-hidden="true"><use href="#i-week"/></svg><small>Trip</small></label>' + days.map((d, i) => `<label for="d${i + 1}" class="ds${i + 1}"><small>${esc((d.strip || [d.dow])[0])}</small><b>${esc((d.strip || [0, d.n])[1])}</b></label>`).join('') + '</div>';
  const toc = days.map((d, i) => `<li><label for="d${i + 1}"><span class="n">${i + 1}</span><span><span class="eyebrow mute">${esc(d.short || d.dow + ' · Dec ' + d.n)}${d.gold ? ` <span class="gold">· ${esc(d.gold)}</span>` : ''}</span><span class="t">${esc(d.title)}</span><span class="m">${esc(d.toc)}</span></span><span class="side"><svg class="dico" aria-hidden="true"><use href="#i-${d.icon}"/></svg><span class="pace" title="Pace">${[1, 2, 3].map((p) => `<i class="${p <= d.pace ? 'f' : ''}"></i>`).join('')}</span></span></label></li>`).join('');
  const week = `<div class="pane p-plan pd0"><div class="col">${dstrip}<section class="sec wrap" id="week"><h2>The trip</h2><ol class="toc">${toc}</ol><p class="cap">Tap a day to open it. Inside a day, the Drive rows between stops are buttons: tap one for directions. The dots show the pace: one is an easy day, three is a big one.</p></section></div></div>`;

  const ideas = (d) => `<p class="eyebrow sub">${esc(d.ideasTitle)}</p><ul class="say">` + d.ideas.map((x) => `<li><b>${esc(x.name)}</b>${x.meta ? `<span class="pe">${esc(x.meta)}</span>` : ''}<i>${esc(x.note)}</i>${x.addr ? `<p class="acts"><a href="${maps(x.addr)}">${ico('route')}Directions</a></p>` : ''}</li>`).join('') + '</ul>';
  const dayPane = (d, i) => {
    let meal = 0;
    const rows = (d.stops || []).map((s, j) => {
      if (s.leg) {
        const how = s.how ? `<details class="how"><summary>${ico(s.icon)}${esc(s.how[0])}</summary><p>${esc(s.how[1])}</p></details>` : '';
        if (s.to) return `<li class="leg"><span></span><span></span><div class="lw"><p><a class="go" href="${maps(s.to)}"><b class="lp">${ico(s.icon)}${esc(s.leg)}<span class="arr" aria-hidden="true">↗</span></b>${esc(s.text)}</a></p>${how}</div></li>`;
        return `<li class="leg"><span></span><span></span><div class="lw"><p><b>${ico(s.icon)}${esc(s.leg)}</b>${esc(s.text)}</p>${how}</div></li>`;
      }
      const [lab, ic, col] = KIND[s.kind];
      const mk = s.kind === 'meal' ? `<span class="mk n" style="background:var(--meal)">${++meal}</span>` : `<span class="mk" style="border-color:var(--${col})"></span>`;
      const place = s.place ? `<p class="place"><span>${esc(s.place)}</span></p>` : '';
      const note = s.note ? `<p class="note">${esc(s.note)}</p>` : '';
      const alt = s.alt ? `<p class="alt"><b>${esc(s.alt[0])}</b>${esc(s.alt[1])}</p>` : '';
      const how = s.how ? `<details class="how more"><summary>${ico('spark')}${esc(s.how[0])}</summary><p>${esc(s.how[1])}</p></details>` : '';
      const acts = s.addr ? `<p class="acts"><a href="${maps(s.addr)}">${ico('route')}Directions</a></p>` : '';
      return `<li class="stop${s.feature ? ' feature' : ''}" id="s${i + 1}-${j}" data-t="${s.m}"><time>${s.t}<small>${esc(s.ap)}</small></time>${mk}<div class="body"><p class="k"><span style="color:var(--${col})">${ico(ic)}${esc(s.label || lab)}</span></p><div class="hd"><h3>${esc(s.title)}</h3></div>${place}${note}${alt}${how}${acts}</div></li>`;
    }).join('');
    const facts = d.facts.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('');
    const prev = i === 0 ? '<label for="d0" class="pill">‹ Trip</label>' : `<label for="d${i}" class="pill">‹ Day ${i}</label>`;
    const next = i === N - 1 ? '<label for="d0" class="pill">Trip ›</label>' : `<label for="d${i + 2}" class="pill">Day ${i + 2} ›</label>`;
    const planb = d.planb ? `<aside class="planb"><p class="eyebrow">If plans change</p><p>${esc(d.planb)}</p></aside>` : '';
    return `<div class="pane p-plan pd${i + 1}"><div class="col">${dstrip}<section class="day" id="day${i + 1}" data-date="${d.date}"${d.dates ? ` data-dates="${d.dates.join(' ')}"` : ''}><header class="opener"><img src="${art.dayImage(d.art)}" alt=""><div class="ot"><p class="eyebrow">Day ${d.word} · ${esc(d.long)}${d.gold ? ` · <span class="gold">${esc(d.gold)}</span>` : ''}</p><h2>${esc(d.title)}</h2></div></header><div class="wrap"><p class="lede">${esc(d.lede)}</p><dl class="facts">${facts}</dl><div class="tools"><label for="t-map" class="pill">${ico('pin')}Map of the day</label><label for="brief" class="tg" title="Hide pictures and descriptions">Brief<span class="sw"></span></label></div>${d.ideas ? ideas(d) : `<ol class="plan">${rows}</ol>`}${planb}<div class="dnav">${prev}${next}</div></div></section></div></div>`;
  };

  // ---- route: a strip map of the whole drive
  const R = T.route;
  const stripOf = (nodes) => nodes.map((x) => x.road
    ? `<li class="fx-leg"><span class="fx-road${/^\d+$/.test(x.road) ? ' sh' : ''}">${esc(x.road)}</span><p>${esc(x.text)}${x.zone ? `<i>${esc(x.zone)}</i>` : ''}</p></li>`
    : `<li class="fx-node${x.star ? ' fx-star' : ''}"><span class="fx-dot"></span><div><p class="eyebrow mute">${esc(x.when)}</p><h3>${esc(x.name)}</h3><p class="fx-sub">${esc(x.sub)}</p>${x.addr ? `<p class="acts"><a href="${maps(x.addr)}">${ico('route')}Directions</a></p>` : ''}</div></li>`).join('');
  const dayMaps = mapArt.days();
  const dayBlocks = days.map((d, i) => `<div class="mv mv${i + 1}"><section class="sec"><p class="eyebrow mute">${esc(d.long)}</p><h2>${esc(d.title)}</h2>${dayMaps[i] || '<p class="cap">No map for these days. Each idea in the plan has a Directions button.</p>'}</section></div>`).join('');
  const route = `<div class="pane p-map"><div class="col">${dstrip}<div class="wrap mapv"><div class="mv mv0"><section class="sec" id="route"><h2>The route</h2><p class="intro">${esc(R.intro)}</p>${mapArt.overview()}<ol class="fx-strip">${stripOf(R.nodes)}</ol><h2 style="margin-top:40px">${esc(R.home.title)}</h2><p class="intro">${esc(R.home.intro)}</p><ol class="fx-strip">${stripOf(R.home.nodes)}</ol><p class="cap">${esc(R.cap)}</p></section></div>${dayBlocks}</div></div></div>`;

  // ---- tickets
  const K = T.tickets;
  const tks = K.items.map((k) => `<div class="tk" id="tk-${k.id}"><input type="checkbox" class="vh tkc" id="tkc-${k.id}" aria-label="Show ${esc(k.name)}"><label for="tkc-${k.id}" class="tkh"><span><b>${esc(k.name)}</b><small>${esc(k.sub)}</small></span><span class="chev" aria-hidden="true"></span></label><div class="tkb"><ul class="tkn">${k.notes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div>`).join('');
  const tix = `<div class="pane p-tix"><div class="col"><section class="sec wrap" id="tickets"><h2>Tickets</h2><p class="intro">${esc(K.intro)}</p><p class="cap">${esc(K.cap)}</p><div class="tks">${tks}</div></section></div></div>`;

  // ---- info
  const I = T.info;
  const say = (rows) => '<ul class="say">' + rows.map(([a, b]) => `<li><b>${esc(a)}</b><i>${esc(b)}</i></li>`).join('') + '</ul>';
  const info = `<div class="pane p-info"><div class="col"><section class="sec wrap" id="notes">
<h2>The drive</h2>${I.drive.map((x) => `<div class="fl"><p class="eyebrow mute">${esc(x.eyebrow)}</p><p class="flr"><b>${esc(x.from)}</b> ${esc(x.at)}<span>to</span><b>${esc(x.to)}</b> ${esc(x.arr)}</p><p class="note">${esc(x.note)}</p></div>`).join('')}<p class="cap">${esc(I.driveCap)}</p>
<h2 style="margin-top:40px">Good to know</h2><dl class="know">${I.know.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
<h2 style="margin-top:40px">Still to confirm</h2>${say(I.confirm)}
<h2 style="margin-top:40px">In the van</h2>${say(I.van)}
<h2 style="margin-top:40px">What it costs</h2>${say(I.costs)}
<p class="cap" style="margin-top:28px">Built by Claude from your planning chat. Prices, hours and drive times were checked on ${esc(T.checked)} and can change. Nothing is booked until you book it. Park and resort maps use data © OpenStreetMap contributors.</p>
</section></div></div>`;

  const tabbar = `<nav class="tabbar" aria-label="Screens"><label for="t-home" class="tb-home"><span class="tbi">${ico('home')}</span>Home</label><label for="t-plan" class="tb-plan"><span class="tbi">${ico('list')}</span>Plan</label><label for="t-map" class="tb-map"><span class="tbi">${ico('pin')}</span>Map</label><label for="t-tix" class="tb-tix"><span class="tbi">${ico('ticket')}</span>Tickets</label><label for="t-info" class="tb-info"><span class="tbi">${ico('info')}</span>Info</label></nav>`;

  // the four rules the Paris stylesheet writes per ticket, for this trip's tickets
  const tixCss = K.items.map((k) => `#t-tix-${k.id}:checked~main #tk-${k.id}{order:-1}#t-tix-${k.id}:checked~main #tk-${k.id} .tkb{display:block}#t-tix-${k.id}:checked~main #tk-${k.id} .tkh b{color:var(--accent)}#t-tix-${k.id}:checked~main #tk-${k.id} .chev{transform:rotate(-135deg);top:28px}`).join('\n');
  const cfg = JSON.stringify({ id: T.id, tz: T.timeZone, departs: T.departs, days: N, total: T.totalDays });
  const js = read('app.js').replace('__CFG__', cfg);

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="${esc(T.title)}">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="theme-color" content="#f6f2ea" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#111318" media="(prefers-color-scheme: dark)">
<meta name="format-detection" content="telephone=no">
<link rel="apple-touch-icon" href="icon-180.png">
<title>${esc(T.tabTitle)}</title>
<style>
${read('base.css')}
${read('extra.css')}
${tixCss}
</style></head><body>
${inputs}${read('sprite.svg')}
<main>
${home}
${week}
${route}
${days.map(dayPane).join('\n')}
${tix}
${info}
</main>
${tabbar}
<script>
${js}
</script>
</body></html>
`;
};
