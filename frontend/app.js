{
/* ===================== Unique Estate – app ===================== */
const NOTIFY_EMAIL = 'ecogeniusconsultants@gmail.com';
const PHONE = '+250791391088';
const MAX_OPEN = 5;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const h = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl = u => (typeof u === 'string' && (/^https:\/\//.test(u) || /^\/_blob\//.test(u) || /^img\/[\w.-]+$/.test(u))) ? u : 'img/vision-city.jpg';
const safeVid = u => (typeof u === 'string' && (/^\/_blob\//.test(u) || /^media\/[\w.-]+$/.test(u))) ? u : null;
const extVid = u => (typeof u === 'string' && /^https:\/\//.test(u)) ? u : null;
const VKINDS = ['Architectural animation','Walkthrough video','Drone film','Virtual 3D tour','Construction progress'];
const SITE_URL = 'https://claude.ai/artifact/B6XDYpq9HP7Qp69NnfLF1D';
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0'); };
const dayOf = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0'); };
const fmtDate = t => t ? new Date(t).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'}) : '';
const rid = p => p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2,6);
const slugify = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60) || rid('l');

const RW_DISTRICTS = ['Gasabo','Kicukiro','Nyarugenge','Bugesera','Burera','Gakenke','Gatsibo','Gicumbi','Gisagara','Huye','Kamonyi','Karongi','Kayonza','Kirehe','Muhanga','Musanze','Ngoma','Ngororero','Nyabihu','Nyagatare','Nyamagabe','Nyamasheke','Nyanza','Nyaruguru','Ruhango','Rubavu','Rulindo','Rusizi','Rutsiro','Rwamagana'];
const STATUSES = ['Under construction','Newly completed','Existing'];

/* Sample listings (from the website concept). Used when the shared database is not reachable. */
const SAMPLE = [
 {id:'kibagabaga-heights-3-bed',title:'Kibagabaga Heights, 3-bed',mode:'sale',status:'Under construction',district:'Gasabo',sector:'Kibagabaga',type:'Apartment',beds:3,baths:2,size:128,balcony:9,furnished:'Unfurnished',payment:'30% deposit + 18 instalments; mortgage-ready',price:165000000,badge:'Gold',checked:'2026-12-09',progress:62,lat:-1.929,lng:30.113,featured:true,images:['img/twin-towers.jpg','img/interior.jpg','img/tower-entrance.jpg'],desc:'Three-bedroom apartment in a mid-rise development with lift, parking and a children\'s garden. Handover planned after structural completion.'},
 {id:'kacyiru-park-residences-2-bed',title:'Kacyiru Park Residences, 2-bed',mode:'sale',status:'Newly completed',district:'Gasabo',sector:'Kacyiru',type:'Apartment',beds:2,baths:2,size:96,furnished:'Semi-furnished',payment:'Cash or bank mortgage',price:138000000,badge:'Gold',checked:'2026-12-07',lat:-1.942,lng:30.087,featured:true,images:['img/tower-entrance.jpg','img/interior.jpg'],desc:'Newly completed two-bedroom unit close to government offices and embassies.'},
 {id:'kicukiro-garden-flats-1-bed',title:'Kicukiro Garden Flats, 1-bed',mode:'sale',status:'Existing',district:'Kicukiro',sector:'Niboye',type:'Apartment',beds:1,baths:1,size:64,furnished:'Furnished',payment:'Cash; instalments on request',price:72000000,badge:'Gold',checked:'2026-12-05',lat:-1.984,lng:30.108,images:['img/townhouses.jpg','img/interior.jpg'],desc:'Furnished one-bedroom flat in a quiet garden compound.'},
 {id:'vision-city-phase-2-3-bed',title:'Vision City Phase 2, 3-bed',mode:'sale',status:'Under construction',district:'Gasabo',sector:'Gacuriro',type:'Apartment',beds:3,baths:3,size:145,furnished:'Unfurnished',payment:'Developer instalment plan; mortgage-ready',price:210000000,badge:'Silver',checked:'2026-12-02',progress:35,lat:-1.918,lng:30.095,featured:true,images:['img/vision-city.jpg','img/estate-aerial.jpg','img/villas.jpg'],videos:[{url:'media/film.mp4',kind:'Drone film',title:'Vision City Phase 2 project film'}],desc:'Apartments, row houses and villas in the second phase of Vision City. Watch the project film on the home page.'},
 {id:'kagarama-residences-2-bed',title:'Kagarama Residences, 2-bed',mode:'sale',status:'Under construction',district:'Kicukiro',sector:'Kagarama',type:'Apartment',beds:2,baths:2,size:88,furnished:'Unfurnished',payment:'20% deposit + 24 instalments',price:89000000,badge:'Silver',checked:'2026-11-28',progress:48,lat:-1.991,lng:30.094,images:['img/night-campus.jpg','img/green-towers.jpg'],desc:'Two-bedroom apartment in a new residential campus with landscaped walkways.'},
 {id:'kimihurura-terrace-2-bed',title:'Kimihurura Terrace, 2-bed',mode:'rent',status:'For rent',district:'Gasabo',sector:'Kimihurura',type:'Apartment',beds:2,baths:2,size:110,furnished:'Furnished',payment:'Monthly; 3 months upfront',price:1450000,badge:'Silver',checked:'2026-12-08',lat:-1.951,lng:30.081,featured:true,images:['img/garden-pool.jpg','img/interior.jpg'],desc:'Furnished two-bedroom apartment with pool and garden, popular with embassy and NGO staff.'},
 {id:'rebero-view-3-bed',title:'Rebero View, 3-bed',mode:'rent',status:'For rent',district:'Kicukiro',sector:'Rebero',type:'Apartment',beds:3,baths:2,size:140,furnished:'Unfurnished',payment:'Monthly or quarterly',price:1100000,badge:'Gold',checked:'2026-12-06',lat:-1.990,lng:30.072,images:['img/villas.jpg','img/townhouses.jpg'],desc:'Three-bedroom unit with city views from Rebero hill.'},
 {id:'nyarutarama-studio',title:'Nyarutarama Studio',mode:'rent',status:'For rent',district:'Gasabo',sector:'Nyarutarama',type:'Studio',beds:0,baths:1,size:42,furnished:'Furnished',payment:'Monthly; short stays possible',price:650000,badge:'Silver',checked:'2026-12-04',lat:-1.936,lng:30.102,images:['img/night-towers.jpg','img/interior.jpg'],desc:'Compact furnished studio for short stays and relocating professionals.'},
 {id:'lake-kivu-shore-2-bed',title:'Lake Kivu Shore Apartments, 2-bed',mode:'rent',status:'For rent',district:'Rubavu',sector:'Gisenyi',type:'Apartment',beds:2,baths:2,size:95,furnished:'Furnished',payment:'Monthly; holiday lets possible',price:900000,badge:'Bronze',checked:'2026-11-30',lat:-1.70,lng:29.26,images:['img/kivu-pool.jpg','img/evening-pool.jpg','img/resort.jpg'],desc:'Lakeside apartment with shared pool on the shore of Lake Kivu.'}
];
const DEFAULT_STAFF = [
 {id:'head',title:'Head of Unique Estate',name:'UWERA Jovia',role:'manager',email:'',takesRequests:false,active:true,languages:'English, Kinyarwanda, French'},
 {id:'webadmin',title:'Official Web Administrator',name:'Pierre Damien IRAGUHA',role:'admin',email:'',takesRequests:false,active:true,languages:'English, Kinyarwanda, French'},
 {id:'sales',title:'Sales and Developer Relations Officer',name:'',role:'agent',email:'',takesRequests:true,active:true,languages:'English, Kinyarwanda, French'},
 {id:'care',title:'Customer Care and Booking Agent',name:'',role:'agent',email:'',takesRequests:true,active:true,languages:'English, Kinyarwanda'},
 {id:'verify',title:'Listing and Verification Officer',name:'',role:'agent',email:'',takesRequests:true,active:true,languages:'English, Kinyarwanda'},
 {id:'marketing',title:'Marketing and Content Officer',name:'',role:'agent',email:'',takesRequests:true,active:true,languages:'English, French'}
];

/* ---------- state ---------- */
const S = {
 db:null, user:null, assets:null, sample:null, uid:null, isOwner:false, canEdit:false,
 listings:SAMPLE.slice(), listingsLive:false, staff:[], settings:{rates:{USD:1475,EUR:1700,GBP:1980,CAD:1060},notifyEmail:NOTIFY_EMAIL,maxOpen:MAX_OPEN},
 requests:[], clients:[], visits:[], partners:[], me:null, cur:'RWF', ai:[], portalTab:'dashboard', subs:{}
};
try { S.cur = localStorage.getItem('ue-cur') || 'RWF'; } catch(e){}
$('#cur').value = S.cur;
$('#cur').addEventListener('change', e => { S.cur = e.target.value; try{localStorage.setItem('ue-cur',S.cur)}catch(x){} render(); });
$('#yr').textContent = new Date().getFullYear();
$('#menu').addEventListener('click', () => $('#links').classList.toggle('open'));
$$('[data-social]').forEach(a => a.addEventListener('click', e => { if (a.getAttribute('href') === '#') { e.preventDefault(); toast('Social media link will be added soon.'); } }));

/* ---------- money ---------- */
function money(rwf, mode){
 const r = S.settings.rates || {};
 let s;
 if (S.cur === 'RWF' || !r[S.cur]) s = 'RWF ' + Math.round(rwf).toLocaleString('en-US');
 else { const v = rwf / r[S.cur]; s = S.cur + ' ' + Math.round(v).toLocaleString('en-US'); }
 return mode === 'rent' ? s + ' / month' : s;
}
const usd = rwf => 'about USD ' + Math.round(rwf / (S.settings.rates.USD||1475)).toLocaleString('en-US');
const assigneeName = s => s ? (s.name ? s.name + ' (' + s.title + ')' : s.title) : 'Unassigned';
function toast(msg){ const t=document.createElement('div'); t.textContent=msg; t.setAttribute('role','status'); t.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:24px;background:#0F2C4C;color:#fff;padding:12px 18px;border-radius:8px;z-index:200;max-width:90vw'; document.body.appendChild(t); setTimeout(()=>t.remove(),3800); }

/* ---------- listing card ---------- */
function card(l){
 const img = safeUrl((l.images||[])[0]);
 return `<article class="card">
 <a class="ph" href="#listing-${h(l.id)}"><img src="${h(img)}" alt="${h(l.title)}" loading="lazy"><span class="tags"><span class="tag ${h(l.badge)}"><i class="fa-solid fa-shield-halved"></i> ${h(l.badge)} verified</span><span class="tag st">${h(l.status)}</span>${(l.videos||[]).length?`<span class="tag" style="background:#0F2C4C;color:#fff"><i class="fa-solid fa-circle-play"></i> ${h((l.videos[0].kind||"Video").split(" ")[0]==="Architectural"?"Animation":"Video")}</span>`:""}</span></a>
 <div class="body">
  <h3><a href="#listing-${h(l.id)}" style="text-decoration:none">${h(l.title)}</a></h3>
  <div class="muted"><i class="fa-solid fa-location-dot"></i> ${h(l.sector)}, ${h(l.district)}</div>
  <div class="facts"><span><i class="fa-solid fa-bed"></i>${l.beds ? h(l.beds)+' bed' : 'Studio'}</span><span><i class="fa-solid fa-ruler-combined"></i>${h(l.size)} m²</span><span><i class="fa-solid fa-couch"></i>${h(l.furnished)}</span></div>
  <div class="small"><i class="fa-solid fa-wallet" style="color:var(--gold-ink)"></i> ${h(l.payment)}</div>
  <div class="price" title="${h(usd(l.price))}">${h(money(l.price,l.mode))}</div>
  <div class="small muted">Last checked ${h(l.checked||'')}</div>
 </div>
 <div class="acts"><a href="#listing-${h(l.id)}" data-tab="loc"><i class="fa-solid fa-map-location-dot"></i>Location</a><a href="#listing-${h(l.id)}" data-tab="book"><i class="fa-regular fa-calendar"></i>Book</a><a href="#listing-${h(l.id)}" data-tab="ai"><i class="fa-solid fa-robot"></i>Ask AI</a></div>
 </article>`;
}
let wantTab = null;
document.addEventListener('click', e => { const a = e.target.closest('.acts a[data-tab]'); if (a) wantTab = a.dataset.tab; });
const pub = () => S.listings.filter(l => l.published !== false);
const sampleNote = () => S.listingsLive ? '' : '<p class="sample">Sample listings from the website concept, shown until verified listings are posted by the team.</p>';

/* ---------- views ---------- */
const V = {};
V.home = () => {
 const feat = pub().filter(l => l.featured).slice(0,6);
 const list = feat.length ? feat : pub().slice(0,6);
 const nS = pub().filter(l=>l.mode==='sale').length, nR = pub().filter(l=>l.mode==='rent').length;
 return `<section class="hero">
  <img class="poster" src="img/hero-poster.jpg" alt="">
  <video id="herovid" autoplay muted loop playsinline preload="metadata" poster="img/hero-poster.jpg"><source src="media/hero.mp4" type="video/mp4"></video>
  <a class="btn sec film" style="color:#fff;border-color:#fff;background:rgba(15,44,76,.55)" href="#" id="playfilm"><i class="fa-solid fa-play"></i> Watch the full film</a>
  <div class="wrap">
   <h1>Verified homes. Wherever you are.</h1>
   <p class="lead">Apartments across Rwanda, checked, mapped and updated every week. Buy or rent from Kigali, Brussels or Toronto with video meetings and clear payment plans.</p>
   <form class="search" id="hsearch">
    <select name="mode" aria-label="Buy or rent"><option value="sale">Buy</option><option value="rent">Rent</option></select>
    <select name="district" aria-label="District"><option value="">Any district</option>${RW_DISTRICTS.map(d=>`<option>${d}</option>`).join('')}</select>
    <select name="beds" aria-label="Bedrooms"><option value="">Any bedrooms</option><option value="0">Studio+</option><option value="1">1+</option><option value="2">2+</option><option value="3">3+</option><option value="4">4+</option></select>
    <select name="budget" aria-label="Budget"><option value="">Any budget (RWF)</option><option value="1000000">Up to 1 M / month</option><option value="1500000">Up to 1.5 M / month</option><option value="100000000">Up to 100 M</option><option value="150000000">Up to 150 M</option><option value="250000000">Up to 250 M</option></select>
    <button class="btn" type="submit"><i class="fa-solid fa-magnifying-glass"></i> Search</button>
   </form>
  </div></section>
 <div class="trust"><div class="wrap"><span><i class="fa-solid fa-circle-check"></i> Titles and permits checked</span><span><i class="fa-solid fa-circle-check"></i> Updated weekly</span><span><i class="fa-solid fa-circle-check"></i> Video meetings from abroad</span><span><i class="fa-solid fa-circle-check"></i> Ecogenius GIS maps</span></div></div>
 <section class="band"><div class="wrap">
  <div style="display:flex;justify-content:space-between;align-items:end;gap:12px;flex-wrap:wrap"><div><h2>Featured verified apartments</h2><p class="muted" style="margin:0">${nS} for sale · ${nR} for rent, in Rwanda only</p></div><a class="btn sec" href="#for-sale">See all apartments</a></div>
  ${sampleNote()}
  <div class="grid" style="margin-top:20px">${list.map(card).join('')}</div>
 </div></section>
 <section class="band alt"><div class="wrap two">
  <div><h2>Buying from abroad? Book a video meeting.</h2><p>Meet an agent by video, take a virtual tour or ask for a site visit, then reserve without flying to Kigali. Every booking goes straight to the agent in charge and you get your meeting link at once.</p>
   <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="#book"><i class="fa-regular fa-calendar-check"></i> Book a meeting</a><a class="btn sec" href="#chat"><i class="fa-solid fa-comments"></i> Chat with an agent</a></div></div>
  <img src="img/interior.jpg" alt="Apartment living room" style="width:100%;border-radius:10px;aspect-ratio:4/3;object-fit:cover">
 </div></section>
 <section class="band"><div class="wrap">
  <h2>Four features set Unique Estate apart</h2>
  <div class="steps" style="margin-top:18px">
   <div class="step"><b><i class="fa-solid fa-shield-halved" style="color:var(--green)"></i> Verified listings</b>Every listing shows its badge and the date it was last checked. Renders, site photos and completed photos are labelled.</div>
   <div class="step"><b><i class="fa-solid fa-map-location-dot" style="color:var(--green)"></i> GeoWeb map</b>Every apartment on one map, with distances to schools, hospitals, roads, bus routes, markets and banks.</div>
   <div class="step"><b><i class="fa-regular fa-calendar-check" style="color:var(--green)"></i> Book a meeting</b>Video call, site visit or virtual tour with an agent, in three clicks, with reminders.</div>
   <div class="step"><b><i class="fa-solid fa-robot" style="color:var(--green)"></i> AI property assistant</b>Where to buy or rent, typical prices, exchange rates and affordability, at any hour.</div>
  </div></div></section>
 <section class="band" id="partners-band" style="padding-top:20px"><div class="wrap"><h2 style="text-align:center">Our partners</h2><p class="muted" style="text-align:center;margin-top:0">Developers, banks and firms we work with</p><div class="partners" id="partners-grid">${partnerTiles()}</div></div></section>
 <section class="band alt"><div class="wrap two">
  <img src="img/vision-city.jpg" alt="Aerial view of a residential development in Kigali" style="width:100%;border-radius:10px;aspect-ratio:16/10;object-fit:cover">
  <div><h2>Relocating to Rwanda?</h2><p>Tell us your budget, dates and office location. An agent sends a shortlist within 24 hours. For NGOs, embassies and companies: corporate leases and furnished short stays.</p><a class="btn navy" href="#for-rent" data-shortlist="1">Request a shortlist</a></div>
 </div></section>
 <section class="band cta"><div class="wrap" style="display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap"><div><h2>Have a question right now?</h2><p style="margin:0">Our AI assistant answers from verified listings, and hands you to a person when it is unsure.</p></div><a class="btn" href="#ai"><i class="fa-solid fa-robot"></i> Ask the AI</a></div></section>`;
};
function partnerTiles(){
 const P = S.partners.slice().sort((a,b)=>(a.order??0)-(b.order??0)||(a.createdAt||0)-(b.createdAt||0));
 if (!P.length) return '<p class="muted" style="text-align:center;grid-column:1/-1">Partner logos will appear here.</p>';
 return P.map(p => `<figure class="ptile" title="${h(p.name)}">${p.logo ? `<img src="${h(safeUrl(p.logo))}" alt="${h(p.name)} logo" loading="lazy">` : `<span class="pname">${h(p.name)}</span>`}${p.logo?`<figcaption>${h(p.name)}</figcaption>`:''}</figure>`).join('');
}
function refreshPartners(){ const g = $('#partners-grid'); if (g) g.innerHTML = partnerTiles(); }
function afterHome(){
 const f = $('#hsearch');
 f?.addEventListener('submit', e => { e.preventDefault(); const d = Object.fromEntries(new FormData(f)); S.filter = {district:d.district, beds:d.beds, max:d.budget}; location.hash = d.mode === 'rent' ? 'for-rent' : 'for-sale'; });
 $('#playfilm')?.addEventListener('click', e => { e.preventDefault(); dialog(`<h3>Vision City Phase 2</h3><video controls autoplay playsinline style="width:100%;border-radius:8px" src="media/film.mp4"></video><p class="small muted">Project film supplied by the developer.</p><button class="btn navy" data-close>Close</button>`); });
 const v = $('#herovid'); if (v && (navigator.connection?.saveData || /2g/.test(navigator.connection?.effectiveType||''))) v.remove();
}

V.about = () => `<div class="pagehead"><div class="wrap"><h1>About Unique Estate</h1><p>People, process and Ecogenius backing</p></div></div>
 <section class="band"><div class="wrap two">
  <div><h2>Our story</h2><p>Unique Estate, powered by Ecogenius Consultants Ltd, was created to make buying or renting an apartment in Rwanda safe, simple and possible from anywhere. We check every development before it goes live, map it, and update it every week.</p>
  <p>Buyers abroad face a trust problem: the market has no published verification standard and scams are common. Our answer is a badge for what has actually been checked, a dated update record, and a real person on the visitor's own channel.</p>
  <p class="note"><b>Vision.</b> To be the most trusted place to discover and buy an apartment in Rwanda, for people at home and abroad.</p></div>
  <img src="img/estate-aerial.jpg" alt="Aerial view of an apartment estate" style="width:100%;border-radius:10px;aspect-ratio:4/3;object-fit:cover"></div></section>
 <section class="band alt"><div class="wrap"><h2>How we work</h2><div class="steps" style="margin-top:16px">
  <div class="step"><b>1. We verify</b>Developer identity, title, permits and progress.</div><div class="step"><b>2. We film</b>Drone films and walkthroughs of every development.</div><div class="step"><b>3. We map</b>GeoWeb distances to schools, clinics, roads and markets.</div><div class="step"><b>4. We meet you</b>Video call, virtual tour or site visit.</div></div>
  <h3 style="margin-top:30px">What each badge means</h3>
  <div class="scroll"><table class="stack"><thead><tr><th>Label</th><th>Meaning</th></tr></thead><tbody>
  <tr><td>Developer-submitted</td><td>Provided by the seller; not yet checked by Unique Estate</td></tr>
  <tr><td>Documents checked</td><td>We have seen and matched an official document (title, permit, registration)</td></tr>
  <tr><td>Confirmed by Unique Estate</td><td>Our staff confirmed it on site or with the issuing authority</td></tr></tbody></table></div>
  <p class="small muted">Gold, Silver and Bronze badges show how many of these checks a development has passed, with the date of the last check.</p></div></section>
 <section class="band"><div class="wrap two"><div><h2>Powered by Ecogenius Consultants Ltd</h2><p>Our parent company is a Kigali consultancy in GIS mapping, drone photogrammetry, topographic surveys, and planning and design. Those skills give every listing drone footage, a GeoWeb proximity map and independent site checks.</p><a class="btn sec" href="https://ecogenius.rw">Visit ecogenius.rw</a></div>
 <div class="panel"><h3>Our team</h3><ul>${DEFAULT_STAFF.map(s=>`<li>${s.name?`<b>${h(s.name)}</b>, `:''}${h(s.title)}</li>`).join('')}</ul><p class="small muted">Agent photos, partner developers and banks will be added here.</p></div></div></section>`;

/* ---------- listing browse ---------- */
function browse(mode){
 const f = S.filter || {}; S.filter = null;
 const isRent = mode === 'rent';
 return `<div class="pagehead"><div class="wrap"><h1>${isRent ? 'Apartments for rent' : 'Apartments for sale'}</h1><p>${isRent ? 'Price, furnishing and lease terms first' : 'Filter, compare, then open a listing'}</p></div></div>
 <section class="band"><div class="wrap layout">
  <form class="panel" id="flt"><details ${innerWidth>900?'open':''}><summary style="cursor:pointer;min-height:36px"><h3 style="display:inline">Filters</h3></summary>
   ${isRent ? '' : `<label for="f-st">Status</label><select id="f-st" name="status"><option value="">Any</option>${STATUSES.map(s=>`<option>${s}</option>`).join('')}</select>`}
   <label for="f-d">District</label><select id="f-d" name="district"><option value="">Any district</option>${RW_DISTRICTS.map(d=>`<option ${f.district===d?'selected':''}>${d}</option>`).join('')}</select>
   <label for="f-b">Bedrooms</label><select id="f-b" name="beds"><option value="">Any</option>${[0,1,2,3,4].map(n=>`<option value="${n}" ${String(f.beds)===String(n)?'selected':''}>${n?n+'+':'Studio+'}</option>`).join('')}</select>
   <label for="f-fu">Furnishing</label><select id="f-fu" name="furnished"><option value="">Any</option><option>Furnished</option><option>Semi-furnished</option><option>Unfurnished</option></select>
   <label for="f-v">Verification</label><select id="f-v" name="badge"><option value="">Any</option><option>Gold</option><option>Silver</option><option>Bronze</option></select>
   <label for="f-mx">Max price (RWF${isRent?' / month':''})</label><input id="f-mx" name="max" type="number" min="0" inputmode="numeric" value="${h(f.max||'')}">
   <label for="f-sz">Min size (m²)</label><input id="f-sz" name="size" type="number" min="0" inputmode="numeric">
   <label for="f-so">Sort</label><select id="f-so" name="sort"><option value="new">Newest checked</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option></select>
   <button type="reset" class="btn sec sm" style="margin-top:12px">Clear filters</button>
  </details></form>
  <div><p id="fcount" class="muted"></p>${sampleNote()}<div class="grid" id="fres"></div>
  ${isRent ? `<div class="panel" style="margin-top:28px"><h3>Relocating to Rwanda? Request a shortlist</h3><p>Tell us your budget, dates and office location. An agent sends a shortlist within 24 hours.</p><form id="shortlist">${contactFields()}<label for="sl-b">Budget per month (RWF)</label><input id="sl-b" name="budget" inputmode="numeric"><label for="sl-m">Dates, office location and needs</label><textarea id="sl-m" name="message" rows="3"></textarea><button class="btn" style="margin-top:12px">Request a shortlist</button><div class="fmsg"></div></form></div>` : ''}
  </div></div></section>`;
}
function afterBrowse(mode){
 const f = $('#flt');
 const run = () => {
  const d = Object.fromEntries(new FormData(f));
  let r = pub().filter(l => l.mode === mode && (!d.status || l.status===d.status) && (!d.district || l.district===d.district) && (d.beds==='' || d.beds==null || (+l.beds)>=+d.beds) && (!d.furnished || l.furnished===d.furnished) && (!d.badge || l.badge===d.badge) && (!d.max || l.price<=+d.max) && (!d.size || l.size>=+d.size));
  r.sort((a,b)=> d.sort==='lo'? a.price-b.price : d.sort==='hi'? b.price-a.price : String(b.checked).localeCompare(String(a.checked)));
  $('#fcount').textContent = r.length + ' verified apartment' + (r.length===1?'':'s') + (mode==='rent'?' for rent':' for sale');
  $('#fres').innerHTML = r.length ? r.map(card).join('') : '<p>No apartment matches these filters yet. <a href="#chat">Ask an agent</a> and we will look for you.</p>';
 };
 f.addEventListener('input', run); f.addEventListener('reset', () => setTimeout(run)); run();
 bindForm('#shortlist', d => ({kind:'shortlist', title:'Rental shortlist request', ...d}));
}
V['for-sale'] = () => browse('sale'); V['for-rent'] = () => browse('rent');

/* ---------- services ---------- */
const SERVICES = [
 ['fa-video','Media production','Photo shoots, walkthrough video, drone films and 3D tours for developers and owners','From USD 500'],
 ['fa-map','GIS site and proximity reports','Ecogenius maps of distances, access, flood and slope for developers, investors and banks','USD 150 per report'],
 ['fa-building-columns','Mortgage and valuation partners','Introductions to partner banks with diaspora mortgages and registered valuers','Referral'],
 ['fa-key','Property management referrals','Trusted managers to rent out and maintain units bought from abroad','Referral'],
 ['fa-chart-line','Investor research reports','Quarterly Kigali apartment price and supply report','USD 30 per report'],
 ['fa-bullhorn','Developer marketing packages','Basic, Professional and Premium International subscriptions','USD 100 to 800 a month']
];
V.services = () => `<div class="pagehead"><div class="wrap"><h1>Other services</h1><p>Media, GIS, partners and developer packages</p></div></div>
 <section class="band"><div class="wrap"><div class="grid">${SERVICES.map(s=>`<div class="card"><div class="body"><i class="fa-solid ${s[0]}" style="font-size:30px;color:var(--green)"></i><h3>${s[1]}</h3><p style="margin:0">${s[2]}</p><div class="price" style="font-size:19px">${s[3]}</div><a class="btn sm navy" href="#" data-order-service="${h(s[1])}" style="align-self:start">Order this service</a></div></div>`).join('')}</div>
 <p class="small muted" style="margin-top:16px">Prices exclude 18% VAT.</p>
 <div class="panel" style="margin-top:20px"><h3>List your apartment or development</h3><p>Developers, agencies and owners: send us your project and our sales team will call you back.</p><form id="listwithus">${contactFields()}<label for="lw-m">Project, location and number of units</label><textarea id="lw-m" name="message" rows="3"></textarea><button class="btn" style="margin-top:12px">Send</button><div class="fmsg"></div></form></div></div></section>`;
function afterServices(){
 $$('[data-order-service]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); orderDialog({service:b.dataset.orderService}); }));
 bindForm('#listwithus', d => ({kind:'order', orderType:'List a property', title:'Listing enquiry from developer/owner', ...d}));
}

/* ---------- contact ---------- */
function contactFields(){
 return `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:0 12px">
 <div><label>Full name<input name="name" required autocomplete="name"></label></div>
 <div><label>Email<input name="email" type="email" autocomplete="email"></label></div>
 <div><label>WhatsApp or phone<input name="phone" type="tel" autocomplete="tel"></label></div>
 <div><label>Country of residence<input name="country" autocomplete="country-name"></label></div></div>`;
}
V.contact = () => `<div class="pagehead"><div class="wrap"><h1>Contact us</h1><p>A real person, on your channel</p></div></div>
 <section class="band"><div class="wrap two" style="align-items:start">
  <div><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(180px,1fr))">
   <a class="panel" style="text-decoration:none" href="https://wa.me/250791391088"><i class="fa-brands fa-whatsapp" style="font-size:28px;color:#1f9d55"></i><h3>WhatsApp</h3>Chat with an agent<br><b>+250 791 391 088</b></a>
   <a class="panel" style="text-decoration:none" href="tel:+250791391088"><i class="fa-solid fa-phone" style="font-size:28px;color:var(--navy)"></i><h3>Phone</h3>Office hours, Kigali time<br><b>+250 791 391 088</b></a>
   <a class="panel" style="text-decoration:none" href="mailto:ecogeniusconsultants@gmail.com"><i class="fa-solid fa-envelope" style="font-size:28px;color:var(--terra)"></i><h3>Email</h3>Reply within one working day<br><b style="overflow-wrap:anywhere">ecogeniusconsultants@gmail.com</b></a>
  </div>
  <div class="panel" style="margin-top:16px"><h3><i class="fa-solid fa-location-dot"></i> Office</h3><p>Ecogenius Consultants Ltd, Kigali, Rwanda.</p><p class="small">Diaspora hours: Saturday video clinics for Europe and North America. <a href="#book">Book a slot</a>.</p></div></div>
  <form class="panel" id="contactf"><h3>Send us a message</h3>${contactFields()}
   <label for="c-i">I am interested in</label><select id="c-i" name="interest"><option>Buying</option><option>Renting</option><option>Listing my property</option><option>Other services</option></select>
   <label for="c-m">Message</label><textarea id="c-m" name="message" rows="4" required></textarea>
   <label style="font-weight:400;display:flex;gap:8px;align-items:center"><input type="checkbox" name="newsletter" style="width:20px;min-height:20px"> Send me new listings and the newsletter</label>
   <button class="btn" style="margin-top:10px">Send message</button><div class="fmsg"></div></form>
 </div></section>`;
function afterContact(){ bindForm('#contactf', d => ({kind:'contact', title:'Contact form: ' + (d.interest||''), ...d})); }

/* ---------- booking ---------- */
const MTYPES = [['video','Video call','fa-video'],['site','Site visit','fa-person-walking'],['tour','Virtual 3D tour','fa-vr-cardboard'],['developer','Developer meeting','fa-handshake']];
function slots(){
 const out = []; const now = new Date();
 for (let i = 1; out.length < 6 && i < 14; i++){
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate()+i);
  // Kigali calendar day
  const kd = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dow = kd.getUTCDay(); if (dow === 0) continue;
  const hours = dow === 6 ? [9,11,15] : [9,11,14,17];
  out.push({label: kd.toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'}), times: hours.map(hr => Date.UTC(kd.getUTCFullYear(), kd.getUTCMonth(), kd.getUTCDate(), hr-2))});
 }
 return out;
}
const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'your time zone';
const tLocal = t => new Date(t).toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'});
const tKgl = t => new Date(t).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Africa/Kigali'});
function bookingForm(l){
 return `<form id="bookf" class="panel">
  <h3>1. Choose a meeting type</h3><div class="types">${MTYPES.map((m,i)=>`<button type="button" data-mt="${m[0]}" class="${i?'':'on'}"><i class="fa-solid ${m[2]}"></i> ${m[1]}</button>`).join('')}</div>
  <h3 style="margin-top:18px">2. Pick a slot <span class="small muted">(shown in your time zone: ${h(tz)})</span></h3>
  ${slots().map(d=>`<div style="margin:8px 0"><b class="small">${h(d.label)}</b><div class="slots">${d.times.map(t=>`<button type="button" data-slot="${t}">${tLocal(t)} <span class="small muted">· ${tKgl(t)} Kigali</span></button>`).join('')}</div></div>`).join('')}
  <h3 style="margin-top:18px">3. Confirm</h3>
  ${l ? `<p class="small">Apartment: <b>${h(l.title)}</b></p>` : `<label for="bk-l">Apartment (optional)</label><select id="bk-l" name="listingId"><option value="">General meeting</option>${pub().map(x=>`<option value="${h(x.id)}">${h(x.title)}</option>`).join('')}</select>`}
  ${contactFields()}
  <label for="bk-q">Short question</label><textarea id="bk-q" name="message" rows="2"></textarea>
  <p id="bk-sum" class="note small" style="margin-top:12px">Choose a slot above.</p>
  <button class="btn" style="margin-top:6px">Confirm booking</button><div class="fmsg"></div>
 </form>`;
}
function afterBooking(l){
 const f = $('#bookf'); if (!f) return;
 let mt = 'video', slot = null;
 const sum = () => { $('#bk-sum').textContent = slot ? `${new Date(slot).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'})}, ${tLocal(slot)} your time (${tKgl(slot)} Kigali), ${MTYPES.find(m=>m[0]===mt)[1].toLowerCase()}` : 'Choose a slot above.'; };
 $$('[data-mt]', f).forEach(b => b.addEventListener('click', () => { mt = b.dataset.mt; $$('[data-mt]',f).forEach(x=>x.classList.toggle('on',x===b)); sum(); }));
 $$('[data-slot]', f).forEach(b => b.addEventListener('click', () => { slot = +b.dataset.slot; $$('[data-slot]',f).forEach(x=>x.classList.toggle('on',x===b)); sum(); }));
 bindForm('#bookf', d => {
  if (!slot) throw new Error('Please choose a slot.');
  const L = l || pub().find(x => x.id === d.listingId);
  return {kind:'meeting', meetingType:mt, meetingLabel:MTYPES.find(m=>m[0]===mt)[1], slot, slotText:`${tKgl(slot)} Kigali, ${new Date(slot).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',timeZone:'Africa/Kigali'})}`, listingId:L?.id||'', title:(MTYPES.find(m=>m[0]===mt)[1]) + (L ? ' – ' + L.title : ''), ...d};
 });
}
V.book = () => `<div class="pagehead"><div class="wrap"><h1>Book a meeting</h1><p>A confirmed slot in three clicks, with an online meeting link</p></div></div><section class="band"><div class="wrap two" style="align-items:start">${bookingForm(null)}<div><div class="panel"><h3>Your agent</h3><p>Your request goes automatically to the first available agent (each agent handles at most ${MAX_OPEN} open requests at a time). Languages: English, Kinyarwanda, French.</p><p>Video calls and virtual tours happen online: you receive your meeting link as soon as you confirm, and can also find it under <a href="#chat">Chat with an agent</a>.</p></div><div class="note" style="margin-top:14px">Reminders are sent by email and WhatsApp. A developer representative joins if you ask.</div></div></div></section>`;

/* ---------- listing page ---------- */
function listingPage(id){
 const l = S.listings.find(x => x.id === id);
 if (!l) return `<section class="band"><div class="wrap"><h1>Listing not found</h1><p>It may have been sold, rented or unpublished. <a href="#for-sale">See current apartments</a>.</p></div></section>`;
 logListing(l.id);
 const facts = [['Type', l.type + ', ' + l.status.toLowerCase()],['Bedrooms / bathrooms', (l.beds||'Studio') + ' / ' + (l.baths||1)],['Furnished', l.furnished],['Size', l.size + ' m²' + (l.balcony ? ' + ' + l.balcony + ' m² balcony':'')],['Location', l.sector + ', ' + l.district],['Payment mode', l.payment],['Estimated amount', money(l.price,l.mode) + ' (' + usd(l.price) + (l.mode==='rent'?' a month':'') + ')']];
 return `<section class="band" style="padding-top:30px"><div class="wrap">
  <p class="small"><a href="#${l.mode==='rent'?'for-rent':'for-sale'}">← Back to ${l.mode==='rent'?'rentals':'apartments for sale'}</a></p>
  <h1 style="font-size:clamp(30px,4vw,44px)">${h(l.title)}</h1>
  <p><span class="tag ${h(l.badge)}"><i class="fa-solid fa-shield-halved"></i> ${h(l.badge)} verified</span> <span class="muted">last checked ${h(l.checked||'')} · ${h(l.status)}${l.progress?', ' + h(l.progress) + '% complete':''}</span></p>
  <div class="two" style="align-items:start">
   ${(()=>{ const vids=(l.videos||[]).filter(v=>safeVid(v.url)), ext=(l.videos||[]).filter(v=>!safeVid(v.url)&&extVid(v.url)); const n=vids.length+(l.images||[]).length;
   return `<div><div class="gal" id="gal">${vids.map(v=>`<video src="${h(safeVid(v.url))}" controls playsinline preload="metadata" poster="${h(safeUrl((l.images||[])[0]))}" aria-label="${h(v.kind||'Video')}"></video>`).join('')}${(l.images||[]).map(u=>`<img src="${h(safeUrl(u))}" alt="${h(l.title)}">`).join('')}</div>
   ${(vids.length||ext.length)?`<div class="chips" style="margin-top:8px">${vids.map((v,i)=>`<button type="button" data-slide="${i}"><i class="fa-solid fa-circle-play"></i> ${h(v.title||v.kind||'Video')}</button>`).join('')}${ext.map(v=>`<a class="btn sm sec" href="${h(extVid(v.url))}" rel="noopener"><i class="fa-solid fa-up-right-from-square"></i> ${h(v.title||v.kind||'Video')} (opens in a new tab)</a>`).join('')}</div>`:''}
   ${n>1?`<div style="display:flex;gap:8px;margin-top:8px"><button class="btn sec sm" id="gp" aria-label="Previous">‹</button><button class="btn sec sm" id="gn" aria-label="Next">›</button><span class="small muted" style="align-self:center">${vids.length?vids.length+' video'+(vids.length>1?'s':'')+' · ':''}${(l.images||[]).length} photos</span></div>`:''}`; })()}
   <p style="margin-top:14px">${h(l.desc||'')}</p></div>
   <div><div class="kv">${facts.map(f=>`<div>${h(f[0])}</div><div>${h(f[1])}</div>`).join('')}</div>
   <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px"><button class="btn" id="orderbtn"><i class="fa-solid fa-cart-shopping"></i> ${l.mode==='rent'?'Apply to rent':'Order / reserve'}</button><a class="btn sec" href="#chat"><i class="fa-solid fa-comments"></i> Chat with an agent</a></div>
   ${l.mode==='sale'?`<p class="note small" style="margin-top:14px">Unlock the full package (floor plans, exact location, payment schedule, progress file) for USD 5, or USD 12 for a 30-day Buyer Pass. Credited back if you reserve.</p>`:''}</div>
  </div>
  <div class="tabs" role="tablist"><button data-t="loc" class="on">Location</button><button data-t="book">Book a Meeting</button><button data-t="ai">Ask the AI</button></div>
  <div id="tabbody"></div>
 </div></section>`;
}
function afterListing(id){
 const l = S.listings.find(x => x.id === id); if (!l) return;
 const g = $('#gal'); const step = d => g.scrollBy({left: d*g.clientWidth, behavior:'smooth'});
 $('#gp')?.addEventListener('click',()=>step(-1)); $$('[data-slide]').forEach(b=>b.addEventListener('click',()=>g.scrollTo({left:+b.dataset.slide*g.clientWidth,behavior:'smooth'}))); $('#gn')?.addEventListener('click',()=>step(1));
 g?.addEventListener('keydown', e => { if (e.key==='ArrowLeft') step(-1); if (e.key==='ArrowRight') step(1); }); if (g) g.tabIndex = 0;
 $('#orderbtn').addEventListener('click', () => orderDialog({listing:l}));
 const show = t => {
  $$('.tabs button').forEach(b=>b.classList.toggle('on', b.dataset.t===t));
  const tb = $('#tabbody');
  if (t==='loc'){ tb.innerHTML = `<div class="two" style="align-items:start"><div id="mapbox">${mapSvg({focus:l})}</div><div id="near"></div></div><p class="small muted">Sector and district are public; the exact point of an occupied apartment is shared after a meeting is confirmed. Distances are straight-line estimates from sample GIS points.</p>`; bindMap(l); ortho(l); }
  if (t==='book'){ tb.innerHTML = bookingForm(l); afterBooking(l); }
  if (t==='ai'){ tb.innerHTML = aiBox(`Tell me about ${l.title}: price in euros, what is nearby, and the monthly cost with a 30% deposit.`); bindAI(l); }
 };
 $$('.tabs button').forEach(b => b.addEventListener('click', () => show(b.dataset.t)));
 show(wantTab || 'loc'); wantTab = null;
}

/* ---------- orders ---------- */
function dialog(html){
 const d = document.createElement('div'); d.className='dlg'; d.innerHTML = `<div role="dialog" aria-modal="true">${html}</div>`;
 document.body.appendChild(d);
 const close = () => d.remove();
 d.addEventListener('click', e => { if (e.target===d || e.target.closest('[data-close]')) close(); });
 document.addEventListener('keydown', function k(e){ if(e.key==='Escape'){close();document.removeEventListener('keydown',k);} });
 d.querySelector('input,select,textarea,button')?.focus();
 return d;
}
function orderDialog({listing, service}){
 const opts = service ? [service] : listing.mode === 'rent' ? ['Rent this apartment','Request a viewing'] : ['Unlock full package (USD 5)','30-day Buyer Pass (USD 12)','Reserve this unit','Request payment plan'];
 const d = dialog(`<h3>${service ? 'Order: ' + h(service) : h(listing.title)}</h3>
  <form id="orderf"><label for="o-t">What would you like?</label><select id="o-t" name="orderType">${opts.map(o=>`<option>${h(o)}</option>`).join('')}</select>${contactFields()}
  <label for="o-m">Notes</label><textarea id="o-m" name="message" rows="2"></textarea>
  <p class="small muted">No payment is taken here. Your agent confirms the order and sends a secure payment link (MoMo, Airtel Money or card).</p>
  <div style="display:flex;gap:8px"><button class="btn">Send order</button><button type="button" class="btn sec" data-close>Cancel</button></div><div class="fmsg"></div></form>`);
 bindForm('#orderf', x => ({kind:'order', listingId:listing?.id||'', title:(x.orderType||'Order') + (listing ? ' – ' + listing.title : ''), ...x}), d);
}

/* ---------- forms → requests ---------- */
function bindForm(sel, build, root){
 const f = $(sel, root || document); if (!f) return;
 f.addEventListener('submit', async e => {
  e.preventDefault();
  const msg = $('.fmsg', f); const btn = $('button:not([type=button]):not([type=reset])', f);
  const d = Object.fromEntries(new FormData(f)); delete d.newsletter; d.newsletter = !!f.querySelector('[name=newsletter]')?.checked;
  if (!d.email && !d.phone) { msg.innerHTML = '<p class="note">Please give an email or a WhatsApp number so we can reach you.</p>'; return; }
  let data; try { data = build(d); } catch(err) { msg.innerHTML = `<p class="note">${h(err.message)}</p>`; return; }
  if (!S.db){ msg.innerHTML = offlineSend(data); return; }
  btn.disabled = true; msg.innerHTML = '<p class="small muted">Sending…</p>';
  const res = await createRequest(data);
  btn.disabled = false;
  msg.innerHTML = res.ok ? confirmation(res) : `<p class="note">We could not save your request online (${h(res.why)}). Please reach us on WhatsApp <a href="https://wa.me/250791391088">+250 791 391 088</a> or by email at ecogeniusconsultants@gmail.com.</p>`;
  if (res.ok) f.querySelectorAll('input:not([type=checkbox]),textarea').forEach(i => { if (!['name','email','phone','country'].includes(i.name)) i.value=''; });
 });
}
function offlineSend(d){
 const L = d.listingId ? S.listings.find(l=>l.id===d.listingId) : null;
 const lines = [`Hello Unique Estate, ${d.title||'request'}`, L?`Apartment: ${L.title}`:'', d.slotText?`Preferred time: ${d.meetingLabel}, ${d.slotText}`:'', d.orderType?`Order: ${d.orderType}`:'', d.budget?`Budget: ${d.budget}`:'', d.message?`Message: ${d.message}`:'', `Name: ${d.name||''}`, d.email?`Email: ${d.email}`:'', d.phone?`Phone: ${d.phone}`:'', d.country?`Country: ${d.country}`:''].filter(Boolean).join('\n');
 const t = encodeURIComponent(lines);
 return `<div class="note ok" style="margin-top:12px"><b>Almost done: send your request to our team.</b><br>Choose how to send it; your details are already filled in.<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><a class="btn sm green" href="https://wa.me/250791391088?text=${t}" rel="noopener"><i class="fa-brands fa-whatsapp"></i> Send on WhatsApp</a><a class="btn sm navy" href="mailto:ecogeniusconsultants@gmail.com?subject=${encodeURIComponent('Unique Estate: '+(d.title||'request'))}&body=${t}"><i class="fa-solid fa-envelope"></i> Send by email</a></div><p class="small muted" style="margin:8px 0 0">WhatsApp +250 791 391 088 · ecogeniusconsultants@gmail.com</p></div>`;
}
function confirmation(r){
 return `<div class="note ok" style="margin-top:12px"><b>Thank you, your request is in.</b><br>Reference ${h(r.id)}. ${r.staff ? 'It has been passed to ' + h(assigneeName(r.staff)) + '.' : 'All agents are busy; you are first in the queue and the manager has been told.'}
 ${r.meetLink ? `<br>Online meeting link: <a href="${h(r.meetLink)}">${h(r.meetLink)}</a>` : ''}<br>Follow up any time in <a href="#chat">Chat with an agent</a>.</div>`;
}
const meetUrl = id => 'https://meet.jit.si/UniqueEstate-' + id.replace(/[^a-z0-9]/gi,'');

async function allocate(){
 // choose the active staff member taking requests with the fewest open requests, under MAX_OPEN
 const max = +S.settings.maxOpen || MAX_OPEN;
 let lease = null;
 for (let i = 0; i < 4; i++){ try { lease = await S.db.doc('locks/allocate').acquire({holder: S.uid || rid('h'), ttlMs: 6000}); } catch(e){ break; } if (lease.acquired) break; await new Promise(r=>setTimeout(r, 700 + Math.random()*600)); }
 const snap = await S.db.collection('staff').get();
 const staff = snap.docs.map(d => ({id:d.id, ...d.data()})).filter(s => s.active !== false && s.takesRequests);
 const cand = staff.filter(s => (s.open||0) < max).sort((a,b)=> (a.open||0)-(b.open||0) || (a.lastAssigned||0)-(b.lastAssigned||0))[0];
 if (!cand) return null;
 await S.db.doc('staff/' + cand.id).update({open:(cand.open||0)+1, lastAssigned:Date.now()});
 return cand;
}

const PII = ['name','email','phone','country','message','budget','interest','newsletter'];
async function createRequest(data){
 if (!S.db || !S.uid) return {ok:false, why:'online requests need you to be signed in to this site'};
 const id = rid('r');
 const now = Date.now();
 const L = data.listingId ? S.listings.find(l=>l.id===data.listingId) : null;
 // public ticket: no personal details (those stay in the client's private record)
 const req = {kind:data.kind, title:data.title||data.kind, orderType:data.orderType||data.service||'', meetingType:data.meetingType||'', meetingLabel:data.meetingLabel||'', slot:data.slot||null, slotText:data.slotText||'', listingId:data.listingId||'', listingTitle:L?.title||'', clientUid:S.uid, createdAt:now, status:'queued', assignee:'', assigneeTitle:'', assignedAt:null, firstResponseAt:null, outcome:'', source:location.hash.slice(1)||'home', notified:false};
 if (data.kind === 'meeting' && ['video','tour','developer'].includes(data.meetingType)) req.meetLink = meetUrl(id);
 const priv = {}; PII.forEach(k => priv[k] = data[k] ?? '');
 try { await upsertClient({name:priv.name, email:priv.email, phone:priv.phone, country:priv.country}, {id, kind:req.kind, title:req.title, slotText:req.slotText, meetLink:req.meetLink||'', status:'queued', at:now, listingTitle:req.listingTitle, orderType:req.orderType, ...priv}, null); }
 catch(e){ return {ok:false, why: e.code === 'invalid_argument' ? 'your access to this site does not allow sending requests' : 'connection problem'}; }
 let staff = null;
 try { staff = await allocate(); } catch(e){ staff = null; }
 if (staff){ req.assignee = staff.id; req.assigneeTitle = staff.title; req.status = 'assigned'; req.assignedAt = Date.now(); }
 try { await S.db.doc('requests/' + id).set(req); }
 catch(e){ return {ok:false, why:'connection problem'}; }
 if (staff){ try { await syncClientStatus(S.uid, id, 'assigned', staff.id); } catch(e){} }
 return {ok:true, id, staff, meetLink:req.meetLink};
}
/* request ticket + the client's private details, for staff */
function full(r){
 const c = S.clients.find(x => x.id === r.clientUid) || {};
 const d = (c.requests||[]).find(x => x.id === r.id) || {};
 return {...d, name:d.name||c.name||'', email:d.email||c.email||'', phone:d.phone||c.phone||'', country:d.country||c.country||'', ...r};
}
function composeEmail(r){
 const f = full(r), staff = staffById(r.assignee);
 const to = [S.settings.notifyEmail || NOTIFY_EMAIL]; if (staff?.email) to.push(staff.email);
 const body = [`New ${f.kind} request ${f.id}`, `Client: ${f.name} · ${f.email} · ${f.phone} · ${f.country}`, f.listingTitle ? `Apartment: ${f.listingTitle}` : '', f.slotText ? `Meeting: ${f.meetingLabel}, ${f.slotText}` : '', f.meetLink ? `Meeting link: ${f.meetLink}` : '', f.orderType ? `Order: ${f.orderType}` : '', f.budget ? `Budget: ${f.budget}` : '', f.message ? `Message: ${f.message}` : '', `Assigned to: ${assigneeName(staff)}`, 'Open the staff portal to follow up.'].filter(Boolean).join('\n');
 return {to, subject:`[Unique Estate] ${f.title} — ${staff ? 'assigned to ' + (staff.name||staff.title) : 'waiting in queue'}`, body, at:f.assignedAt||f.createdAt, id:f.id};
}
async function upsertClient(info, reqSummary, staff){
 const ref = S.db.doc('clients/' + S.uid);
 const snap = await ref.get();
 const cur = snap.exists ? {...snap.data()} : {messages:[], requests:[], createdAt:Date.now()};
 const next = {...cur, ...Object.fromEntries(Object.entries(info).filter(([k,v])=>v)), updatedAt:Date.now()};
 if (reqSummary) next.requests = [reqSummary, ...(cur.requests||[])].slice(0,30);
 if (staff && !cur.assignee) next.assignee = staff.id;
 await ref.set(next);
 return next;
}

/* ---------- client chat ---------- */
V.chat = () => `<div class="pagehead"><div class="wrap"><h1>Chat with an agent</h1><p>Messages, your bookings and your meeting links in one place</p></div></div>
 <section class="band"><div class="wrap two" style="align-items:start">
  <div id="cchat">${S.db && S.uid ? '<p class="muted">Loading your conversation…</p>' : `<div class="panel"><p>Chat with an agent right now on WhatsApp.</p><a class="btn green" href="https://wa.me/250791391088"><i class="fa-brands fa-whatsapp"></i> WhatsApp +250 791 391 088</a> <a class="btn sec" href="mailto:ecogeniusconsultants@gmail.com">Email us</a></div>`}</div>
  <div class="panel"><h3>Your requests</h3><div id="myreq" class="small muted">None yet. <a href="#book">Book a meeting</a>.</div></div>
 </div></section>`;
let clientUnsub = null;
function afterChat(){
 if (!S.db || !S.uid) return;
 clientUnsub?.();
 let lastCount = -1;
 clientUnsub = S.db.doc('clients/' + S.uid).onSnapshot(snap => {
  const c = snap.exists ? snap.data() : null;
  const box = $('#cchat'); if (!box) return;
  if (!box.querySelector('.chatbox')){
   box.innerHTML = `<div class="chatbox"><div class="msgs" id="cmsgs" aria-live="polite"></div>
    <form class="composer" id="cform">${c?.name ? '' : '<input name="name" placeholder="Your name" required style="max-width:34%">'}<input name="text" placeholder="Type a message…" required autocomplete="off"><button class="btn" aria-label="Send"><i class="fa-solid fa-paper-plane"></i></button></form></div>
    <p class="small muted">An agent replies during office hours. Outside them, try <a href="#ai">Ask the AI</a> or WhatsApp.</p>`;
   $('#cform').addEventListener('submit', sendClientMsg);
  }
  const msgs = c?.messages || [];
  if (msgs.length !== lastCount){
   lastCount = msgs.length;
   $('#cmsgs').innerHTML = (msgs.length ? '' : '<div class="msg them">Muraho! Welcome to Unique Estate. How can we help you today?</div>') + msgs.map(m=>`<div class="msg ${m.from==='client'?'me':'them'}">${h(m.text)}<small>${m.from==='client'?'You':h(m.staffName||'Agent')} · ${h(fmtDate(m.at))}</small></div>`).join('');
   $('#cmsgs').scrollTop = 1e9;
  }
  const r = c?.requests || [];
  $('#myreq').innerHTML = r.length ? `<table class="stack"><thead><tr><th>Request</th><th>When</th><th>Status</th></tr></thead><tbody>${r.map(x=>`<tr><td>${h(x.title)}${x.meetLink?`<br><a href="${h(x.meetLink)}"><i class="fa-solid fa-video"></i> Join online meeting</a>`:''}</td><td>${h(x.slotText||fmtDate(x.at))}</td><td><span class="pill ${h(x.status)}">${h(x.status)}</span></td></tr>`).join('')}</tbody></table>` : 'None yet. <a href="#book">Book a meeting</a>.';
 }, () => { const b=$('#cchat'); if(b) b.innerHTML='<p class="note">Chat is unavailable right now. Please use WhatsApp +250 791 391 088.</p>'; });
}
async function sendClientMsg(e){
 e.preventDefault(); const f = e.target; const d = Object.fromEntries(new FormData(f)); if (!d.text.trim()) return;
 f.text.value = ''; f.querySelector('button').disabled = true;
 try {
  const ref = S.db.doc('clients/' + S.uid); const snap = await ref.get();
  const cur = snap.exists ? {...snap.data()} : {messages:[], requests:[], createdAt:Date.now()};
  if (d.name) cur.name = d.name;
  cur.messages = [...(cur.messages||[]), {from:'client', text:d.text.slice(0,2000), at:Date.now()}].slice(-150);
  cur.updatedAt = Date.now(); cur.lastFrom = 'client';
  const needAgent = !cur.assignee;
  await ref.set(cur);
  if (needAgent){ // first message opens a chat request, allocated like any other
   const r = await createRequest({kind:'chat', title:'Live chat from ' + (cur.name||'website visitor'), name:cur.name||'', message:d.text});
   if (r.ok && r.staff){ const s2 = await ref.get(); await ref.update({assignee:r.staff.id, requestId:r.id, ...(s2.exists?{}:{})}); }
  }
 } catch(err){ toast('Message not sent. Please try again or use WhatsApp.'); }
 f.querySelector('button').disabled = false;
}

/* ---------- AI assistant ---------- */
function aiBox(seed){
 return `<div class="chatbox"><div class="msgs" id="aimsgs" aria-live="polite"><div class="msg them">Hello, I am the Unique Estate AI assistant. Ask me where to buy or rent, typical prices, exchange rates or what you can afford. I answer from our listings and hand you to an agent when I am unsure.</div></div>
 <div class="chips" style="padding:0 10px 8px" id="aichips">${[seed,'2-bed under RWF 120 million near a school?','What does a furnished 2-bed rent for in Kimihurura?','How can I buy from abroad?'].filter(Boolean).map(q=>`<button type="button">${h(q)}</button>`).join('')}</div>
 <form class="composer" id="aiform"><input name="q" placeholder="Ask about apartments, prices, exchange rates or affordability…" required autocomplete="off"><button class="btn" aria-label="Ask"><i class="fa-solid fa-paper-plane"></i></button></form></div>
 <p class="small muted">Answers are estimates from verified listing data and reference rates, not legal, credit or investment advice. <a href="#chat">Talk to a person</a>.</p>`;
}
V.ai = () => `<div class="pagehead"><div class="wrap"><h1>Ask the AI</h1><p>Instant answers for buyers and tenants, at any hour</p></div></div><section class="band"><div class="wrap two" style="align-items:start"><div>${aiBox('')}</div><div class="panel"><h3>What the assistant answers</h3><ul><li><b>Where to buy or rent:</b> matches budget, bedrooms, district and nearby places</li><li><b>Typical prices:</b> ranges by district from our listings</li><li><b>Exchange rates:</b> RWF, USD, EUR, GBP and CAD at our reference rates</li><li><b>Affordability:</b> monthly cost from deposit, income and mortgage rate</li><li><b>Buying steps:</b> the process for diaspora and foreign buyers</li></ul><p class="small muted">It never gives legal or investment advice, and hands over to a human agent when unsure.</p></div></div></section>`;
const AI_TOOLS = () => [
 {name:'search_listings', description:'Search published Unique Estate apartments in Rwanda. Returns matching listings with price in RWF, beds, size, district, sector, status, payment terms, verification badge, last-checked date and distance in metres to the nearest school, health facility, market or bank and bus stop where known.', inputSchema:{type:'object',properties:{mode:{type:'string',enum:['sale','rent']},district:{type:'string'},sector:{type:'string'},minBeds:{type:'number'},maxPriceRWF:{type:'number'},furnished:{type:'string'},nearSchoolMaxMetres:{type:'number'}}},
  execute: q => pub().filter(l => (!q.mode||l.mode===q.mode) && (!q.district||l.district.toLowerCase()===String(q.district).toLowerCase()) && (!q.sector||l.sector.toLowerCase().includes(String(q.sector).toLowerCase())) && (q.minBeds==null||l.beds>=q.minBeds) && (!q.maxPriceRWF||l.price<=q.maxPriceRWF) && (!q.furnished||l.furnished.toLowerCase().startsWith(String(q.furnished).toLowerCase().slice(0,4))) && (!q.nearSchoolMaxMetres || (nearest(l,'school')?.m ?? 1e9) <= q.nearSchoolMaxMetres)).slice(0,8).map(l => ({id:l.id,title:l.title,mode:l.mode,priceRWF:l.price,beds:l.beds,size_m2:l.size,district:l.district,sector:l.sector,status:l.status,payment:l.payment,furnished:l.furnished,badge:l.badge,lastChecked:l.checked,link:'#listing-'+l.id,videos:(l.videos||[]).map(v=>v.kind),nearest:Object.fromEntries(['school','health','market','bus'].map(k=>[k,nearest(l,k)?.m??null]))}))},
 {name:'convert_currency', description:'Convert an amount between RWF, USD, EUR, GBP and CAD at Unique Estate reference rates (RWF per unit).', inputSchema:{type:'object',properties:{amount:{type:'number'},from:{type:'string'},to:{type:'string'}},required:['amount','from','to']},
  execute: ({amount,from,to}) => { const r = {RWF:1, ...S.settings.rates}; const f = r[String(from).toUpperCase()], t = r[String(to).toUpperCase()]; if (!f||!t) throw new Error('Unknown currency'); return {result: Math.round(amount*f/t), rates:S.settings.rates, ratesDate:S.settings.ratesDate||today()}; }},
 {name:'affordability', description:'Estimate the monthly mortgage payment for a price in RWF given a deposit percentage, annual interest rate and term in years, and the share of a monthly income it takes. Income may be in any supported currency.', inputSchema:{type:'object',properties:{priceRWF:{type:'number'},depositPct:{type:'number'},ratePct:{type:'number'},years:{type:'number'},monthlyIncome:{type:'number'},incomeCurrency:{type:'string'}},required:['priceRWF']},
  execute: ({priceRWF, depositPct=30, ratePct=16, years=20, monthlyIncome, incomeCurrency='RWF'}) => { const P = priceRWF*(1-depositPct/100), i = ratePct/1200, n = years*12; const m = i ? P*i/(1-Math.pow(1+i,-n)) : P/n; const r = {RWF:1,...S.settings.rates}; const inc = monthlyIncome ? monthlyIncome*(r[String(incomeCurrency).toUpperCase()]||1) : null; return {loanRWF:Math.round(P), depositRWF:Math.round(priceRWF-P), monthlyRWF:Math.round(m), shareOfIncomePct: inc? Math.round(m/inc*100) : null, note:'Estimate only, not a credit decision. Diaspora mortgages in Rwanda typically lend 70–75% over up to 20 years at about 15.5–16%.'}; }},
 {name:'price_guide', description:'Typical price range by district from published listings.', inputSchema:{type:'object',properties:{mode:{type:'string',enum:['sale','rent']}}},
  execute: ({mode}) => { const g = {}; pub().filter(l=>!mode||l.mode===mode).forEach(l=>{ const k=l.district+' ('+l.mode+')'; (g[k]=g[k]||[]).push(l.price); }); return Object.fromEntries(Object.entries(g).map(([k,v])=>[k,{minRWF:Math.min(...v),maxRWF:Math.max(...v),listings:v.length}])); }}
];
const AI_SYSTEM = () => `You are the Unique Estate AI property assistant on uniqueestate.rw. Unique Estate is a verified apartment marketplace for Rwanda only, run by Ecogenius Consultants Ltd in Kigali (phone/WhatsApp +250 791 391 088, email ecogeniusconsultants@gmail.com).
Rules: answer only from the tools' data; never invent listings or prices. Use tools for every listing, price, conversion or affordability question. State the date of figures (listing last-checked date, rates date ${S.settings.ratesDate||today()}). Label affordability as an estimate, not a credit decision. Never give legal or investment advice. Foreign buyers hold land on leases of up to 99 years; anyone wanting a legal opinion should speak to a lawyer. When unsure or when the person wants to proceed, suggest booking a meeting (#book) or chatting with an agent (#chat). Mention listings by title and give their link like #listing-id. Keep answers short and plain, in the visitor's language. Today is ${today()}.`;
function bindAI(ctx){
 const f = $('#aiform'); const box = $('#aimsgs'); if (!f) return;
 const hist = [];
 if (ctx) hist.push({role:'user', content:'I am looking at the listing ' + ctx.title + ' (id ' + ctx.id + ').'}, {role:'assistant', content:'Noted, I will use that listing for your questions.'});
 const add = (cls, text) => { const d = document.createElement('div'); d.className = 'msg ' + cls; d.textContent = text; box.appendChild(d); box.scrollTop = 1e9; return d; };
 const linkify = el => { el.innerHTML = h(el.textContent).replace(/#(listing-[a-z0-9-]+|book|chat|for-sale|for-rent|map)/g, '<a href="#$1">#$1</a>'); };
 const ask = async q => {
  add('me', q); hist.push({role:'user', content:q});
  const out = add('them', 'Thinking…');
  if (!S.sample){ out.textContent = fallbackAnswer(q); linkify(out); return; }
  try {
   const r = await S.sample([{role:'user',content:AI_SYSTEM()},{role:'assistant',content:'Understood.'}, ...hist], {tools:AI_TOOLS(), cache:false, onText:({text}) => { out.textContent = text; box.scrollTop = 1e9; }});
   out.textContent = r.text; linkify(out); hist.push({role:'assistant', content:r.text});
   logEvent('ai');
  } catch(err){ hist.pop(); out.textContent = err.code === 'not_granted' ? fallbackAnswer(q) : 'Sorry, I cannot answer right now. Please chat with an agent (#chat) or WhatsApp +250 791 391 088.'; linkify(out); }
 };
 f.addEventListener('submit', e => { e.preventDefault(); const q = f.q.value.trim(); if (q){ f.q.value=''; ask(q); } });
 $$('#aichips button').forEach(b => b.addEventListener('click', () => ask(b.textContent)));
}
function fallbackAnswer(q){
 const m = q.toLowerCase(); const mode = /rent|let|month/.test(m) ? 'rent' : 'sale';
 const beds = +(m.match(/(\d)\s*-?\s*bed/)||[])[1] || 0; const mil = +(m.match(/(\d+)\s*(m|million)/)||[])[1];
 const r = pub().filter(l => l.mode===mode && l.beds>=beds && (!mil || l.price <= mil*1e6)).slice(0,3);
 return (r.length ? 'Matching apartments: ' + r.map(l => `${l.title} (${money(l.price,l.mode)}) #listing-${l.id}`).join('; ') + '.' : 'I found no exact match.') + ' For a full answer, chat with an agent (#chat) or book a meeting (#book).';
}

/* ---------- GeoWeb map ---------- */
const BOX = {lng0:29.98, lat0:-1.88, k:4545}; // px per degree, ≈24.3 m per px
const P = (lat,lng) => [ (lng-BOX.lng0)*BOX.k, (BOX.lat0-lat)*BOX.k ];
const POI = {
 school:{c:'#2E7D5B',i:'S',n:'Schools and universities',pts:[['Primary school, Kibagabaga',-1.925,30.116],['School, Nyarutarama',-1.934,30.104],['Secondary school, Kicukiro',-1.981,30.104],['School, Kacyiru',-1.939,30.090],['School, Rebero',-1.993,30.068],['School, Kinyinya',-1.912,30.099],['University, Gikondo',-1.968,30.068],['School, Kagarama',-1.996,30.098]]},
 health:{c:'#B5562F',i:'H',n:'Hospitals and clinics',pts:[['King Faisal Hospital',-1.945,30.094],['CHUK hospital',-1.948,30.061],['Kibagabaga Hospital',-1.931,30.119],['Health centre, Kicukiro',-1.986,30.103],['Health centre, Kinyinya',-1.909,30.092]]},
 market:{c:'#C9A227',i:'M',n:'Markets and banks',pts:[['Kimironko Market',-1.949,30.126],['Nyabugogo market',-1.937,30.046],['Bank branch, Kacyiru',-1.946,30.087],['Kicukiro Centre',-1.976,30.104],['Bank branch, Kimihurura',-1.953,30.083],['Market, Gacuriro',-1.921,30.101]]},
 bus:{c:'#0F2C4C',i:'B',n:'Bus stops',pts:[['Bus stop, Kibagabaga',-1.928,30.111],['Bus stop, Kacyiru',-1.943,30.084],['Bus stop, Niboye',-1.983,30.111],['Bus stop, Kimihurura',-1.950,30.079],['Bus stop, Rebero',-1.988,30.076],['Bus stop, Nyarutarama',-1.938,30.099],['Bus stop, Gacuriro',-1.917,30.097],['Bus stop, Kagarama',-1.989,30.092]]}
};
const ROADS = [[[-1.937,30.046],[-1.944,30.061],[-1.948,30.080],[-1.955,30.100],[-1.963,30.125],[-1.968,30.139]],[[-1.944,30.061],[-1.970,30.075],[-1.985,30.100],[-1.995,30.130]],[[-1.948,30.080],[-1.935,30.095],[-1.920,30.100],[-1.900,30.105]],[[-1.955,30.100],[-1.930,30.115],[-1.912,30.130]]];
function distM(a,b,c,d){ const R=6371000, t=Math.PI/180, x=(d-b)*t*Math.cos((a+c)/2*t), y=(c-a)*t; return Math.round(Math.sqrt(x*x+y*y)*R); }
function nearest(l, k){ if (l.lat==null) return null; let best=null; for (const p of POI[k].pts){ const m = distM(l.lat,l.lng,p[1],p[2]); if (!best || m<best.m) best={name:p[0],m}; } return best; }
let layers = {listings:true, school:true, health:true, market:true, bus:true, rings:true};
function mapSvg({focus}={}){
 const inK = pub().filter(l => l.lat > -2.04 && l.lat < -1.88 && l.lng > 29.98 && l.lng < 30.2);
 const pins = inK.map(l => { const [x,y]=P(l.lat,l.lng); const on = focus && focus.id===l.id; return `<g class="pin" data-id="${h(l.id)}" tabindex="0" role="button" aria-label="${h(l.title)}"><circle cx="${x}" cy="${y}" r="${on?13:10}" fill="${l.mode==='rent'?'#C9A227':'#B5562F'}" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y-16}" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor" paint-order="stroke" stroke="light-dark(#fff,#0f2236)" stroke-width="4">${h(on||!focus?l.title.split(',')[0]:'')}</text></g>`; }).join('');
 const poi = Object.entries(POI).map(([k,v]) => `<g data-layer="${k}">${v.pts.map(p=>{const [x,y]=P(p[1],p[2]);return `<g><title>${h(p[0])}</title><rect x="${x-8}" y="${y-8}" width="16" height="16" rx="3" fill="${v.c}"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="12" fill="#fff" font-weight="700">${v.i}</text></g>`}).join('')}</g>`).join('');
 const rings = focus && focus.lat > -2.04 ? (()=>{ const [x,y]=P(focus.lat,focus.lng); return `<g data-layer="rings" fill="none" stroke="#0F2C4C" stroke-dasharray="6 5" stroke-width="2">${[[500,'500 m'],[1000,'1 km'],[3000,'3 km']].map(([m,t])=>`<circle cx="${x}" cy="${y}" r="${m/24.3}"/><text x="${x}" y="${y-m/24.3-3}" text-anchor="middle" font-size="${m===500?7:9}" fill="currentColor" stroke="none">${t}</text>`).join('')}</g>`; })() : '';
 const road = ROADS.map(r => `<polyline points="${r.map(p=>P(p[0],p[1]).join(',')).join(' ')}" fill="none" stroke="light-dark(#f4f4f4,#3a5878)" stroke-width="9" stroke-linecap="round"/><polyline points="${r.map(p=>P(p[0],p[1]).join(',')).join(' ')}" fill="none" stroke="light-dark(#e3c873,#8a7a3c)" stroke-width="4" stroke-linecap="round"/>`).join('');
 const fx = focus && focus.lat > -2.04 ? P(focus.lat,focus.lng) : null;
 const vb = fx ? `${Math.max(0,Math.min(540,fx[0]-230))} ${Math.max(0,Math.min(380,fx[1]-160))} 460 320` : '0 0 1000 700';
 return `<div class="mapwrap"><svg viewBox="${vb}" role="img" aria-label="GeoWeb map of Kigali listings">
  <path d="M0 0H560L520 120 470 250 430 330 330 360 280 470 250 700H0Z" fill="light-dark(#e7efe0,#14304a)"/><path d="M560 0H1000V420L760 470 600 440 470 250 520 120Z" fill="light-dark(#dfeadb,#163552)"/><path d="M280 470 330 360 430 330 470 250 600 440 760 470 1000 420V700H250Z" fill="light-dark(#e9ecdc,#122c45)"/>
  <path d="M0 520C120 540 200 600 250 700" fill="none" stroke="#7fb3d5" stroke-width="10"/>
  <text x="120" y="250" font-size="22" fill="light-dark(#5b6b57,#8fa6bd)">Nyarugenge</text><text x="720" y="140" font-size="22" fill="light-dark(#5b6b57,#8fa6bd)">Gasabo</text><text x="640" y="620" font-size="22" fill="light-dark(#5b6b57,#8fa6bd)">Kicukiro</text>
  ${road}${(()=>{const [x,y]=P(-1.968,30.139);return `<text x="${x}" y="${y+26}" font-size="13" text-anchor="middle" fill="currentColor">✈ Kigali airport</text>`})()}
  ${rings}${poi}<g data-layer="listings">${pins}</g></svg></div>`;
}
function applyLayers(){ if (LM.map) LM.sync(); $$('[data-layer]').forEach(g => g.style.display = layers[g.dataset.layer] === false ? 'none' : ''); }
function nearList(l){
 return `<h3>${h(l.title)}</h3><p class="muted" style="margin-top:0">${l.beds?h(l.beds)+' bed':'Studio'} · ${h(l.size)} m² · ${h(money(l.price,l.mode))}</p>` + (l.lat > -2.04 ? `<div class="kv">${['school','health','market','bus'].map(k=>{const n=nearest(l,k);const walk=Math.round(n.m/80);return `<div>${h(n.name)}</div><div>${n.m<1000?n.m+' m':(n.m/1000).toFixed(1)+' km'} · ${walk<=20?walk+' min walk':Math.max(2,Math.round(n.m/400))+' min drive'}</div>`}).join('')}</div>` : '<p>This apartment is outside Kigali; its GeoWeb layer is being prepared.</p>') + `<p style="margin-top:12px"><a class="btn sm" href="#listing-${h(l.id)}">Open listing</a></p>`;
}
function bindMap(focus){
 applyLayers();
 if (focus) $('#near').innerHTML = nearList(focus);
 $$('.pin').forEach(p => { const go = () => { const l = S.listings.find(x=>x.id===p.dataset.id); if (focus) location.hash = 'listing-'+l.id; else { $('#near').innerHTML = nearList(l); } }; p.addEventListener('click', go); p.addEventListener('keydown', e => { if (e.key==='Enter') go(); }); });
}
V.map = () => `<div class="pagehead"><div class="wrap"><h1>GeoWeb map</h1><p>Every apartment and what is nearby</p></div></div>
 <section class="band"><div class="wrap layout">
  <div class="panel legend"><h3>Map layers</h3>
   <label><input type="checkbox" data-l="listings" checked> <span style="color:#B5562F">●</span> For sale <span style="color:#C9A227">●</span> For rent</label>
   ${Object.entries(POI).map(([k,v])=>`<label><input type="checkbox" data-l="${k}" checked> <span style="background:${v.c};color:#fff;border-radius:3px;padding:0 5px;font-weight:700">${v.i}</span> ${v.n}</label>`).join('')}
   <div id="near" style="margin-top:16px"><p class="small muted">Select an apartment pin to see distances to the nearest school, clinic, market and bus stop.</p></div>
  </div>
  <div><div id="mapbox">${mapSvg()}</div><p class="small muted" id="mapsrc">Schematic map of Kigali. Places of interest are approximate sample points, to be replaced by Ecogenius GIS layers; distances are straight-line estimates. Apartments outside Kigali: ${pub().filter(l=>!(l.lat>-2.04&&l.lat<-1.88)).map(l=>`<a href="#listing-${h(l.id)}">${h(l.title)}</a>`).join(', ')||'none'}.</p></div>
 </div></section>`;
function afterMap(){ bindMap(null); ortho(null); $$('[data-l]').forEach(c => c.addEventListener('change', () => { layers[c.dataset.l] = c.checked; applyLayers(); })); }

/* ---------- orthophoto (Leaflet over locally stored imagery tiles) ---------- */
const LM = {map:null, groups:{}, sync(){ for (const [k,g] of Object.entries(this.groups)) { if (layers[k]===false) this.map.removeLayer(g); else g.addTo(this.map); } }};
let tileInfo; // undefined = not checked, null = no tiles published
async function loadTileInfo(){
 if (tileInfo !== undefined) return tileInfo;
 try { const r = await fetch('tiles/manifest.json', {cache:'no-cache'}); tileInfo = r.ok ? await r.json() : null; } catch(e){ tileInfo = null; }
 return tileInfo;
}
function loadLeaflet(){
 if (window.L) return Promise.resolve(window.L);
 return new Promise((res, rej) => {
  const c = document.createElement('link'); c.rel='stylesheet'; c.href='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'; document.head.appendChild(c);
  const j = document.createElement('script'); j.src='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'; j.onload=()=>res(window.L); j.onerror=rej; document.body.appendChild(j);
 });
}
async function ortho(focus){
 const info = await loadTileInfo(); const box = $('#mapbox');
 if (!info || !box) return;
 let L; try { L = await loadLeaflet(); } catch(e){ return; }
 if (!$('#mapbox')) return;
 box.innerHTML = '<div id="lmap" class="mapwrap" style="height:min(70vh,620px)"></div>';
 const b = info.bounds; // [[south,west],[north,east]]
 const map = L.map('lmap', {maxBounds:L.latLngBounds(b).pad(0.2), minZoom:info.minZoom, maxZoom:(info.maxZoom||15)+2, attributionControl:true});
 LM.map = map; LM.groups = {};
 L.tileLayer('tiles/{z}/{x}/{y}.jpg', {minZoom:info.minZoom, maxNativeZoom:info.maxZoom, maxZoom:(info.maxZoom||15)+2, bounds:b, attribution:h(info.attribution||'') + (info.date ? ' · imagery ' + h(info.date) : '')}).addTo(map);
 const roads = L.layerGroup(ROADS.map(r => L.polyline(r, {color:'#f2d27a', weight:3, opacity:.85})));
 roads.addTo(map);
 for (const [k,v] of Object.entries(POI)) LM.groups[k] = L.layerGroup(v.pts.map(p => L.marker([p[1],p[2]], {icon:L.divIcon({className:'', html:`<span style="display:grid;place-items:center;width:20px;height:20px;border-radius:4px;background:${v.c};color:#fff;font:700 12px 'Times New Roman',serif;border:1px solid #fff">${v.i}</span>`, iconSize:[20,20]}), title:p[0]}).bindTooltip(p[0])));
 LM.groups.listings = L.layerGroup(pub().filter(l=>l.lat!=null).map(l => L.circleMarker([l.lat,l.lng], {radius:focus&&focus.id===l.id?11:8, color:'#fff', weight:3, fillColor:l.mode==='rent'?'#C9A227':'#B5562F', fillOpacity:1}).bindTooltip(l.title, {permanent:!!(focus&&focus.id===l.id), direction:'top'}).on('click', () => { if (focus) location.hash='listing-'+l.id; else $('#near').innerHTML = nearList(l); })));
 if (focus && focus.lat!=null){ LM.groups.rings = L.layerGroup([500,1000,3000].map(m => L.circle([focus.lat,focus.lng], {radius:m, color:'#ffffff', weight:2, dashArray:'6 5', fill:false}))); map.setView([focus.lat,focus.lng], Math.min(info.maxZoom||15, 15)); }
 else map.fitBounds(L.latLngBounds(info.focusBounds || b));
 LM.sync();
 const src = $('#mapsrc'); if (src) src.textContent = `Satellite orthophoto: ${info.attribution||''}${info.date?', imagery of '+info.date:''}; refreshed every three months. Places of interest are approximate sample points until Ecogenius GIS layers are added; distances are straight-line estimates.`;
}

/* ===================== STAFF PORTAL ===================== */
function myRole(){
 const st = S.staff.find(s => s.uid && s.uid === S.uid && s.active !== false);
 S.me = st || null;
 if (S.isOwner) return st?.role === 'admin' || !st ? 'admin' : (st.role === 'manager' ? 'admin' : st.role);
 return st ? st.role : null;
}
V.portal = () => {
 if (!S.db) return `<section class="band"><div class="wrap"><h1>Staff portal</h1><p>The staff portal runs on the team's private site. Sign in to claude.ai, then open:</p><p><a class="btn navy" href="https://claude.ai/artifact/B6XDYpq9HP7Qp69NnfLF1D#portal" rel="noopener">Open the staff portal</a></p></div></section>`;
 const role = myRole();
 if (!role) return `<section class="band"><div class="wrap"><h1>Staff portal</h1><div class="panel"><p>This area is for Unique Estate staff. Your account is not linked to a staff profile yet.</p><p>Send this access ID to your administrator: <code id="myid">${h(S.uid||'(sign in first)')}</code> <button class="btn sm sec" id="copyid">Copy</button></p></div></div></section>`;
 const tabs = [['dashboard','Analytics'],['requests','Requests'],['chats','Client chats'],['listings','Listings'],['mail','Email notifications']];
 if (role === 'admin' || role === 'manager') tabs.push(['partners','Partners'],['team','Team'],['settings','Settings']);
 return `<div class="pagehead"><div class="wrap"><h1>Staff portal</h1><p>Signed in as ${h(S.me ? assigneeName(S.me) : 'Administrator (owner)')} · role: ${h(role)}</p></div></div>
 <section class="band" style="padding-top:20px"><div class="wrap"><div class="tabs" id="ptabs">${tabs.map(t=>`<button data-p="${t[0]}" class="${S.portalTab===t[0]?'on':''}">${t[1]}<span data-badge="${t[0]}"></span></button>`).join('')}</div><div id="pbody"></div></div></section>`;
};
function afterPortal(){
 $('#copyid')?.addEventListener('click', () => navigator.clipboard.writeText(S.uid||'').then(()=>toast('Copied'),()=>toast('Select the ID and copy it')));
 if (!$('#ptabs')) return;
 $$('#ptabs button').forEach(b => b.addEventListener('click', () => { S.portalTab = b.dataset.p; $$('#ptabs button').forEach(x=>x.classList.toggle('on',x===b)); renderPortal(); }));
 startStaffSubs(); renderPortal();
}
const isMgr = () => ['admin','manager'].includes(myRole());
const staffById = id => S.staff.find(s => s.id === id);
function visibleRequests(){ return isMgr() ? S.requests : S.requests.filter(r => r.assignee === S.me?.id); }

function startStaffSubs(){
 if (S.subs.requests) return;
 const since = Date.now() - 90*864e5;
 S.subs.requests = S.db.collection('requests').where('createdAt','>=',since).orderBy('createdAt','desc').limit(1000).onSnapshot(s => { S.requests = s.docs.map(d=>({id:d.id,...d.data()})); reconcile(); if (location.hash==='#portal') renderPortal(true); }, err => toast('Requests unavailable: ' + err.code));
 S.subs.clients = S.db.collection('clients').orderBy('updatedAt','desc').limit(200).onSnapshot(s => { S.clients = s.docs.map(d=>({id:d.id,...d.data()})); if (location.hash==='#portal') renderPortal(true); badges(); }, ()=>{});
 const d30 = dayOf(Date.now() - 29*864e5);
 S.subs.visits = S.db.collection('visits').orderBy('updatedAt','desc').limit(1000).onSnapshot(s => { S.visits = []; s.docs.forEach(d => { const v = d.data(); Object.entries(v.days||{}).forEach(([day,x]) => { if (day >= d30) S.visits.push({uid:v.uid||d.id, day, ...x}); }); }); if (location.hash==='#portal' && S.portalTab==='dashboard') renderPortal(true); }, ()=>{});
}
function badges(){
 const set = (k,n) => { const e = $(`[data-badge="${k}"]`); if (e) e.innerHTML = n ? ` <span class="pill new">${n}</span>` : ''; };
 const mine = visibleRequests().filter(r => ['assigned','queued','new'].includes(r.status)).length; set('requests', mine);
 set('chats', S.clients.filter(c => c.lastFrom==='client' && (isMgr() || c.assignee===S.me?.id)).length);
 set('mail', outbox().length);
}
/* keep staff open-counts true to the requests, and give queued requests to whoever is free */
let recT = null;
function reconcile(){
 clearTimeout(recT);
 recT = setTimeout(async () => {
  if (!isMgr() && !S.me) return;
  const max = +S.settings.maxOpen || MAX_OPEN;
  const open = r => ['assigned','in-progress'].includes(r.status);
  try {
   const lease = await S.db.doc('locks/allocate').acquire({holder:S.uid||'x', ttlMs:8000}); if (!lease.acquired) return;
   const counts = {}; S.requests.filter(open).forEach(r => counts[r.assignee] = (counts[r.assignee]||0)+1);
   const fresh = (await S.db.collection('staff').get()).docs.map(d=>({id:d.id,...d.data()}));
   for (const s of fresh) if ((s.open||0) !== (counts[s.id]||0)) await S.db.doc('staff/'+s.id).update({open: counts[s.id]||0});
   const queued = S.requests.filter(r => r.status==='queued').sort((a,b)=>a.createdAt-b.createdAt);
   for (const q of queued){
    const cand = fresh.filter(s => s.active!==false && s.takesRequests && (counts[s.id]||0) < max).sort((a,b)=>(counts[a.id]||0)-(counts[b.id]||0)||(a.lastAssigned||0)-(b.lastAssigned||0))[0];
    if (!cand) break;
    counts[cand.id] = (counts[cand.id]||0)+1; cand.lastAssigned = Date.now();
    await S.db.doc('requests/'+q.id).update({status:'assigned', assignee:cand.id, assigneeTitle:cand.title, assignedAt:Date.now(), notified:false});
    syncClientStatus(q.clientUid, q.id, 'assigned', cand.id);
    await S.db.doc('staff/'+cand.id).update({open:counts[cand.id], lastAssigned:cand.lastAssigned});
   }
  } catch(e){}
 }, 1500);
}
function renderPortal(soft){
 const b = $('#pbody'); if (!b) return;
 if (soft && b.contains(document.activeElement) && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { badges(); return; }
 const t = S.portalTab;
 b.innerHTML = ({dashboard:pDash, requests:pReq, chats:pChats, listings:pListings, mail:pMail, partners:pPartners, team:pTeam, settings:pSettings}[t] || pDash)();
 ({requests:bReq, chats:bChats, listings:bListings, mail:bMail, partners:bPartners, team:bTeam, settings:bSettings}[t] || (()=>{}))();
 badges();
}

/* ---- analytics ---- */
function pDash(){
 const mgr = isMgr(); const R = visibleRequests(); const d30 = Date.now()-30*864e5;
 const r30 = R.filter(r=>r.createdAt>=d30);
 const vis = S.visits; const pv = vis.reduce((a,v)=>a+Object.values(v.pages||{}).reduce((x,y)=>x+y,0),0);
 const days = [...Array(14)].map((_,i)=>dayOf(Date.now()-(13-i)*864e5));
 const perDay = days.map(d => vis.filter(v=>v.day===d).length); const mx = Math.max(1,...perDay);
 const pages = {}; vis.forEach(v => Object.entries(v.pages||{}).forEach(([k,n]) => pages[k]=(pages[k]||0)+n));
 const lv = {}; vis.forEach(v => Object.entries(v.listings||{}).forEach(([k,n]) => lv[k]=(lv[k]||0)+n));
 const top = (o,n) => Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,n);
 const bars = (rows) => { const m = Math.max(1,...rows.map(r=>r[1])); return `<div class="bars">${rows.map(([k,n])=>`<div class="bar"><span>${h(k)}</span><i style="width:${n/m*100}%"></i><b>${n}</b></div>`).join('')||'<p class="small muted">No data yet.</p>'}</div>`; };
 const kinds = {}; r30.forEach(r => kinds[r.kind]=(kinds[r.kind]||0)+1);
 const meet = r30.filter(r=>r.kind==='meeting').length, orders = r30.filter(r=>r.kind==='order').length, done = r30.filter(r=>r.status==='done').length;
 const visitors = new Set(vis.map(v=>v.uid)).size;
 const staffRows = S.staff.filter(s=>mgr || s.id===S.me?.id).map(s => {
  const mine = S.requests.filter(r=>r.assignee===s.id); const m30 = mine.filter(r=>r.createdAt>=d30);
  const resp = mine.filter(r=>r.firstResponseAt && r.assignedAt).map(r=>(r.firstResponseAt-r.assignedAt)/36e5);
  const avg = resp.length ? (resp.reduce((a,b)=>a+b,0)/resp.length).toFixed(1)+' h' : '–';
  const chats = S.clients.filter(c=>c.assignee===s.id).reduce((a,c)=>a+(c.messages||[]).filter(m=>m.staffId===s.id).length,0);
  return [assigneeName(s), mine.filter(r=>['assigned','in-progress'].includes(r.status)).length, m30.length, m30.filter(r=>r.kind==='meeting').length, m30.filter(r=>r.kind==='order').length, m30.filter(r=>r.status==='done').length, avg, chats];
 });
 return `<div class="kpis">
  ${mgr?`<div class="kpi"><b>${vis.filter(v=>v.day===today()).length}</b><span>Visitors today</span></div><div class="kpi"><b>${visitors}</b><span>Unique visitors, 30 days</span></div><div class="kpi"><b>${pv}</b><span>Page views, 30 days</span></div>`:''}
  <div class="kpi"><b>${r30.length}</b><span>Requests, 30 days</span></div><div class="kpi"><b>${meet}</b><span>Meetings booked</span></div><div class="kpi"><b>${orders}</b><span>Orders</span></div><div class="kpi"><b>${done}</b><span>Completed</span></div>
  ${mgr?`<div class="kpi"><b>${visitors?Math.round(r30.length/visitors*100):0}%</b><span>Visitor-to-request rate</span></div>`:''}
 </div>
 ${mgr?`<div class="two" style="margin-top:22px;align-items:start"><div class="panel"><h3>Visitors per day, last 14 days</h3><div class="cols" style="margin-top:22px">${perDay.map((n,i)=>`<div style="height:${n/mx*100}%" title="${days[i]}: ${n}"><span>${n||''}</span></div>`).join('')}</div><div style="display:flex;justify-content:space-between" class="small muted"><span>${days[0]}</span><span>${days[13]}</span></div></div>
 <div class="panel"><h3>Most visited pages</h3>${bars(top(pages,7))}</div></div>
 <div class="two" style="margin-top:22px;align-items:start"><div class="panel"><h3>Most viewed apartments</h3>${bars(top(lv,7).map(([k,n])=>[S.listings.find(l=>l.id===k)?.title||k,n]))}</div><div class="panel"><h3>Requests by type, 30 days</h3>${bars(top(kinds,6))}</div></div>`:''}
 <div class="panel" style="margin-top:22px"><h3>${mgr?'Results per team member':'My results'} <span class="small muted">(30 days; open = now)</span></h3><div class="scroll"><table class="stack"><thead><tr><th>Team member</th><th>Open now</th><th>Requests</th><th>Meetings</th><th>Orders</th><th>Completed</th><th>Avg. first response</th><th>Chat replies</th></tr></thead><tbody>${staffRows.map(r=>`<tr>${r.map(c=>`<td>${h(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>
 ${mgr?`<div class="panel" style="margin-top:22px"><h3>Client results</h3><div class="scroll"><table class="stack"><thead><tr><th>Client</th><th>Request</th><th>Agent</th><th>Status</th><th>Outcome</th></tr></thead><tbody>${S.requests.slice(0,40).map(full).map(r=>`<tr><td>${h(r.name||'Visitor')}<br><span class="small muted">${h(r.country)}</span></td><td>${h(r.title)}</td><td>${h(assigneeName(staffById(r.assignee)))}</td><td><span class="pill ${h(r.status)}">${h(r.status)}</span></td><td>${h(r.outcome||'')}</td></tr>`).join('')||'<tr><td colspan="5">No requests yet.</td></tr>'}</tbody></table></div></div>`:''}`;
}

/* ---- requests ---- */
let reqFilter = 'open';
function pReq(){
 const mgr = isMgr();
 let R = visibleRequests();
 if (reqFilter==='open') R = R.filter(r=>!['done','cancelled'].includes(r.status)); else if (reqFilter==='queued') R = R.filter(r=>r.status==='queued'); else if (reqFilter==='closed') R = R.filter(r=>['done','cancelled'].includes(r.status));
 return `<div class="chips" style="margin-bottom:12px">${['open','queued','closed','all'].map(f=>`<button data-rf="${f}" style="${reqFilter===f?'background:var(--navy);color:#fff':''}">${f}</button>`).join('')}</div>
 <p class="small muted">Requests are given automatically to the team member with the fewest open requests, never more than ${h(S.settings.maxOpen||MAX_OPEN)} each. ${mgr?'Queued requests are assigned as soon as someone has room.':''}</p>
 <div class="scroll"><table class="stack"><thead><tr><th>Received</th><th>Request</th><th>Client</th><th>Assigned to</th><th>Status and outcome</th></tr></thead><tbody>
 ${R.map(full).map(r=>`<tr data-r="${h(r.id)}"><td>${h(fmtDate(r.createdAt))}<br><span class="small muted">${h(r.id)}</span></td>
  <td><b>${h(r.title)}</b>${r.slotText?`<br><i class="fa-regular fa-clock"></i> ${h(r.slotText)}`:''}${r.meetLink?`<br><a href="${h(r.meetLink)}"><i class="fa-solid fa-video"></i> Join online meeting</a>`:''}${r.message?`<br><span class="small">“${h(r.message)}”</span>`:''}${r.budget?`<br><span class="small">Budget: ${h(r.budget)}</span>`:''}</td>
  <td>${h(r.name)}<br><span class="small">${r.email?`<a href="mailto:${h(r.email)}">${h(r.email)}</a><br>`:''}${r.phone?`<a href="https://wa.me/${h(String(r.phone).replace(/\D/g,''))}">${h(r.phone)}</a><br>`:''}${h(r.country)}</span></td>
  <td>${mgr?`<select data-as aria-label="Assign">${['<option value="">Queue</option>',...S.staff.filter(s=>s.active!==false).map(s=>`<option value="${h(s.id)}" ${s.id===r.assignee?'selected':''}>${h(s.name||s.title)} (${s.open||0})</option>`)].join('')}</select>`:h(assigneeName(staffById(r.assignee)))}</td>
  <td><select data-st aria-label="Status">${['queued','assigned','in-progress','done','cancelled'].map(s=>`<option ${s===r.status?'selected':''}>${s}</option>`).join('')}</select><input data-oc placeholder="Outcome (e.g. reserved unit 4B)" value="${h(r.outcome||'')}" style="margin-top:6px"></td></tr>`).join('') || '<tr><td colspan="5">No requests here.</td></tr>'}
 </tbody></table></div>`;
}
function bReq(){
 $$('[data-rf]').forEach(b => b.addEventListener('click', () => { reqFilter = b.dataset.rf; renderPortal(); }));
 $$('tr[data-r]').forEach(tr => {
  const id = tr.dataset.r; const r = S.requests.find(x=>x.id===id);
  const upd = async patch => { try { if (!r.firstResponseAt && patch.status && patch.status!=='queued') patch.firstResponseAt = Date.now(); await S.db.doc('requests/'+id).update(patch); if (r.clientUid) syncClientStatus(r.clientUid, id, patch.status); toast('Saved'); } catch(e){ toast('Not saved: ' + (e.code||'error')); } };
  $('[data-st]',tr).addEventListener('change', e => upd({status:e.target.value}));
  $('[data-oc]',tr).addEventListener('change', e => upd({outcome:e.target.value.slice(0,300)}));
  $('[data-as]',tr)?.addEventListener('change', async e => { const s = staffById(e.target.value); await upd(s ? {assignee:s.id, assigneeTitle:s.title, status:'assigned', assignedAt:Date.now(), notified:false} : {assignee:'', status:'queued'}); });
 });
}
async function syncClientStatus(uid, reqId, status, assignee){
 if (!status || !uid) return;
 try { const ref = S.db.doc('clients/'+uid); const s = await ref.get(); if (!s.exists) return; const c = s.data(); await ref.update({requests:(c.requests||[]).map(x=>x.id===reqId?{...x,status}:x), ...(assignee && !c.assignee ? {assignee} : {})}); } catch(e){}
}

/* ---- chats ---- */
let openChat = null;
function pChats(){
 const list = S.clients.filter(c => (c.messages||[]).length && (isMgr() || c.assignee===S.me?.id));
 const c = list.find(x=>x.id===openChat) || list[0]; openChat = c?.id || null;
 return `<div class="layout"><div class="panel" style="padding:8px">${list.map(x=>`<button data-c="${h(x.id)}" style="display:block;width:100%;text-align:left;border:0;border-bottom:1px solid var(--line);background:${x.id===openChat?'var(--alt)':'none'};color:var(--ink);padding:10px;cursor:pointer">${x.lastFrom==='client'?'<span class="pill new">new</span> ':''}<b>${h(x.name||'Visitor')}</b><br><span class="small muted">${h((x.messages||[]).slice(-1)[0]?.text?.slice(0,60))}</span><br><span class="small muted">${h(assigneeName(staffById(x.assignee)))}</span></button>`).join('')||'<p class="small muted" style="padding:8px">No conversations yet.</p>'}</div>
 <div>${c?`<div class="chatbox"><div class="msgs" id="smsgs">${(c.messages||[]).map(m=>`<div class="msg ${m.from==='client'?'them':'me'}">${h(m.text)}<small>${m.from==='client'?h(c.name||'Client'):h(m.staffName||'Agent')} · ${h(fmtDate(m.at))}</small></div>`).join('')}</div><form class="composer" id="sform"><input name="text" placeholder="Reply to ${h(c.name||'client')}…" required autocomplete="off"><button class="btn" aria-label="Send"><i class="fa-solid fa-paper-plane"></i></button></form></div><p class="small muted">${h(c.email||'')} ${h(c.phone||'')} ${h(c.country||'')}</p>`:''}</div></div>`;
}
function bChats(){
 $$('[data-c]').forEach(b => b.addEventListener('click', () => { openChat = b.dataset.c; renderPortal(); }));
 const m = $('#smsgs'); if (m) m.scrollTop = 1e9;
 $('#sform')?.addEventListener('submit', async e => {
  e.preventDefault(); const text = e.target.text.value.trim(); if (!text) return; e.target.text.value='';
  try { const ref = S.db.doc('clients/'+openChat); const s = await ref.get(); const c = s.data();
   await ref.update({messages:[...(c.messages||[]), {from:'staff', staffId:S.me?.id||'admin', staffName:S.me?.name||S.me?.title||'Unique Estate', text, at:Date.now()}].slice(-150), lastFrom:'staff', updatedAt:Date.now(), ...(c.assignee?{}:{assignee:S.me?.id||''})});
   if (c.requestId){ const r = S.requests.find(x=>x.id===c.requestId); if (r && !r.firstResponseAt) S.db.doc('requests/'+r.id).update({firstResponseAt:Date.now(), status:r.status==='assigned'?'in-progress':r.status}).catch(()=>{}); }
  } catch(err){ toast('Reply not sent'); }
 });
}

/* ---- listings management ---- */
let editing = null;
function pListings(){
 const L = S.listings;
 const e = editing ? (L.find(l=>l.id===editing) || {}) : null;
 const can = S.canEdit;
 if (e) return listingForm(e);
 return `<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center"><p class="muted" style="margin:0">${L.length} listings, featured and verified ones included. Click Edit to change any detail, swap the photos, change the badge or remove it from the home page. Changes go live the moment you save.</p>${can?'<button class="btn" id="newl"><i class="fa-solid fa-plus"></i> Add a new apartment</button>':'<p class="small">Only editors can add listings.</p>'}</div>
 ${S.listingsLive?'':'<p class="note small">The database has no listings yet; the website shows the sample listings. Add your first apartment to replace them.</p>'}
 <div class="scroll" style="margin-top:12px"><table class="stack"><thead><tr><th>Photo</th><th>Apartment</th><th>Price</th><th>Status</th><th></th></tr></thead><tbody>${L.map(l=>`<tr><td><img src="${h(safeUrl((l.images||[])[0]))}" alt="" style="width:90px;aspect-ratio:4/3;object-fit:cover;border-radius:4px"></td><td><b>${h(l.title)}</b><br><span class="small">${h(l.sector)}, ${h(l.district)} · ${h(l.badge)} · checked ${h(l.checked)}</span></td><td>${h(money(l.price,l.mode))}</td><td>${l.published===false?'Hidden':'Live'}${l.featured?' · featured':''}${l.demoPhotos?'<br><span class="pill new">Demo photos: replace</span>':''}${l.social?`<br><span class="small muted">Social: ${h(fmtDate(l.social.at))}</span>`:''}</td><td style="white-space:nowrap">${can&&S.listingsLive?`<button class="btn sm sec" data-ed="${h(l.id)}">Edit</button> `:''}<button class="btn sm sec" data-sh="${h(l.id)}"><i class="fa-solid fa-share-nodes"></i> Share</button></td></tr>`).join('')}</tbody></table></div>`;
}
function listingForm(e){
 const sel = (n, opts, v) => `<select name="${n}" id="lf-${n}">${opts.map(o=>`<option ${String(o)===String(v)?'selected':''}>${h(o)}</option>`).join('')}</select>`;
 const fld = (n, label, inner) => `<div><label for="lf-${n}">${label}</label>${inner}</div>`;
 const inp = (n, t='text', extra='') => `<input name="${n}" id="lf-${n}" type="${t}" value="${h(e[n]??'')}" ${extra}>`;
 return `<form id="lform" class="panel"><h3>${e.id?'Edit '+h(e.title):'Add a new apartment'}</h3>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:0 14px">
  ${fld('title','Title (e.g. Kacyiru Park, 2-bed)',inp('title','text','required'))}
  ${fld('mode','Listing for',`<select name="mode" id="lf-mode"><option value="sale" ${e.mode!=='rent'?'selected':''}>Sale</option><option value="rent" ${e.mode==='rent'?'selected':''}>Rent</option></select>`)}
  ${fld('status','Status',sel('status',[...STATUSES,'For rent'],e.status))}
  ${fld('district','District (Rwanda)',sel('district',RW_DISTRICTS,e.district||'Gasabo'))}
  ${fld('sector','Sector',inp('sector','text','required'))}
  ${fld('type','Property type',sel('type',['Apartment','Studio','Penthouse','Duplex','Townhouse','Villa'],e.type))}
  ${fld('beds','Bedrooms (0 = studio)',inp('beds','number','min="0" required'))}
  ${fld('baths','Bathrooms',inp('baths','number','min="0"'))}
  ${fld('size','Size (m²)',inp('size','number','min="0" required'))}
  ${fld('furnished','Furnished',sel('furnished',['Unfurnished','Semi-furnished','Furnished'],e.furnished))}
  ${fld('price','Price in RWF (monthly if rent)',inp('price','number','min="0" required'))}
  ${fld('payment','Payment mode',inp('payment','text','placeholder="30% deposit + 18 instalments"'))}
  ${fld('badge','Verification badge',sel('badge',['Gold','Silver','Bronze'],e.badge))}
  ${fld('checked','Last checked',inp('checked','date'))}
  ${fld('progress','Construction progress (%)',inp('progress','number','min="0" max="100"'))}
  ${fld('lat','Latitude (map pin)',inp('lat','number','step="0.0001"'))}
  ${fld('lng','Longitude (map pin)',inp('lng','number','step="0.0001"'))}
 </div>
 <label for="lf-desc">Description</label><textarea name="desc" id="lf-desc" rows="3">${h(e.desc||'')}</textarea>
 <label for="lf-ph">Photos (first photo is the cover)</label><input id="lf-ph" type="file" accept="image/*" multiple>
 <div id="lf-prev" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">${(e.images||[]).map((u,i)=>`<span style="position:relative"><img src="${h(safeUrl(u))}" alt="" style="width:110px;aspect-ratio:4/3;object-fit:cover;border-radius:4px"><button type="button" data-rm="${i}" aria-label="Remove photo" style="position:absolute;top:2px;right:2px;min-height:28px">✕</button></span>`).join('')}</div>
 <fieldset class="panel" style="margin-top:14px"><legend><b>Videos and architectural animations</b></legend>
  <p class="small muted" style="margin-top:0">Upload a video file (MP4, up to 32 MB; ask us to compress larger films) or paste a YouTube or Vimeo link. Uploaded videos play inside the listing; links open in a new tab.</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:0 12px"><div><label for="lf-vk">Type</label><select id="lf-vk">${VKINDS.map(k=>`<option>${k}</option>`).join('')}</select></div><div><label for="lf-vt">Title (optional)</label><input id="lf-vt" placeholder="e.g. 3-bed unit walkthrough"></div></div>
  <label for="lf-vf">Upload a video file</label><input id="lf-vf" type="file" accept="video/mp4,video/webm,video/quicktime">
  <label for="lf-vl">or paste a link</label><div style="display:flex;gap:8px"><input id="lf-vl" type="url" placeholder="https://www.youtube.com/watch?v=..."><button type="button" class="btn sm navy" id="lf-vadd">Add link</button></div>
  <div id="lf-vids" style="margin-top:10px"></div></fieldset>
 <div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:10px"><label style="font-weight:400;display:flex;gap:6px;align-items:center"><input type="checkbox" name="featured" ${e.featured?'checked':''} style="width:20px;min-height:20px"> Featured on home page</label><label style="font-weight:400;display:flex;gap:6px;align-items:center"><input type="checkbox" name="published" ${e.published!==false?'checked':''} style="width:20px;min-height:20px"> Published on website</label><label style="font-weight:400;display:flex;gap:6px;align-items:center"><input type="checkbox" name="buffer" ${e.id?'':'checked'} style="width:20px;min-height:20px"> Post to our social media through Buffer when I save</label></div>
 <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap"><button class="btn">Save and post</button><button type="button" class="btn sec" id="lcancel">Cancel</button>${e.id?'<button type="button" class="btn sec" id="ldel" style="margin-left:auto">Delete listing</button>':''}</div><div class="fmsg"></div></form>`;
}
function bListings(){
 $('#newl')?.addEventListener('click', () => { editing = '__new'; S.portalTab='listings'; $('#pbody').innerHTML = listingForm({checked:today(), published:true, images:[]}); bindLForm({}); });
 $$('[data-ed]').forEach(b => b.addEventListener('click', () => { editing = b.dataset.ed; renderPortal(); }));
 $$('[data-sh]').forEach(b => b.addEventListener('click', () => shareDialog(S.listings.find(l=>l.id===b.dataset.sh), false)));
 if ($('#lform')) bindLForm(S.listings.find(l=>l.id===editing) || {});
}
function bindLForm(e){
 const f = $('#lform'); let imgs = [...(e.images||[])];
 const prev = () => { $('#lf-prev').innerHTML = imgs.map((u,i)=>`<span style="position:relative"><img src="${h(safeUrl(u))}" alt="" style="width:110px;aspect-ratio:4/3;object-fit:cover;border-radius:4px"><button type="button" data-rm="${i}" aria-label="Remove photo" style="position:absolute;top:2px;right:2px;min-height:28px">✕</button></span>`).join(''); $$('[data-rm]',f).forEach(b=>b.addEventListener('click',()=>{imgs.splice(+b.dataset.rm,1);prev();})); };
 prev();
 let vids = [...(e.videos||[])];
 const vprev = () => { $('#lf-vids').innerHTML = vids.map((v,i)=>`<div style="display:flex;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid var(--line)"><i class="fa-solid ${safeVid(v.url)?'fa-film':'fa-link'}"></i><span style="flex:1"><b>${h(v.kind)}</b>${v.title?' · '+h(v.title):''}<br><span class="small muted" style="overflow-wrap:anywhere">${safeVid(v.url)?'Uploaded video':h(v.url)}</span></span><button type="button" class="btn sm sec" data-vrm="${i}">Remove</button></div>`).join('') || '<p class="small muted">No videos yet.</p>'; $$('[data-vrm]',f).forEach(b=>b.addEventListener('click',()=>{vids.splice(+b.dataset.vrm,1);vprev();})); };
 vprev();
 const vmeta = () => ({kind:$('#lf-vk').value, title:$('#lf-vt').value.trim().slice(0,80)});
 $('#lf-vadd').addEventListener('click', () => { const u = $('#lf-vl').value.trim(); if (!/^https:\/\//.test(u)) { toast('Paste a full https:// link'); return; } vids.push({url:u, ...vmeta()}); $('#lf-vl').value=''; $('#lf-vt').value=''; vprev(); });
 $('#lf-vf').addEventListener('change', async ev => {
  const file = ev.target.files[0]; if (!file) return; const msg = $('.fmsg', f);
  if (!S.assets){ toast('Video upload is for editors only.'); return; }
  if (file.size > 32*1024*1024){ msg.innerHTML = `<p class="note">This video is ${(file.size/1048576).toFixed(0)} MB; the limit is 32 MB. Compress it (720p MP4 is plenty) or upload it to YouTube and paste the link.</p>`; ev.target.value=''; return; }
  msg.textContent = 'Uploading video… keep this page open.';
  try { const a = await S.assets.upload(file); vids.push({url:a.url || '/_blob/'+a.id, ...vmeta()}); $('#lf-vt').value=''; vprev(); msg.textContent = 'Video uploaded. Click "Save and post" to publish it.'; } catch(err){ msg.textContent = 'Upload failed: ' + (err.message||err.code); }
  ev.target.value='';
 });
 $('#lf-ph').addEventListener('change', async ev => {
  if (!S.assets){ toast('Photo upload is for editors only.'); return; }
  const files = [...ev.target.files]; const msg = $('.fmsg', f);
  for (const [i,file] of files.entries()){ msg.textContent = `Uploading photo ${i+1} of ${files.length}…`; try { const a = await S.assets.upload(file); imgs.push(a.url || '/_blob/'+a.id); prev(); } catch(err){ msg.textContent = 'Upload failed: ' + (err.message||err.code); } }
  msg.textContent = files.length ? 'Photos uploaded.' : ''; ev.target.value='';
 });
 $('#lcancel').addEventListener('click', () => { editing = null; renderPortal(); });
 $('#ldel')?.addEventListener('click', async () => { const b = $('#ldel'); if (b.dataset.sure){ await S.db.doc('listings/'+e.id).delete(); editing=null; toast('Listing deleted'); renderPortal(); } else { b.dataset.sure=1; b.textContent='Click again to delete for good'; } });
 f.addEventListener('submit', async ev => {
  ev.preventDefault(); const d = Object.fromEntries(new FormData(f));
  if (!imgs.length){ $('.fmsg',f).innerHTML='<p class="note">Add at least one photo.</p>'; return; }
  const id = e.id || slugify(d.title) + '-' + Date.now().toString(36).slice(-4);
  const num = k => d[k]===''||d[k]==null ? null : +d[k];
  const doc = {title:d.title, mode:d.mode, status:d.mode==='rent'?'For rent':d.status, district:d.district, sector:d.sector, type:d.type, beds:num('beds')||0, baths:num('baths')||1, size:num('size')||0, furnished:d.furnished, price:num('price')||0, payment:d.payment, badge:d.badge, checked:d.checked||today(), progress:num('progress'), lat:num('lat'), lng:num('lng'), desc:d.desc, images:imgs, videos:vids, demoPhotos: !!e.demoPhotos && imgs.every(u => /^img\//.test(u)), featured:!!f.featured.checked, published:!!f.published.checked, updatedAt:Date.now(), createdAt:e.createdAt||Date.now(), createdBy:e.createdBy||S.me?.id||'admin'};
  try { await S.db.doc('listings/'+id).set(doc); toast('Saved. It is now live on the website.'); editing=null; renderPortal(); if (doc.published) { const L = {id, ...doc}; if (f.buffer.checked) postToBuffer(L, null).then(r => shareDialog(L, !e.id, r)); else shareDialog(L, !e.id); } } catch(err){ $('.fmsg',f).innerHTML = `<p class="note">Not saved (${h(err.code||'error')}). Only editors can post listings.</p>`; }
 });
}

/* ---- social sharing ---- */
function caption(l){
 const url = (S.settings.siteUrl || SITE_URL) + '#listing-' + l.id;
 const kind = (l.videos||[]).length ? ' Watch the ' + String((l.videos[0].kind||'video')).toLowerCase() + ' on the listing.' : '';
 const what = (l.beds ? l.beds + '-bedroom ' : '') + String(l.type||'apartment').toLowerCase();
 return {url, text:`${l.mode==='rent'?'For rent':'New for sale'} on Unique Estate: ${l.title}, ${l.sector}, ${l.district}.\n${what}, ${l.size} m², ${String(l.furnished||'').toLowerCase()}. ${money(l.price,l.mode)}. ${l.badge}-verified, checked ${l.checked}.${kind}\nBook a video call or site visit: ${url}\n#Kigali #Rwanda #RealEstate #ApartmentsForSale #UniqueEstate`};
}
function shareDialog(l, isNew, bufResult){
 if (!l) return;
 const c = caption(l), u = encodeURIComponent(c.url), t = encodeURIComponent(c.text);
 const d = dialog(`<h3>${isNew?'New apartment posted. Share it on social media':'Share this apartment'}</h3>
  <label for="sh-t">Post text (edit before copying)</label><textarea id="sh-t" rows="7">${h(c.text)}</textarea>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
   <a class="btn sm navy" href="https://www.facebook.com/sharer/sharer.php?u=${u}" rel="noopener"><i class="fa-brands fa-facebook-f"></i> Facebook</a>
   <a class="btn sm navy" id="sh-x" href="https://twitter.com/intent/tweet?text=${t}" rel="noopener"><i class="fa-brands fa-x-twitter"></i> X</a>
   <a class="btn sm navy" href="https://www.linkedin.com/sharing/share-offsite/?url=${u}" rel="noopener"><i class="fa-brands fa-linkedin-in"></i> LinkedIn</a>
   <a class="btn sm green" id="sh-wa" href="https://wa.me/?text=${t}" rel="noopener"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
   <button type="button" class="btn sm sec" id="sh-copy"><i class="fa-regular fa-copy"></i> Copy text for Instagram and YouTube</button>
  </div>
  <p class="small muted">Each button opens that network with the post ready; you confirm it there. For Instagram and YouTube, copy the text and add the listing photos or video in their app.</p>
  <div class="panel" style="margin-top:12px"><h3 style="font-size:18px"><i class="fa-solid fa-layer-group"></i> Post automatically with Buffer</h3><div id="sh-buf"><p class="small muted">Checking your Buffer channels…</p></div></div>
  <button class="btn sec" data-close style="margin-top:6px">Close</button>`);
 const ta = $('#sh-t', d);
 ta.addEventListener('input', () => { const t2 = encodeURIComponent(ta.value); $('#sh-x',d).href = 'https://twitter.com/intent/tweet?text=' + t2; $('#sh-wa',d).href = 'https://wa.me/?text=' + t2; });
 $('#sh-copy', d).addEventListener('click', () => navigator.clipboard.writeText(ta.value).then(()=>toast('Post text copied'),()=>{ ta.select(); toast('Select all and copy'); }));
 const box = $('#sh-buf', d);
 const showResult = r => { box.innerHTML = bufReport(r) + `<button type="button" class="btn sm navy" id="sh-again" style="margin-top:8px">Post again with this text</button>`; $('#sh-again', d).addEventListener('click', go); };
 const go = async () => { box.innerHTML = '<p class="small muted">Posting through Buffer…</p>'; showResult(await postToBuffer(l, ta.value)); };
 if (bufResult) { showResult(bufResult); return; }
 bufChannels().then(ch => {
  if (ch.error) { box.innerHTML = `<p class="small">${h(ch.error)}</p>`; return; }
  if (!ch.list.length) { box.innerHTML = '<p class="small">Buffer is connected, but no social accounts are linked to it yet. Link Facebook, Instagram, X, LinkedIn or YouTube at <a href="https://publish.buffer.com/channels/connect" rel="noopener">publish.buffer.com</a>, then come back.</p>'; return; }
  box.innerHTML = `<p class="small">Sends this post to: ${ch.list.map(c=>`<b>${h(c.displayName||c.name)}</b> (${h(SVC[c.service]||c.service)})`).join(', ')}.</p><button type="button" class="btn sm navy" id="sh-buf-go"><i class="fa-solid fa-paper-plane"></i> Post now with Buffer</button>`;
  $('#sh-buf-go', d).addEventListener('click', go);
 });
}

/* ---- Buffer (automatic social posting through the viewer's Buffer connector) ---- */
const SVC = {facebook:'Facebook', instagram:'Instagram', twitter:'X', linkedin:'LinkedIn', youtube:'YouTube', tiktok:'TikTok', threads:'Threads', bluesky:'Bluesky', mastodon:'Mastodon', pinterest:'Pinterest', googlebusiness:'Google Business', startPage:'Start Page', substack:'Substack'};
const NEEDS_MEDIA = ['instagram','youtube','tiktok','pinterest'];
let bufOrg = null;
function bufErr(e){
 const c = e?.code;
 if (c === 'server_not_connected' || c === 'not_in_manifest') return 'Buffer isn\'t connected for you. Add it in claude.ai Settings → Connectors, then try again.';
 if (c === 'needs_reauth') return 'Your Buffer connection has expired. Reconnect Buffer in claude.ai Settings → Connectors.';
 if (c === 'approval_required') return 'Posting needs your approval. Click the button again and allow Buffer when claude.ai asks.';
 if (c === 'blocked_by_policy') return 'Buffer posting is unavailable for your account.';
 if (c === 'tool_error') return 'Buffer refused the post: ' + String(e.message||'').slice(0,200);
 return 'Buffer could not be reached (' + (c||'error') + '). The post may not have gone out; check Buffer before trying again.';
}
async function bufChannels(){
 if (!S.mcp) return {error:'Automatic posting works in the staff portal on claude.ai, with Buffer connected.'};
 try {
  if (!bufOrg){ const a = (await S.mcp.callTool('Buffer','get_account',{})).payload; bufOrg = a?.organizations?.[0]?.organizationId; }
  if (!bufOrg) return {error:'No Buffer organization found.'};
  const p = (await S.mcp.callTool('Buffer','list_channels',{organizationId:bufOrg})).payload;
  const list = (Array.isArray(p) ? p : (p?.channels||[])).filter(c => !c.isDisconnected && c.isLocked !== true);
  return {list};
 } catch(e){ return {error:bufErr(e)}; }
}
function shortText(l, url){
 const s = `${l.mode==='rent'?'For rent':'For sale'}: ${l.title}, ${l.sector}, ${l.district}. ${money(l.price,l.mode)}. ${l.badge}-verified.`;
 const tail = ` ${url} #Kigali #RealEstate`;
 return (s.length + tail.length > 275 ? s.slice(0, 272 - tail.length) + '…' : s) + tail;
}
async function postToBuffer(l, text){
 const ch = await bufChannels(); if (ch.error) return {error:ch.error};
 if (!ch.list.length) return {error:'No social accounts are linked to Buffer yet. Link them at publish.buffer.com, then use Share → Post now with Buffer.'};
 const c = caption(l), body = text || c.text, url = c.url, out = [];
 const mode = S.settings.bufferMode === 'queue' ? 'addToQueue' : 'shareNow';
 const media = [];
 for (const chn of ch.list){
  const svc = chn.service, name = (chn.displayName||chn.name||'') + ' (' + (SVC[svc]||svc) + ')';
  try {
   if (NEEDS_MEDIA.includes(svc)){
    await S.mcp.callTool('Buffer','create_idea',{organizationId:bufOrg, content:{title:l.title, text:body, services:[svc]}});
    media.push(svc); out.push({name, ok:true, note:'saved as an idea in Buffer: add the photos or video there, then publish'});
    continue;
   }
   const input = {channelId:chn.id, schedulingType:'automatic', mode, text: ['twitter','threads','bluesky','mastodon'].includes(svc) ? shortText(l, url) : body};
   if (svc === 'facebook') input.metadata = {facebook:{type:'post', linkAttachment:{url, title:l.title}}};
   if (svc === 'linkedin') input.metadata = {linkedin:{linkAttachment:{url, title:l.title}}};
   if (svc === 'googlebusiness') input.metadata = {google:{type:'whats_new', detailsWhatsNew:{button:'learn_more', link:url}}};
   await S.mcp.callTool('Buffer','create_post', input);
   out.push({name, ok:true, note: mode==='shareNow' ? 'posted' : 'added to the Buffer queue'});
  } catch(e){ out.push({name, ok:false, note:bufErr(e)}); }
 }
 try { await S.db.doc('listings/'+l.id).update({social:{at:Date.now(), by:S.me?.id||'admin', results:out}}); } catch(e){}
 return {results:out};
}
function bufReport(r){
 if (r.error) return `<p class="small">${h(r.error)}</p>`;
 return `<ul class="small" style="padding-left:18px;margin:0">${r.results.map(x=>`<li>${x.ok?'<i class="fa-solid fa-check" style="color:var(--green)"></i>':'<i class="fa-solid fa-xmark" style="color:var(--terra)"></i>'} <b>${h(x.name)}</b>: ${h(x.note)}</li>`).join('')}</ul>`;
}

/* ---- partners ---- */
function pPartners(){
 const P = S.partners.slice().sort((a,b)=>(a.order??0)-(b.order??0)||(a.createdAt||0)-(b.createdAt||0));
 return `<p class="muted">Partner logos show on the home page under "Our partners", in this order. Changes go live at once.</p>
 <form id="pform" class="panel" style="max-width:620px"><h3>Add a new partner</h3>
  <label for="pf-n">Partner name</label><input id="pf-n" name="name" required maxlength="80" placeholder="e.g. Bank of Kigali">
  <label for="pf-l">Logo (PNG, JPG, SVG or WebP; a transparent PNG looks best)</label><input id="pf-l" type="file" accept="image/png,image/jpeg,image/svg+xml,image/webp" required>
  <div id="pf-prev" style="margin-top:8px"></div>
  <button class="btn" style="margin-top:12px"><i class="fa-solid fa-plus"></i> Add partner</button><div class="fmsg"></div></form>
 <div class="scroll" style="margin-top:16px"><table class="stack"><thead><tr><th>Logo</th><th>Name</th><th>Order</th><th></th></tr></thead><tbody>
 ${P.map((p,i)=>`<tr data-pid="${h(p.id)}"><td>${p.logo?`<img src="${h(safeUrl(p.logo))}" alt="" style="height:48px;max-width:140px;object-fit:contain">`:'<span class="muted small">No logo</span>'}</td><td><input data-pn value="${h(p.name)}" aria-label="Partner name"></td><td style="white-space:nowrap"><button class="btn sm sec" data-up ${i?'':'disabled'} aria-label="Move up">↑</button> <button class="btn sm sec" data-down ${i<P.length-1?'':'disabled'} aria-label="Move down">↓</button></td><td style="white-space:nowrap"><label class="btn sm sec" style="cursor:pointer">Change logo<input type="file" data-pl accept="image/png,image/jpeg,image/svg+xml,image/webp" hidden></label> <button class="btn sm sec" data-prm>Remove</button></td></tr>`).join('') || '<tr><td colspan="4">No partners yet.</td></tr>'}
 </tbody></table></div>`;
}
function bPartners(){
 const f = $('#pform'); let file = null;
 $('#pf-l').addEventListener('change', e => { file = e.target.files[0] || null; $('#pf-prev').innerHTML = ''; if (file){ const im = document.createElement('img'); im.src = URL.createObjectURL(file); im.style.cssText='height:60px;max-width:200px;object-fit:contain'; $('#pf-prev').appendChild(im); } });
 const up = async fl => { if (!S.assets) throw new Error('Only editors can upload logos.'); if (fl.size > 2*1024*1024 && fl.type==='image/svg+xml') throw new Error('SVG logos must be under 2 MB.'); if (fl.size > 8*1024*1024) throw new Error('Logo is too large; keep it under 8 MB.'); const a = await S.assets.upload(fl); return a.url || '/_blob/'+a.id; };
 f.addEventListener('submit', async e => {
  e.preventDefault(); const msg = $('.fmsg', f); const name = f.name.value.trim(); if (!name || !file) return;
  msg.textContent = 'Uploading logo…';
  try { const logo = await up(file); const id = slugify(name) + '-' + Date.now().toString(36).slice(-4); const order = S.partners.reduce((m,p)=>Math.max(m,p.order??0),0) + 1;
   await S.db.doc('partners/'+id).set({name, logo, order, createdAt:Date.now(), createdBy:S.me?.id||'admin'}); toast('Partner added to the home page'); }
  catch(err){ msg.textContent = 'Not saved: ' + (err.message||err.code||'error'); }
 });
 const sorted = () => S.partners.slice().sort((a,b)=>(a.order??0)-(b.order??0)||(a.createdAt||0)-(b.createdAt||0));
 $$('tr[data-pid]').forEach(tr => { const id = tr.dataset.pid;
  $('[data-pn]',tr).addEventListener('change', e => { const v = e.target.value.trim(); if (v) S.db.doc('partners/'+id).update({name:v}).then(()=>toast('Saved'),()=>toast('Not saved')); });
  $('[data-pl]',tr).addEventListener('change', async e => { const fl = e.target.files[0]; if (!fl) return; try { const logo = await up(fl); await S.db.doc('partners/'+id).update({logo}); toast('Logo changed'); } catch(err){ toast('Not saved: ' + (err.message||err.code)); } });
  const move = async d => { const L = sorted(); const i = L.findIndex(p=>p.id===id), j = i + d; if (j<0||j>=L.length) return; try { await S.db.doc('partners/'+L[i].id).update({order:j}); await S.db.doc('partners/'+L[j].id).update({order:i}); for (const [k,p] of L.entries()) if (k!==i && k!==j && (p.order??-1)!==k) await S.db.doc('partners/'+p.id).update({order:k}); } catch(err){ toast('Not saved'); } };
  $('[data-up]',tr).addEventListener('click', () => move(-1)); $('[data-down]',tr).addEventListener('click', () => move(1));
  const rm = $('[data-prm]',tr); rm.addEventListener('click', async () => { if (!rm.dataset.sure){ rm.dataset.sure=1; rm.textContent='Click again to remove'; return; } try { await S.db.doc('partners/'+id).delete(); toast('Partner removed'); } catch(err){ toast('Not removed'); } });
 });
}

/* ---- email outbox ---- */
const outbox = () => S.requests.filter(r => r.notified === false && (isMgr() || r.assignee === S.me?.id)).map(composeEmail).sort((a,b)=>b.at-a.at);
function pMail(){
 return `<div class="note">Every new request creates an email to ${h(S.settings.notifyEmail||NOTIFY_EMAIL)} and to the person in charge. Open each one in your email app to send it, then mark it sent. Fully automatic sending will start once an email service (for example a Gmail connection) is linked to the site.</div>
 <div style="display:grid;gap:12px;margin-top:14px">${outbox().map(m=>`<div class="panel" data-m="${h(m.id)}"><b>${h(m.subject)}</b><div class="small muted">To: ${h((m.to||[]).join(', '))} · ${h(fmtDate(m.at))}</div><pre style="white-space:pre-wrap;font-family:inherit;margin:8px 0">${h(m.body)}</pre>
 <div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn sm navy" href="mailto:${encodeURIComponent((m.to||[]).join(','))}?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(m.body)}">Open in email app</a><button class="btn sm sec" data-copy>Copy text</button><button class="btn sm green" data-sent>Mark sent</button></div></div>`).join('') || '<p class="muted">No emails waiting.</p>'}</div>`;
}
function bMail(){
 $$('[data-m]').forEach(p => { const m = outbox().find(x=>x.id===p.dataset.m);
  $('[data-copy]',p).addEventListener('click', () => navigator.clipboard.writeText(`To: ${(m.to||[]).join(', ')}\nSubject: ${m.subject}\n\n${m.body}`).then(()=>toast('Copied'),()=>toast('Copy failed')));
  $('[data-sent]',p).addEventListener('click', () => S.db.doc('requests/'+m.id).update({notified:true, notifiedAt:Date.now()}).catch(()=>toast('Not saved')));
 });
}

/* ---- team ---- */
function pTeam(){
 return `<p class="muted">Requests go only to active members with “takes requests” on. Link each person to their account so they can sign in to the portal: they open the Staff portal and send you their access ID.</p>
 <div class="scroll"><table class="stack"><thead><tr><th>Position</th><th>Name</th><th>Role</th><th>Email</th><th>Takes requests</th><th>Account ID</th><th>Open</th><th></th></tr></thead><tbody>
 ${S.staff.map(s=>`<tr data-s="${h(s.id)}"><td><input data-f="title" value="${h(s.title)}"></td><td><input data-f="name" value="${h(s.name||'')}" placeholder="Name"></td><td><select data-f="role">${['agent','manager','admin'].map(r=>`<option ${r===s.role?'selected':''}>${r}</option>`).join('')}</select></td><td><input data-f="email" type="email" value="${h(s.email||'')}"></td><td><input data-f="takesRequests" type="checkbox" ${s.takesRequests?'checked':''} style="width:22px;min-height:22px"></td><td><input data-f="uid" value="${h(s.uid||'')}" placeholder="Paste access ID"></td><td>${h(s.open||0)}</td><td><button class="btn sm sec" data-act>${s.active===false?'Reactivate':'Deactivate'}</button></td></tr>`).join('')}
 </tbody></table></div>
 <form id="addstaff" class="panel" style="margin-top:16px"><h3>Add a team member</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:0 12px"><div><label>Position<input name="title" required placeholder="Sales Agent 2"></label></div><div><label>Name<input name="name"></label></div><div><label>Email<input name="email" type="email"></label></div><div><label>Role<select name="role"><option>agent</option><option>manager</option><option>admin</option></select></label></div></div><button class="btn" style="margin-top:12px">Add</button></form>
 <p class="small muted">Your own access ID: <code>${h(S.uid||'')}</code></p>`;
}
function bTeam(){
 $$('tr[data-s]').forEach(tr => { const id = tr.dataset.s;
  $$('[data-f]',tr).forEach(i => i.addEventListener('change', () => { const v = i.type==='checkbox' ? i.checked : i.value.trim(); S.db.doc('staff/'+id).update({[i.dataset.f]: v}).then(()=>toast('Saved'),()=>toast('Not saved')); }));
  $('[data-act]',tr).addEventListener('click', () => { const s = staffById(id); S.db.doc('staff/'+id).update({active: s.active===false}).catch(()=>toast('Not saved')); });
 });
 $('#addstaff').addEventListener('submit', async e => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.target)); const id = slugify(d.title) + '-' + Date.now().toString(36).slice(-4); try { await S.db.doc('staff/'+id).set({...d, takesRequests: d.role==='agent', active:true, open:0, lastAssigned:0, uid:''}); toast('Added'); } catch(err){ toast('Not saved'); } });
}

/* ---- settings ---- */
function pSettings(){
 const r = S.settings.rates;
 return `<form id="setf" class="panel" style="max-width:640px"><h3>Reference exchange rates (RWF per unit)</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:0 12px">${['USD','EUR','GBP','CAD'].map(c=>`<div><label>${c}<input name="${c}" type="number" step="0.01" value="${h(r[c])}"></label></div>`).join('')}</div>
 <label>Rates dated<input name="ratesDate" type="date" value="${h(S.settings.ratesDate||today())}"></label>
 <label>Notification email<input name="notifyEmail" type="email" value="${h(S.settings.notifyEmail||NOTIFY_EMAIL)}"></label>
 <label>Website address used in social posts<input name="siteUrl" type="url" value="${h(S.settings.siteUrl||SITE_URL)}"></label>
 <label>When Buffer posts a new apartment<select name="bufferMode"><option value="now" ${S.settings.bufferMode!=='queue'?'selected':''}>Right away</option><option value="queue" ${S.settings.bufferMode==='queue'?'selected':''}>At the next free time in the Buffer queue</option></select></label>
 <label>Most open requests per person<input name="maxOpen" type="number" min="1" max="50" value="${h(S.settings.maxOpen||MAX_OPEN)}"></label>
 <button class="btn" style="margin-top:12px">Save settings</button></form>`;
}
function bSettings(){
 $('#setf').addEventListener('submit', async e => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.target));
  try { await S.db.doc('settings/main').set({rates:{USD:+d.USD,EUR:+d.EUR,GBP:+d.GBP,CAD:+d.CAD}, ratesDate:d.ratesDate, notifyEmail:d.notifyEmail, siteUrl:d.siteUrl, bufferMode:d.bufferMode, maxOpen:+d.maxOpen}); toast('Settings saved'); } catch(err){ toast('Not saved: only editors can change settings'); } });
}

/* ===================== routing & analytics ===================== */
let visitDoc = null, visitT = null;
function logPage(page){
 if (!visitDoc) return; visitDoc.pages[page] = (visitDoc.pages[page]||0)+1; visitDoc.last = Date.now(); saveVisit();
}
function logListing(id){ if (!visitDoc) return; visitDoc.listings[id] = (visitDoc.listings[id]||0)+1; saveVisit(); }
function logEvent(k){ if (!visitDoc) return; visitDoc.events[k] = (visitDoc.events[k]||0)+1; saveVisit(); }
function saveVisit(){ clearTimeout(visitT); visitT = setTimeout(() => {
  const cut = dayOf(Date.now()-60*864e5); const days = {...visitAll.days}; Object.keys(days).forEach(k => { if (k < cut) delete days[k]; });
  days[visitDoc.day] = {pages:visitDoc.pages, listings:visitDoc.listings, events:visitDoc.events, first:visitDoc.first, last:visitDoc.last};
  visitAll.days = days; S.db.doc('visits/' + S.uid).set({uid:S.uid, ref:visitAll.ref||'', updatedAt:Date.now(), days}).catch(()=>{});
 }, 2500); }
let visitAll = {days:{}};

function render(){
 const raw = (location.hash || '#home').slice(1);
 const page = raw.startsWith('listing-') ? 'listing' : (V[raw] ? raw : 'home');
 $$('#links a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + raw));
 $('#links').classList.remove('open');
 const app = $('#app'); LM.map = null;
 app.innerHTML = page === 'listing' ? listingPage(raw.slice(8)) : V[page]();
 ({home:afterHome, 'for-sale':()=>afterBrowse('sale'), 'for-rent':()=>afterBrowse('rent'), services:afterServices, contact:afterContact, book:()=>afterBooking(null), ai:()=>bindAI(null), chat:afterChat, map:afterMap, portal:afterPortal, listing:()=>afterListing(raw.slice(8))}[page] || (()=>{}))();
 return page;
}
let lastRoute = '';
function route(){
 const raw = (location.hash || '#home').slice(1);
 const page = render();
 if (raw !== lastRoute){ window.scrollTo(0,0); lastRoute = raw; if (page !== 'portal') logPage(page); }
}
window.addEventListener('hashchange', route);
document.addEventListener('click', e => { const a = e.target.closest('[data-shortlist]'); if (a){ e.preventDefault(); location.hash='for-rent'; setTimeout(()=>$('#shortlist')?.scrollIntoView({behavior:'smooth'}),60); } });
route();

/* ===================== capabilities ===================== */
(async () => {
 const use = n => window.claude?.use ? window.claude.use(n).catch(()=>null) : Promise.resolve(null);
 const [db, user, assets, sample, mcp] = await Promise.all([use('db'), use('user'), use('assets'), use('sample'), use('mcp')]);
 S.mcp = mcp; S.db = db; S.user = user; S.assets = assets; S.sample = sample;
 if (user){ try { S.uid = await user.id(); S.isOwner = !!(await user.isOwner()); S.canEdit = !!(await user.canEdit()); } catch(e){} }
 if (!db){
  S.static = true;
  try { const r = await fetch('listings.json', {cache:'no-cache'}); if (r.ok){ const L = await r.json(); if (Array.isArray(L) && L.length){ S.listings = L; S.listingsLive = true; } } } catch(e){}
  try { const r = await fetch('partners.json', {cache:'no-cache'}); if (r.ok){ const P = await r.json(); if (Array.isArray(P)) S.partners = P; } } catch(e){}
  softRender(); return;
 }
 const stamp = Date.now();
 db.collection('listings').onSnapshot(s => {
  if (s.empty && s.metadata.fromCache) return;
  const L = s.docs.map(d=>({id:d.id,...d.data()}));
  if (L.length){ S.listings = L.sort((a,b)=>(b.createdAt||0)-(a.createdAt||0)); S.listingsLive = true; } else { S.listings = SAMPLE.slice(); S.listingsLive = false; }
  softRender();
 }, () => {});
 db.collection('partners').onSnapshot(s => { S.partners = s.docs.map(d=>({id:d.id,...d.data()})); refreshPartners(); if (location.hash==='#portal' && S.portalTab==='partners') renderPortal(true); }, () => {});
 db.collection('staff').onSnapshot(s => { S.staff = s.docs.map(d=>({id:d.id,...d.data()})); if (location.hash==='#portal') { if ($('#ptabs')) renderPortal(true); else render(); } }, () => {});
 db.doc('settings/main').onSnapshot(s => { if (s.exists) { const d = s.data(); S.settings = {...S.settings, ...d, rates:{...S.settings.rates, ...(d.rates||{})}}; } }, () => {});
 // analytics: one document per visitor per day
 if (S.uid){
  try { const v = await db.doc('visits/'+S.uid).get(); visitAll = v.exists ? {...v.data(), days:{...(v.data().days||{})}} : {days:{}, ref:document.referrer||''}; const base = visitAll.days[today()] || {}; visitDoc = {day:today(), first:base.first||stamp, last:stamp, pages:{...(base.pages||{})}, listings:{...(base.listings||{})}, events:{...(base.events||{})}}; logPage(lastRoute.startsWith('listing-')?'listing':(lastRoute||'home')); } catch(e){}
 }
 if (location.hash === '#portal' || location.hash === '#chat') render();
})();
function softRender(){
 const raw = (location.hash||'#home').slice(1);
 // re-render public views when listings arrive, but never while someone is typing in a form
 if (document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
 if (raw === 'portal'){ if ($('#ptabs')) renderPortal(true); return; }
 if (['book','chat','contact','ai'].includes(raw)) return;
 const y = scrollY; render(); scrollTo(0,y);
}
}
