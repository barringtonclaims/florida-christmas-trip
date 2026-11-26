// Runs inside the unlocked page. Same behaviour as the Paris trip app, without the pieces this trip does not use.
(function(){var d=document,C=__CFG__,K=C.id;d.documentElement.classList.add('js');
// keep the page as tall as the visible screen (the address bar and keyboard change it)
var fit=function(){var v=window.visualViewport,h=v?v.height*v.scale:innerHeight;if(h>100)d.documentElement.style.setProperty('--vh',Math.round(h)+'px')};
fit();addEventListener('resize',fit);addEventListener('orientationchange',function(){setTimeout(fit,80);setTimeout(fit,400)});if(window.visualViewport)visualViewport.addEventListener('resize',fit);
try{
// the date and time where the trip is, whatever the phone's own zone says
var p=new Intl.DateTimeFormat('en-CA',{timeZone:C.tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()),g=function(k){for(var i=0;i<p.length;i++)if(p[i].type===k)return p[i].value};
var date=g('year')+'-'+g('month')+'-'+g('day'),min=(+g('hour')%24)*60+ +g('minute');
var left=Math.round((Date.UTC(C.departs[0],C.departs[1],C.departs[2])-Date.parse(date+'T00:00:00Z'))/864e5),c=d.getElementById('count');
var today=d.querySelector('.day[data-date="'+date+'"]')||d.querySelector('.day[data-dates~="'+date+'"]');
function t12(m){var h=Math.floor(m/60),mi=m%60;return((h%12)||12)+':'+(mi<10?'0':'')+mi+(h>=12?' PM':' AM')}
if(today){
 // during the trip: open today's plan, mark the current stop, and say what is next
 var n=today.id.replace('day','');c.textContent='Today is day '+(1-left)+' of '+C.total;
 var stops=[].slice.call(today.querySelectorAll('.stop')),cur=null,next=null;
 stops.forEach(function(s){if(+s.dataset.t<=min)cur=s;else if(!next)next=s});
 d.getElementById('t-plan').checked=true;d.getElementById('d'+n).checked=true;
 if(cur){cur.classList.add('now');setTimeout(function(){cur.scrollIntoView({block:'center'})},60)}
 var nc=d.getElementById('nowcard'),name=function(s){return s.querySelector('h3').textContent};
 var dl=function(s){if(!s)return'';var q=s.previousElementSibling,a=s.querySelector('.acts a')||(q&&q.classList.contains('leg')?q.querySelector('a.go'):null);return a?'<a class="nd" href="'+a.getAttribute('href')+'">Directions</a>':''};
 nc.innerHTML=!stops.length?'<p><b>Today</b>No schedule. The ideas are in the plan.</p>':(cur?'<p><b>Now</b>'+name(cur)+'</p>':'')+(next?'<p><b>Next</b>'+t12(+next.dataset.t)+' ET · '+name(next)+dl(next)+'</p>':'<p><b>Next</b>Nothing more today</p>');
 nc.style.display='block';
}
else if(left>1)c.textContent=left+' days until you leave';else if(left===1)c.textContent='You leave tomorrow';else if(left===0)c.textContent='You leave tonight';else c.style.display='none';
// remember the screen and day that were open
if(!today){try{var v=JSON.parse(localStorage.getItem(K+'-view')||'null');if(v){var a1=d.getElementById(v.t),a2=d.getElementById(v.d);if(a1&&a2){a1.checked=true;a2.checked=true}}}catch(e){}}
d.querySelectorAll('input[name=tab],input[name=day]').forEach(function(r){r.addEventListener('change',function(){try{var a=d.querySelector('input[name=tab]:checked'),b=d.querySelector('input[name=day]:checked');localStorage.setItem(K+'-view',JSON.stringify({t:a.id.indexOf('t-tix')===0?'t-tix':a.id,d:b.id}))}catch(e){}})});
// the boxes on the To book list, saved on this device
var st={};try{st=JSON.parse(localStorage.getItem(K+'-booked')||'{}')}catch(e){}
d.querySelectorAll('.bkx').forEach(function(b){if(b.dataset.k in st)b.checked=!!st[b.dataset.k];b.addEventListener('change',function(){st[b.dataset.k]=b.checked;try{localStorage.setItem(K+'-booked',JSON.stringify(st))}catch(e){}})});
// look for a newer copy of the plan each time the app comes to the front. The unlock page always loads the newest one, so switching is a reload:
// done straight away if the app has just been opened and not yet touched, offered as a notice otherwise.
if(/^https?:$/.test(location.protocol)){
 var t0=Date.now(),touched=false,last=0,mine=null;try{mine=localStorage.getItem(K+'-build')}catch(e){}
 d.addEventListener('pointerdown',function(){touched=true},{once:true,capture:true});
 var chk=function(){if(!mine||d.hidden||Date.now()-last<20000)return;last=Date.now();
  fetch('version.json?'+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){if(!j||!j.build||j.build===mine)return;
   if('serviceWorker' in navigator)navigator.serviceWorker.getRegistration().then(function(r){if(r)r.update()}).catch(function(){});
   var rl=0;try{rl=+sessionStorage.getItem(K+'-rl')||0}catch(e){}
   if(!touched&&Date.now()-t0<20000&&Date.now()-rl>120000){try{sessionStorage.setItem(K+'-rl',Date.now())}catch(e){}location.reload();return}
   if(d.querySelector('.upd'))return;
   var b=d.createElement('button');b.className='upd';b.textContent='Updated plan ready. Tap to load it.';b.onclick=function(){location.reload()};d.body.appendChild(b)}).catch(function(){})};
 d.addEventListener('visibilitychange',chk);window.addEventListener('pageshow',chk);window.addEventListener('focus',chk);setInterval(chk,300000);chk();
}
var br=d.getElementById('brief');try{br.checked=localStorage.getItem(K+'-brief')==='1'}catch(e){}
br.addEventListener('change',function(){try{localStorage.setItem(K+'-brief',br.checked?'1':'0')}catch(e){}});
}catch(e){}})();
