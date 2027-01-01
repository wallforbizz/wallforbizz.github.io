/* WallForBizz app: shared by every page. Each page sets <body data-page="...">. */
{
/* ---------- icons ---------- */
const IC={
wa:'<path d="M4 20l1.4-4A8 8 0 1 1 8.5 19z"/><path d="M9.2 9.3c.4 2 2.3 4 4.4 4.5l1.1-1.1 1.8.8"/>',
phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
pin:'<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
upi:'<rect x="2" y="6" width="20" height="13" rx="3"/><path d="M2 10h20M6 15h4"/>',
menu:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
grip:'<circle cx="9" cy="6" r="1.3"/><circle cx="15" cy="6" r="1.3"/><circle cx="9" cy="12" r="1.3"/><circle cx="15" cy="12" r="1.3"/><circle cx="9" cy="18" r="1.3"/><circle cx="15" cy="18" r="1.3"/>',rstar:'<path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',print:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',cake:'<path d="M4 21h16M5 21v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7"/><path d="M5 16c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0M12 12V8M12 5.5c-.8-.9-.8-1.8 0-2.5.8.7.8 1.6 0 2.5"/>',link:'<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
yt:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>',
star:'<path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.3L12 17.5l-5.6 2.9 1.1-6.3L3 9.7l6.2-.9z"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',
chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/>',
home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
spark:'<path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z"/><path d="M19 3v4M17 5h4"/>',
img:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5L5 20"/>',
x:'<path d="M6 6l12 12M18 6 6 18"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
crown:'<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',
gift:'<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M3 12h18M12 8v13M12 8S10 3 7.5 4.5 9 8 12 8zM12 8s2-5 4.5-3.5S15 8 12 8z"/>',
eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
cup:'<path d="M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>',
scis:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.1 8.1 20 20M8.1 15.9 20 4"/>',
bag:'<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
tool:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
laptop:'<rect x="4" y="5" width="16" height="11" rx="1"/><path d="M2 19h20"/>',
video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>',
bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
sliders:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
palette:'<path d="M12 3a9 9 0 0 0 0 18c1.4 0 2-1 2-2 0-1.5-1.5-1.8-1.5-3s1-2 2.5-2H18a3 3 0 0 0 3-3c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
type:'<path d="M4 7V5h16v2M9 19h6M12 5v14"/>',
map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
refresh:'<path d="M20 11a8 8 0 0 0-14.9-4M4 4v4h4M4 13a8 8 0 0 0 14.9 4M20 20v-4h-4"/>',
up:'<path d="m6 15 6-6 6 6"/>',
down:'<path d="m6 9 6 6 6-6"/>',
heart:'<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
nfc:'<path d="M8 8.5a5 5 0 0 1 0 7M11.5 6a9 9 0 0 1 0 12M15 4a13 13 0 0 1 0 16"/>',
camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
film:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18M17 3v18M3 8h4M3 16h4M17 8h4M17 16h4"/>'
};
const I=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;
const MARK='<svg viewBox="0 0 672 641" aria-hidden="true"><path fill="#FC5D5C" d="M0 0H524A148 148 0 0 1 672 148A126 126 0 0 1 546 274H0Z"/><path fill="#FDAC4D" d="M0 305H254A135 135 0 0 1 389 440V641H0Z"/><path fill="#FCEB9B" d="M414 641V433A128.5 135 0 0 1 671 433V641Z"/></svg>';
const G='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';

/* ---------- config ---------- */
const CATS=[
 {id:'cafe',n:'Restaurant or café',i:'cup',links:['whatsapp','phone','menu','instagram','upi','email','website','youtube'],menu:'Menu',wa:'WhatsApp',tag:'Filter coffee, dosas and evening snacks',tip:'WhatsApp gets the most taps for restaurants. Fill it first.',ai:['Filter coffee, crispy dosas and evening snacks','Fresh homestyle food, made with love every day','Your everyday café for coffee, bites and good company','Hot tiffin, strong coffee, happy mornings','Tasty food, fair prices, quick service']},
 {id:'bakery',n:'Bakery or sweets',i:'cake',links:['whatsapp','phone','menu','instagram','upi','email','website','youtube'],menu:'Price list',wa:'WhatsApp',tag:'Fresh cakes, puffs and sweets',tip:'Post your price list so customers can order cakes on WhatsApp.',ai:['Fresh cakes, puffs and sweets, baked every day','Custom birthday cakes, made to order','Your neighbourhood bakery since day one','Order cakes on WhatsApp, pick up fresh']},
 {id:'salon',n:'Salon or spa',i:'scis',links:['whatsapp','phone','menu','instagram','upi','email','website','youtube'],menu:'Price list',wa:'WhatsApp',tag:'Hair, skin and bridal makeovers',tip:'A price list cuts down on "how much?" messages.',ai:['Hair, skin and bridal makeovers','Look good, feel better. Walk-ins welcome','Expert stylists, honest prices, happy clients','Your glow-up starts here','Relax, refresh and leave looking your best']},
 {id:'shop',n:'Shop or store',i:'bag',links:['whatsapp','phone','menu','instagram','upi','email','website','youtube'],menu:'Catalogue',wa:'WhatsApp',tag:'Handpicked sarees and festive wear',tip:'Link your catalogue so customers can browse before they message.',ai:['Handpicked products at honest prices','Quality you can trust, delivered to your door','New arrivals every week','Shop the latest styles in one tap','Everything you need, all in one place']},
 {id:'service',n:'Service business',i:'tool',links:['whatsapp','phone','menu','email','website','instagram','upi','youtube'],menu:'Services',wa:'WhatsApp',tag:'AC service and repairs, same day',tip:'Customers want to call fast. Keep your number filled.',ai:['Fast, reliable service at your doorstep','Trusted experts, same-day visits','Quality work, fair prices, always on time','Call us once, we take care of the rest','Certified technicians you can rely on']},
 {id:'freelancer',n:'Freelancer',i:'laptop',links:['whatsapp','email','menu','website','instagram','upi','phone','youtube'],menu:'Portfolio',wa:'WhatsApp',tag:'Brand design for small businesses',tip:'Your portfolio link wins work. Rename it to what you do.',ai:['I help small businesses look great online','Design, content and results that grow your brand','Creative work, delivered on time','Turning ideas into brands people remember','Freelance work that feels like an in-house team']},
 {id:'other',n:'Something else',i:'spark',links:['whatsapp','phone','menu','instagram','email','website','upi','youtube'],menu:'More details',wa:'WhatsApp',tag:'',tip:'Tell people in one line what you do. Keep it simple.',ai:['Quality work, honest prices','Message us anytime. Happy to help','Trusted by customers across Tamil Nadu','Simple, reliable and always on time']},
 {id:'creator',n:'Creator',i:'video',links:['instagram','youtube','menu','whatsapp','email','website','upi','phone'],menu:'Latest video',wa:'WhatsApp',tag:'Food reels from every corner of Tamil Nadu',tip:'Point people to your latest video. Swap it anytime.',ai:['Stories, reels and real moments','Food, travel and everything in between','New videos every week. Join the journey','Honest reviews and everyday adventures','Making the internet a little more fun']}
];
const LINKS={
 whatsapp:{n:'WhatsApp',i:'wa',ph:'98765 43210',v:'mob'},
 phone:{n:'Call',i:'phone',ph:'98765 43210',v:'mob',b:'Call'},
 email:{n:'Email',i:'mail',ph:'you@gmail.com',v:'email',b:'Email'},
 instagram:{n:'Instagram',i:'ig',ph:'@yourhandle',v:'ig',b:'Instagram'},
 upi:{n:'UPI',i:'upi',ph:'yourname@okaxis',v:'upi',b:'Pay by UPI'},
 menu:{n:'',i:'menu',ph:'Link to your page or PDF',v:'url'},
 website:{n:'Website',i:'globe',ph:'yoursite.com',v:'url',b:'Website'},
 youtube:{n:'YouTube',i:'yt',ph:'youtube.com/@yourchannel',v:'url',b:'YouTube'},
 other:{n:'Other link',i:'link',ph:'yoursite.com/page',v:'url',b:'Open link'}
};
const LKEYS=Object.keys(LINKS);
const GOALS=[['orders','More WhatsApp orders and enquiries','Make it easy to message you'],['pro','Look professional online','A page that matches your brand'],['links','All my links in one place','One link for bio, cards and QR']];
const THEMES=[['night','Night'],['cream','Cream'],['bold','Bold'],['minimal','Clean']];
const FONTS=[['jakarta','Modern',"'Plus Jakarta Sans'"],['slab','Classic',"'Zilla Slab'"],['outfit','Friendly',"'Outfit'"]];
const SWATCH=['#e23d4b','#2563eb','#0ea5a4','#16a34a','#db2777','#7c3aed','#111118'];
const STEPS=['About','Logo','Links','Layout','Look','Publish'];
const TAKEN=['cafe','shop','salon','thecupid',...(window.WFB?WFB.reserved:[])];
const PRICE={INR:{s:'₹',basic:{m:99,y:999},premium:{m:199,y:1999}},USD:{s:'$',basic:{m:3,y:29},premium:{m:5,y:49}}};
const TIERF={basic:['Your page with all links','Visits and tap stats','QR code','No WallForBizz badge'],premium:['Everything in Basic','Customer reviews on your card','Photo or video page background','Cinematic full-screen intro','Offer banner','Shiny animated button','Priority WhatsApp support']};
const VIS=[0,14,22,18,31,36,27,42,39,48,51,44,57,61];
const SAMPLE={cat:'service',biz:{name:'WallForBizz',slug:'wallforbizz',tagline:'Digital House for Business'},loc:{mode:'type',address:'Coimbatore, Tamil Nadu',link:'',lat:null,lng:null},logo:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAYAAABS3GwHAAAGHklEQVR42u3dTWwUZRjA8ed5d0khBC1B1ODFRAmVJhw9glKIJgQOLZIG2iOFAz2pBxMTQyAxES+UhCzbeLEtIbR4MDEaEGw5Eb1BiJ89ocZ2UyFBQmVn5vEgsUWg9GN35t15/78b9LDd6fuf952PnRUBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkAVN40Wq3V0dTmQNm7uxJCJTM/+yG8XYxvX06SkCWKCou+u8iGxjSOWDmV0V1TERuVyMk9FGjoIAUJMgnOpJFyfnGi0Gx58PS96Lqm4ykVJccJVqd9dx279/JQEg1IPK3nj67u1qd9dx27t3DQEg3BD+nRE6CAAhhzAcdXed93U2IACkYVvk9GK1e9+rBIBgD5RV9IpvSyICQOpLIp8iIAAEHQEBIMMIsj8mIABkGIFeyfrsEAEgU5HTi1lGQADI/OxQUnAdBIBgmUgpq+MBAoAvxwNHCQAh25bFLEAACHoWIAAEPQsQAHybB/YRAIL+HEGanygjAHgnmr77JgEgZJsJABLwYya2EADCfspESvcHEQD8PA4ouNcIAMFK61GaBADx9LmkrQQAEAACvSD2CgEABAAQAEAAkJA+Jvk9ASDkPfN1AoDw/WQEgAAV42SUABDsd46l9V1jBADx8HbQMc4CIeQ5YCi1pRYbG74tf4qDQ98xAyBITvWkihgBIMwAlq8Y4kowQr0D9KD2998hAAS59k97708A8OnU55G09/4EAF9ufDuxbGDwXBavzWlQZH/a89ff3uZ2aIQ5+JvubdXR0YgAEN7gT6xNPxn+U/hADIIc/Cnd8EYA8MnXvgx+DoIhaV/ocgOD/Wne6sAMAC/2+oVCvLEwMFj2afAzA6Dua31RPZLVOX4CQGYXtkRsaNng0Le+/64EgFrt6cdE5HJx+YqvsrilwesATOx9ET3FUMnVsL9RjG3cl7M5AAAAACDzuzgHPHRWR+NK/0ZT2aCi68xs/SO+yfFnE/tdTX4sPttznQDm2qBnd60WF6/J5WhJClNy8/m/9EC52tCDfqLUHDm3VU07RWX3Ik71jZjamWKSXNLnDt4igFni4Z0XRKQtgJ3nRVEZN5FLhUQv6J7Pb/r+C0eT5VYT6VHV3hrOICdUpNwIMwMB1HOvqnJVRE4VEj3jWwzRZLlVRD9Y1N5+AbOCiB32OQQCSG9Ll50kH+vuL37JNMrxUlO0yn1Uyz3+fGaE4trmd1X33CMATjuUXaLvZTEjRJPlVlMdVpGWDO4P+kHN3vJtNuB26PRHQk+iNhWN7NyT5stWK+V2Ub2WxeC/v6dtEdVr1Uq5nQAganImHt55wc7uWl33PX+l/5CKjvgxAepIVOk/RAAQEWmLnX1jIzterufgF5E+z953ny8REED2M8GmxNxP9Yjg/nKjz9O33ufDcogAPFHrCKqVcrsvy545l0OT5VYCQE0jsOqxJt8H/8y1Eh22iVIzAUBERGJxI0s9MI5vNg800K0ILZG6wwSAmWMCtbNLO91Zx6u7dXkwtPZmdTxAAH5qW8x1AhsvNYno0QZN/6hVjzURAP67TrDQpVD8VGF/Vhe6arIUuvX0DgLAzEGxsw8XcuAr/p7y9HYWIADx+7aJ+Z4VymLvmYdZgAB8nwXEvTO/JZN25mPpl+77IIBGmAWecCxgE6XmRjvzM8c0sDvN6wIE0ABiZ51z/7zQlaf3Gzm3lQAw24EnzBKbczbrbSEAPHBxbM5lUF6WPzNXxrYTAP6/DNr+2PV//p7V02J/fLqSADB7UDxyXRyreyGfwU+/SACYvS5+6THLhddz+kSNDQSA2QNibVgznq4jADx4IPzlG82PeOTIerYOAYThdpMG9HzS9QSAB63629gIBBCuO8Vn2AgEABAAQAAAAQAEABAAQAAAAQAEABAAQAAAAQAEABAAQAAAAYAAAAIACAAgAIAAAAIACAAgAIAAAAIACAAgAIAAAAIACAAgAIAAAAIACAAgAIAAAAIACAAgAIAAAA8U03gRU/lMRcbZ3EuUFKYe+j+VMTPL33tVGeMPDgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOTXPzYzB5rJAi23AAAAAElFTkSuQmCC',colors:{accent:'#e23d4b'},links:{whatsapp:'63692 52024',phone:'63692 52024',email:'wallforbizz@gmail.com',instagram:'@wallforbizz',upi:'',menu:'wallforbizz.github.io/pricing',website:'wallforbizz.github.io',youtube:''},labels:{whatsapp:'Chat on WhatsApp',menu:'See plans and demo',website:'Website'},hours:{on:false,open:'10:00',close:'19:00'},look:{theme:'night',bg:'',pat:0,font:'jakarta'},order:['whatsapp','menu','phone','instagram','email','website','maps'],size:{whatsapp:'big',menu:'big',phone:'icon',instagram:'icon',email:'icon',website:'icon',maps:'icon'},sizedOnce:true,prem:{bg:'none',photo:'',video:'',intro:true,trans:'fade',scene:'',domain:'wallforbizz.com',offer:'7 days free · no card needed',shine:true},reviews:[],plan:'yearly',tier:'premium'};

const sysUI=()=>{const t=document.documentElement.dataset.theme;if(t==='light'||t==='dark')return t;return 'light'};
const def=()=>({screen:'landing',ui:sysUI(),step:0,maxStep:0,editing:false,user:{name:'',email:''},otp:false,askName:false,cat:'',goal:'',biz:{name:'',slug:'',tagline:''},slugTouched:false,loc:{mode:'type',address:'',link:'',lat:null,lng:null},logo:'',palette:[],colors:{accent:'#e23d4b'},links:{whatsapp:'',phone:'',email:'',instagram:'',upi:'',menu:'',website:'',youtube:''},labels:{},hours:{on:false,open:'10:00',close:'22:00'},look:{theme:'night',bg:'',pat:0,font:'jakarta'},order:[],size:{},sizedOnce:false,prem:{bg:'none',photo:'',video:'',intro:true,trans:'fade',scene:'',domain:'',offer:'',shine:true},published:false,day:0,bonus:false,plan:'',tier:'',pickTier:'premium',billing:'yearly',cur:'INR',tourDone:false,check:{insta:false,stats:false},reviews:[],tab:'home',touched:{},addons:[]});
let S=def();

/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
CATS.push(CATS.splice(CATS.findIndex(c=>c.id==='other'),1)[0]);
const catOf=st=>CATS.find(c=>c.id===st.cat)||CATS[0];
const catName=st=>st.cat==='other'&&has(st.catOther)?st.catOther:catOf(st).n;
const cat=()=>catOf(S);
const slugify=s=>s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g,'').slice(0,30);
const hex2=h=>{h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
const toHex=a=>'#'+a.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const x=hex2(a),y=hex2(b);return toHex(x.map((v,i)=>v*t+y[i]*(1-t)))};
const lum=h=>{const [r,g,b]=hex2(h).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
const onC=h=>lum(h)>.42?'#1d0f17':'#ffffff';
const initials=n=>(n||'Your page').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const url=st=>WFB.prettyURL((st||S).biz.slug||'yourname');
const has=v=>String(v??'').trim()!=='';
const filled=st=>LKEYS.filter(k=>has((st||S).links[k])).length;
const hasLoc=st=>has(st.loc.address)||st.loc.lat!=null||has(st.loc.link);
const fmtT=t=>{let [h,m]=t.split(':').map(Number);const ap=h>=12?'pm':'am';h=h%12||12;return m?`${h}:${String(m).padStart(2,'0')} ${ap}`:`${h} ${ap}`};
const money=(n,cur)=>PRICE[cur].s+n.toLocaleString(cur==='INR'?'en-IN':'en-US');
const left=()=>7+(S.bonus?3:0)-S.day;
const status=()=>S.plan?'pro':left()>0?'trial':left()>-3?'grace':'paused';
const premOn=st=>st.tier==='premium'||!st.plan;
const defLabel=(st,k)=>{const c=catOf(st);return k==='whatsapp'?c.wa:k==='menu'?c.menu:k==='maps'?'Directions':LINKS[k].b};
const label=(st,k)=>has(st.labels&&st.labels[k])?st.labels[k].trim():defLabel(st,k);
const shortAddr=a=>String(a||'').split(',').map(s=>s.trim()).filter(Boolean).slice(-2).join(', ');
const save=()=>{try{const c=JSON.parse(JSON.stringify(S));if(c.prem.video&&c.prem.video.startsWith('blob:'))c.prem.video='';localStorage.setItem('wfb-v4',JSON.stringify(c))}catch(e){}};
function setPath(o,p,v){const k=p.split('.');let t=o;for(let i=0;i<k.length-1;i++)t=t[k[i]];t[k[k.length-1]]=v}

/* ---------- validation ---------- */
/* Phone numbers work worldwide: a number is stored as national digits for India (+91, the original format)
   or as "+<country code> <number>" for any other country. */
const CC=[['91','🇮🇳','India'],['1','🇺🇸','USA / Canada'],['44','🇬🇧','United Kingdom'],['971','🇦🇪','UAE'],['966','🇸🇦','Saudi Arabia'],['974','🇶🇦','Qatar'],['965','🇰🇼','Kuwait'],['968','🇴🇲','Oman'],['973','🇧🇭','Bahrain'],['65','🇸🇬','Singapore'],['60','🇲🇾','Malaysia'],['94','🇱🇰','Sri Lanka'],['977','🇳🇵','Nepal'],['880','🇧🇩','Bangladesh'],['92','🇵🇰','Pakistan'],['960','🇲🇻','Maldives'],['230','🇲🇺','Mauritius'],['61','🇦🇺','Australia'],['64','🇳🇿','New Zealand'],['49','🇩🇪','Germany'],['33','🇫🇷','France'],['39','🇮🇹','Italy'],['34','🇪🇸','Spain'],['31','🇳🇱','Netherlands'],['32','🇧🇪','Belgium'],['353','🇮🇪','Ireland'],['41','🇨🇭','Switzerland'],['46','🇸🇪','Sweden'],['47','🇳🇴','Norway'],['45','🇩🇰','Denmark'],['48','🇵🇱','Poland'],['351','🇵🇹','Portugal'],['7','🇷🇺','Russia'],['90','🇹🇷','Turkey'],['27','🇿🇦','South Africa'],['234','🇳🇬','Nigeria'],['254','🇰🇪','Kenya'],['20','🇪🇬','Egypt'],['86','🇨🇳','China'],['852','🇭🇰','Hong Kong'],['81','🇯🇵','Japan'],['82','🇰🇷','South Korea'],['62','🇮🇩','Indonesia'],['63','🇵🇭','Philippines'],['66','🇹🇭','Thailand'],['84','🇻🇳','Vietnam'],['55','🇧🇷','Brazil'],['52','🇲🇽','Mexico'],['54','🇦🇷','Argentina'],['57','🇨🇴','Colombia']];
const ccGuess=()=>{try{const z=Intl.DateTimeFormat().resolvedOptions().timeZone||'',m={'Asia/Kolkata':'91','Asia/Calcutta':'91','Asia/Dubai':'971','Asia/Riyadh':'966','Asia/Qatar':'974','Asia/Kuwait':'965','Asia/Muscat':'968','Asia/Bahrain':'973','Asia/Singapore':'65','Asia/Kuala_Lumpur':'60','Asia/Colombo':'94','Asia/Kathmandu':'977','Asia/Dhaka':'880','Asia/Karachi':'92','Europe/London':'44','Europe/Dublin':'353','Europe/Berlin':'49','Europe/Paris':'33','Africa/Johannesburg':'27','Asia/Tokyo':'81','Asia/Shanghai':'86'};if(m[z])return m[z];if(z.startsWith('America/'))return '1';if(z.startsWith('Australia/'))return '61';}catch(e){}return '91'};
const splitPhone=v=>{v=String(v||'').trim();if(v.startsWith('+')){const d=v.replace(/\D/g,'');const c=CC.map(x=>x[0]).sort((a,b)=>b.length-a.length).find(c=>d.startsWith(c))||d.slice(0,Math.min(3,d.length));return [c,d.slice(c.length)]}return ['91',String(v).replace(/\D/g,'')]};
const joinPhone=(cc,nat)=>{const d=String(nat||'').replace(/\D/g,'');if(!d)return '';return cc==='91'?nat:'+'+cc+' '+d};
const intlDigits=v=>{const [c,n]=splitPhone(v);return c==='91'?'91'+mobDigits(n):c+n};
function ccSelect(k,cc){return `<select class="cc" data-cc="${k}" aria-label="Country code">${CC.map(([c,f,n])=>`<option value="${c}"${c===cc?' selected':''}>${f} +${c} · ${n}</option>`).join('')}</select>`}
function phoneField(id,k,val,ph,extra=''){const [c0,n]=String(val||'').trim()?splitPhone(val):[S.ccDef||ccGuess(),''];const cc=c0||'91';const nat=cc==='91'?(()=>{const d=mobDigits(n).slice(0,10);return d.length>5?d.slice(0,5)+' '+d.slice(5):d})():n;
  const fl=(CC.find(x=>x[0]===cc)||['','🌐'])[1];
  return `<div class="phf"><span class="ccw"><span class="ccv" aria-hidden="true">${fl} +${cc}</span>${I('down')}${ccSelect(k,cc)}</span><input id="${id}" data-k="links.${k}" type="tel" inputmode="numeric" maxlength="${cc==='91'?11:15}" value="${esc(nat)}" placeholder="${cc==='91'?esc(ph):'Phone number'}" autocomplete="tel-national" ${extra}></div>`}
const mobDigits=v=>{let d=String(v).replace(/\D/g,'');if(d.length===12&&d.startsWith('91'))d=d.slice(2);if(d.length===11&&d.startsWith('0'))d=d.slice(1);return d};
const VAL={
 mob:v=>{const s=String(v||'').trim();if(s.startsWith('+')){const [c,n]=splitPhone(s);return c==='91'?(/^[6-9]\d{9}$/.test(n)?'':'Enter a valid 10-digit mobile number'):(n.length>=6&&n.length<=14?'':'Enter a valid phone number')}return /^[6-9]\d{9}$/.test(mobDigits(s))?'':'Enter a valid 10-digit mobile number'},
 email:v=>/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim())?'':'Enter a valid email, like name@gmail.com',
 ig:v=>/^@?[A-Za-z0-9._]{1,30}$/.test(v.trim())||/instagram\.com\/[A-Za-z0-9._]+/i.test(v)?'':'Enter your Instagram handle, like @yourshop',
 upi:v=>/^[\w.\-]{2,256}@[A-Za-z]{2,64}$/.test(v.trim())?'':'Enter a valid UPI ID, like name@okaxis',
 url:v=>/^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(v.trim())?'':'Enter a valid link, like yoursite.com',
 dom:v=>/^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}\/?$/i.test(v.trim())?'':'Enter a domain like yourshop.com',
 maps:v=>/(google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps|maps\.google\.)/i.test(v)?'':'Paste a Google Maps link, like maps.app.goo.gl/…'
};
function errFor(id){
  const el=document.getElementById(id);if(!el)return '';const v=el.value;
  if(id==='su-name'||id==='wel-name')return v.trim().length>=2?'':'Enter your name (at least 2 letters)';
  if(id==='su-email')return VAL.email(v);
  if(id==='f-name')return v.trim().length>=2?'':'Enter your business name (at least 2 letters)';
  if(id==='f-mlink')return has(v)?VAL.maps(v):'';
  if(id.startsWith('l-')){const k=id.slice(2);return has(v)?VAL[LINKS[k].v](v):''}
  if(id==='p-dom')return has(v)?VAL.dom(v):'';
  if(id.startsWith('lb-'))return v.length>24?'Keep the button name under 24 characters':'';
  return '';
}
function showErr(id){
  const el=document.getElementById(id);if(!el)return '';const m=errFor(id),fe=document.getElementById('fe-'+id);
  const box=el.closest('.phf')||el;box.classList.toggle('bad',!!m);if(fe)fe.textContent=m;return m;
}
function validateAll(ids){let first=null;ids.forEach(id=>{S.touched[id]=1;if(showErr(id)&&!first)first=id});if(first){const e=document.getElementById(first);e.focus({preventScroll:true});e.scrollIntoView({block:'center',behavior:'smooth'})}return !first}
const fe=id=>`<div class="fe" id="fe-${id}" aria-live="polite"></div>`;

/* ---------- public page renderer ---------- */
function vars(st){
  const a=st.colors.accent,ao=onC(a),a2=mix(a,'#000000',.62);let pb,pi,pc,pm,bb=a,bi=ao,pa=a;
  switch(st.look.theme){
    case 'cream':pb='#fbf4e8';pi='#2a1420';pc='#2a142012';pm='#2a1420a8';break;
    case 'bold':pb=a;pi=ao;pc=ao==='#ffffff'?'#ffffff26':'#00000014';pm=ao==='#ffffff'?'#ffffffc4':'#000000a6';bb=ao;bi=a;pa=ao;break;
    case 'minimal':pb='#ffffff';pi='#16121a';pc='#16121a0e';pm='#16121a99';break;
    default:pb=mix(a,'#0e0612',.15);pi='#fff6ea';pc='#ffffff16';pm='#fff6eab8';pa=mix(a,'#ffffff',.8);
  }
  return {css:`--a:${a};--a2:${a2};--ao:${ao};--pb:${pb};--pi:${pi};--pc:${pc};--pm:${pm};--bb:${bb};--bi:${bi};--pa:${pa}`,pb};
}
function openInfo(h){
  if(!h.on)return null;const n=new Date(),m=n.getHours()*60+n.getMinutes();
  const [oh,om]=h.open.split(':').map(Number),[ch,cm]=h.close.split(':').map(Number),o=oh*60+om,c=ch*60+cm;
  return {open:c>o?(m>=o&&m<c):(m>=o||m<c),txt:fmtT(h.open)+' – '+fmtT(h.close)};
}
const iconOf=k=>k==='maps'?'pin':LINKS[k].i;
const SCENES={
 cafe:{n:'Café',i:'cup',m:['cup','spark','star','heart'],p:['M36 140 H204','M72 70 H168 L162 106 Q158 130 120 130 Q82 130 78 106 Z','M166 80 Q192 80 190 98 Q188 114 160 110','M56 134 Q120 148 184 134','M100 58 q-8 -11 0 -22 q8 -11 0 -22','M120 56 q-8 -11 0 -22 q8 -11 0 -22','M140 58 q-8 -11 0 -22 q8 -11 0 -22','M120 114 c-7 -5 -11 -8 -11 -12 a5.5 5.5 0 0 1 11 -2 a5.5 5.5 0 0 1 11 2 c0 4 -4 7 -11 12z']},
 salon:{n:'Salon',i:'scis',m:['scis','spark','star','heart'],p:['M36 140 H204','M84 118 a14 14 0 1 1 -28 0 a14 14 0 1 1 28 0','M126 124 a14 14 0 1 1 -28 0 a14 14 0 1 1 28 0','M80 108 L172 70','M108 111 L150 34','M121 92 a3 3 0 1 1 -6 0 a3 3 0 1 1 6 0','M140 90 H220 V104 H140 Z','M150 104 V120 M160 104 V120 M170 104 V120 M180 104 V120 M190 104 V120 M200 104 V120 M210 104 V120','M58 44 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z']},
 shop:{n:'Shop',i:'bag',m:['bag','spark','star','gift'],p:['M36 140 H204','M78 62 H162 L172 136 H68 Z','M100 62 V52 a20 20 0 0 1 40 0 V62','M100 94 q20 16 40 0','M178 40 h28 l10 10 -28 28 -18 -18 z','M203 52 a3 3 0 1 1 -6 0 a3 3 0 1 1 6 0','M50 46 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z']},
 service:{n:'Service',i:'tool',m:['tool','spark','star','check'],p:['M36 140 H204','M116 92 a26 26 0 1 1 -52 0 a26 26 0 1 1 52 0','M99 92 a9 9 0 1 1 -18 0 a9 9 0 1 1 18 0','M90 56 V64 M90 120 V128 M54 92 H62 M118 92 H126 M65 67 L71 73 M109 111 L115 117 M65 117 L71 111 M109 73 L115 67','M146 126 L186 86','M186 86 a16 16 0 1 0 14 -22 l-8 8 -7 -2 -2 -7 8 -8 a16 16 0 0 0 -5 31','M142 130 a5 5 0 1 0 8 -8']},
 freelancer:{n:'Work',i:'laptop',m:['laptop','spark','pen','star'],p:['M64 40 H176 Q182 40 182 46 V112 H58 V46 Q58 40 64 40 Z','M40 120 H200 L190 134 H50 Z','M76 62 H118','M76 76 H150','M76 90 H106','M158 60 L170 72 L158 84']},
 creator:{n:'Creator',i:'video',m:['video','spark','star','heart'],p:['M36 142 H204','M62 60 H178 Q190 60 190 72 V124 Q190 136 178 136 H62 Q50 136 50 124 V72 Q50 60 62 60 Z','M88 60 L98 44 H142 L152 60','M146 98 a26 26 0 1 1 -52 0 a26 26 0 1 1 52 0','M132 98 a12 12 0 1 1 -24 0 a12 12 0 1 1 24 0','M174 76 a4 4 0 1 1 -8 0 a4 4 0 1 1 8 0']}
};
const FLOATS=[[7,11,26,.5,-12],[80,8,22,.7,10],[88,30,30,.6,-8],[4,38,20,.9,14],[12,68,28,.8,-6],[83,60,24,1,8],[62,86,20,1.1,-10],[28,88,22,.9,12],[46,5,18,.8,6],[71,44,16,1.2,-14],[20,24,16,1.1,8],[91,82,18,1.3,-4],[2,86,16,1,10],[52,74,14,1.4,-8]];
const TRANS=[['fade','Fade'],['dark','Fade through black'],['light','Fade through white'],['slide','Slide up']];
const transOf=t=>TRANS.some(x=>x[0]===t)?t:'fade';
const IDUR=[['short','Short','2 sec',1.3],['normal','Normal','3 sec',2.3],['long','Long','4 sec',3.3]];
const idurOf=st=>(IDUR.find(x=>x[0]===(st.prem&&st.prem.idur))||IDUR[0])[3];
function introHTML(st){
  const a=st.colors.accent,P=st.prem||{},sc=SCENES[P.scene]||SCENES[st.cat]||SCENES[st.cat==="other"?"service":"cafe"]||SCENES.cafe,nm=(st.biz.name||'Your business').trim();
  const len=nm.replace(/\s/g,'').length||1,step=Math.min(45,560/len)*.45,ks=+(idurOf(st)/1.3).toFixed(3);let k=0;
  const name=nm.split(/\s+/).map(w=>`<span class="w">${[...w].map(ch=>`<span class="c" style="--k:${k++}">${esc(ch)}</span>`).join('')}</span>`).join(' ');
  const logo=st.logo?`<img src="${st.logo}" alt="">`:esc(initials(st.biz.name));
  const dom=has(P.domain)?P.domain.trim().toLowerCase().replace(/^https?:\/\//,'').replace(/\/$/,''):url(st);
  const fl=FLOATS.map((f,i)=>`<span class="cin-fl" style="--l:${f[0]}%;--t:${f[1]}%;--s:${f[2]}px;--d:${(f[3]*.45*ks).toFixed(2)}s;--r:${f[4]}deg">${I(sc.m[i%sc.m.length])}</span>`).join('');
  const tr=transOf(P.trans);
  return `<div class="pg-intro t-${tr}" data-act="skipintro" role="button" aria-label="Skip intro" style="--i1:${mix(a,'#ffffff',.72)};--i2:${mix(a,'#000000',.55)};--ic:${onC(a)};--st:${(step*ks).toFixed(1)}ms;--is:${ks}"><span class="cin-sweep"></span>${fl}<div class="cin-logo">${logo}</div><div class="cin-name">${name}</div><span class="cin-line"></span>${has(st.biz.tagline)?`<div class="cin-sub">${esc(st.biz.tagline)}</div>`:''}<svg class="cin-scene" viewBox="0 0 240 150" aria-hidden="true">${sc.p.map((d,i)=>`<path d="${d}" pathLength="1" style="--d:${((.2+i*.13)*.45*ks).toFixed(2)}s"/>`).join('')}</svg><span class="cin-dom">${esc(dom)}</span><span class="cin-skip">Tap to skip</span></div>`;
}
function orderOf(st){const c=catOf(st),d=['whatsapp','phone','maps',...c.links.filter(k=>k!=='whatsapp'&&k!=='phone')];const o=(st.order&&st.order.length?st.order:d).filter(k=>k==='maps'||LINKS[k]);d.forEach(k=>{if(!o.includes(k))o.push(k)});LKEYS.forEach(k=>{if(!o.includes(k))o.push(k)});return o}
const visKeys=st=>orderOf(st).filter(k=>k==='maps'?hasLoc(st):has(st.links[k]));
const DEFBIG=['whatsapp','phone'];
function sizeOf(st,k,vis){const z=st.sizeCustom&&st.size&&st.size[k];if(z)return z;return DEFBIG.includes(k)?'big':'icon'}
function renderPage(st,opt={}){
  if(opt.paused)return `<div class="paused"><div class="pl">${I('lock')}</div><h3>This page is resting</h3><p>${esc(st.biz.name||'This business')} will be back soon.</p><div class="pgm">Create your own page on WallForBizz</div></div>`;
  const oi=openInfo(st.hours),V=vars(st),P=premOn(st)?st.prem:null,F=opt.fit||{lvl:0,n:0};
  const bodyPhoto=P&&P.bg==='photo'&&P.photo,bodyVid=P&&P.bg==='video'&&P.video,bodyBg=bodyPhoto||bodyVid,ov=V.pb+'a8';
  const style=V.css+(bodyPhoto?`;background-image:linear-gradient(${ov},${ov}),url('${P.photo}')`:'');
  const hero=st.look.bg?`<div class="pg-hero img" style="background-image:url('${st.look.bg}')">`:bodyBg?`<div class="pg-hero clear">`:`<div class="pg-hero p${st.look.pat}">`;
  const logoIn=st.logo?`<img src="${st.logo}" alt="">`:esc(initials(st.biz.name));
  const logo=`<div class="pg-logo${st.logo?'':' ini'}">${logoIn}</div>`;
  const vis=visKeys(st),bigs=vis.filter(k=>sizeOf(st,k,vis)==='big'),n=Math.min(F.n||0,Math.max(0,bigs.length-1)),fb=bigs.slice(0,bigs.length-n),icons=vis.filter(k=>!fb.includes(k));
  const T=(k,cls,inner,extra='')=>opt.live?`<a class="${cls}" data-tap="${k}" href="${esc(hrefOf(st,k))}"${/^(tel|mailto|upi):/.test(hrefOf(st,k))?'':' target="_blank" rel="noopener"'}${extra}>${inner}</a>`:`<span class="${cls}"${extra}>${inner}</span>`;
  const bigH=fb.map((k,i)=>T(k,i===0?'pg-main'+(P&&P.shine?' shine':''):'pg-btn',`${I(iconOf(k))}<span>${esc(label(st,k))}</span>`)).join('');
  const canSave=has(st.links.phone)||has(st.links.whatsapp);
  const icH=icons.map(k=>T(k,'pg-ic',I(iconOf(k)),` title="${esc(label(st,k))}" aria-label="${esc(label(st,k))}"`)).join('');
  const AB=(act,ic,t)=>opt.live?`<button type="button" class="pg-ab" data-act="${act}">${I(ic)}<span>${t}</span></button>`:`<span class="pg-ab">${I(ic)}<span>${t}</span></span>`;
  const actH=(canSave?AB('vcard','user','Save contact'):'')+AB('wshare','share','Share');
  const rv=premOn(st)?(st.reviews||[]).filter(r=>r.ok&&!r.hidden):[],avg=rv.length?(rv.reduce((s,r)=>s+r.stars,0)/rv.length).toFixed(1):0,area=shortAddr(st.loc.address);
  const rvT=`★ ${avg} · ${rv.length} review${rv.length>1?'s':''}`;
  const chips=[oi?`<span class="pg-chip${oi.open?'':' cl'}"><i></i>${oi.open?'Open now':'Closed'} · ${oi.txt}</span>`:'',area?`<span class="pg-chip">${I('pin')}${esc(area)}</span>`:'',rv.length?(opt.live?`<button type="button" class="pg-chip rvc" data-act="reviews">${rvT}</button>`:`<span class="pg-chip">${rvT}</span>`):''].join('');
  const rvIc=rv.length?(opt.live?`<button type="button" class="pg-ic rvi" data-act="reviews" title="Reviews" aria-label="Read ${rv.length} customer review${rv.length>1?'s':''}">${I('rstar')}</button>`:`<span class="pg-ic rvi" title="Reviews">${I('rstar')}</span>`):'';
  const intro=opt.intro&&P&&P.intro?introHTML(st):'';
  const cls=`pg f-${st.look.font}${F.lvl>=2?' tight':''}${F.lvl>=3?' l3':''}${intro?' intro-on':''}`;
  return `<div class="${cls}" style="${style}${intro?`;--ie:${idurOf(st)}s`:''}">${bodyVid?`<video class="pg-vid" src="${P.video}" autoplay muted loop playsinline></video><div class="pg-vov" style="background:${ov}"></div>`:''}${intro}${P&&has(P.offer)?`<div class="pg-offer">${I('spark')}${esc(P.offer)}</div>`:''}${hero}${logo}</div><div class="pg-b"><div class="pg-name">${esc(st.biz.name||(opt.edit?'Your business name':''))}</div>${has(st.biz.tagline)?`<div class="pg-tag">${esc(st.biz.tagline)}</div>`:''}${chips?`<div class="pg-chips">${chips}</div>`:''}${bigH?`<div class="pg-big">${bigH}</div>`:opt.edit?'<div class="pg-ghost">Your buttons show up here</div>':''}${icH||rvIc?`<div class="pg-icons">${icH}${rvIc}</div>`:''}<div class="pg-acts">${actH}</div></div>${st.plan?'':opt.live?`<a class="pg-made" href="${esc(baseURL())}" target="_blank" rel="noopener">${MARK}Made with WallForBizz · make yours</a>`:`<div class="pg-made">${MARK}Made with WallForBizz</div>`}</div>`;
}
/* Desktop layout (laptop / big screens): info on the left, link tiles on the right, full-bleed background */
const fmtMob=v=>{const [c,n]=splitPhone(v);if(c!=='91')return '+'+c+' '+n;const d=mobDigits(n);return d.length===10?'+91 '+d.slice(0,5)+' '+d.slice(5):String(v||'')};
const hostOf=v=>String(v||'').trim().replace(/^https?:\/\//i,'').replace(/^www\./i,'').split(/[/?#]/)[0];
function wideSub(st,k){
  const v=String(st.links[k]||'').trim();
  switch(k){
    case 'maps':return shortAddr(st.loc.address)||'Open in Google Maps';
    case 'whatsapp':return 'Chat on WhatsApp';
    case 'phone':return fmtMob(v);
    case 'email':return v;
    case 'instagram':return '@'+v.replace(/^@/,'').replace(/^https?:\/\/(www\.)?instagram\.com\//i,'').replace(/\/.*$/,'');
    case 'upi':return 'GPay · PhonePe';
    case 'youtube':return 'Watch our videos';
    default:return hostOf(v)||'Open';
  }
}
function renderWide(st,opt={}){
  if(opt.paused)return renderPage(st,opt);
  const V=vars(st),P=premOn(st)?st.prem:null,a=st.colors.accent,pb=V.pb;
  const photo=P&&P.bg==='photo'&&P.photo?P.photo:st.look.bg||'',vid=P&&P.bg==='video'&&P.video;
  const glow=`radial-gradient(55% 75% at 8% 0%,${mix(a,pb,.42)} 0%,transparent 70%),radial-gradient(45% 60% at 100% 100%,${mix(a,pb,.28)} 0%,transparent 70%),${pb}`;
  const bg=vid?`<video class="pgw-bgm" src="${P.video}" autoplay muted loop playsinline></video>`:photo?`<div class="pgw-bgm" style="background-image:url('${photo}')"></div>`:'';
  const ov=bg?`<div class="pgw-ov" style="background:linear-gradient(90deg,${pb}f2 0%,${pb}c8 42%,${pb}a0 100%)"></div>`:'';
  const logoIn=st.logo?`<img src="${st.logo}" alt="">`:esc(initials(st.biz.name||'Your business'));
  const oi=openInfo(st.hours),area=shortAddr(st.loc.address),rv=premOn(st)?(st.reviews||[]).filter(r=>r.ok&&!r.hidden):[],avg=rv.length?(rv.reduce((x,r)=>x+r.stars,0)/rv.length).toFixed(1):0;
  const rvT=`★ ${avg} · ${rv.length} review${rv.length>1?'s':''}`;
  const chips=[oi?`<span class="pg-chip${oi.open?'':' cl'}"><i></i>${oi.open?'Open now':'Closed'} · ${oi.txt}</span>`:'',area?`<span class="pg-chip">${I('pin')}${esc(area)}</span>`:'',rv.length?(opt.live?`<button type="button" class="pg-chip rvc" data-act="reviews">${rvT}</button>`:`<span class="pg-chip">${rvT}</span>`):''].join('');
  const L=(k,cls,inner)=>opt.live?`<a class="${cls}" data-tap="${k}" href="${esc(hrefOf(st,k))}"${/^(tel|mailto|upi):/.test(hrefOf(st,k))?'':' target="_blank" rel="noopener"'}>${inner}</a>`:`<span class="${cls}">${inner}</span>`;
  const A=(act,cls,inner,lbl)=>opt.live?`<button type="button" class="${cls}" data-act="${act}" aria-label="${lbl}">${inner}</button>`:`<span class="${cls}">${inner}</span>`;
  const vis=visKeys(st),pill=(ic,t)=>`<b>${I(ic)}</b><span>${t}</span>`;
  const pills=[];
  if(has(st.links.whatsapp))pills.push(L('whatsapp','pgw-pill',pill('wa',esc(label(st,'whatsapp')))));
  if(has(st.links.phone))pills.push(L('phone','pgw-pill',pill('phone','Call')));
  if(has(st.links.phone)||has(st.links.whatsapp))pills.push(A('vcard','pgw-pill',pill('user','Save'),'Save contact'));
  pills.push(A('wshare','pgw-pill',pill('share','Share'),'Share this page'));
  if(pills.length)pills[0]=pills[0].replace('pgw-pill','pgw-pill on'+(P&&P.shine?' shine':''));
  const tiles=vis.filter(k=>k!=='phone'&&k!=='whatsapp'&&k!=='upi').map(k=>L(k,'pgw-tile',`<span class="pgw-ti">${I(iconOf(k))}</span><span class="pgw-tt"><b>${esc(label(st,k))}</b><small>${esc(wideSub(st,k))}</small></span>`)).join('');
  const quote=rv.length?(opt.live?`<button type="button" class="pgw-tile pgw-rv" data-act="reviews">`:`<div class="pgw-tile pgw-rv">`)+`<span class="pgw-ti">${I('rstar')}</span><span class="pgw-tt"><b>Reviews</b><small>${rvT}</small></span>`+(opt.live?'</button>':'</div>'):'';
  const link=opt.live?location.href.split('#review')[0]:'https://'+url(st);
  const qr=`<div class="pgw-qr"><div class="pgw-qrc">${link.length>1200?'<i class="qrwait"></i>':qrSvg(link)}</div><div><b>On your computer?</b><span>Scan with your phone camera to open and save this card.</span></div></div>`;
  const made=st.plan?'':opt.live?`<a class="pgw-made" href="${esc(baseURL())}" target="_blank" rel="noopener">${MARK}Made with WallForBizz</a>`:`<div class="pgw-made">${MARK}Made with WallForBizz</div>`;
  const intro=opt.intro&&P&&P.intro?introHTML(st):'';
  const upiV=String(st.links.upi||'').trim(),upiH=has(upiV)?hrefOf(st,'upi'):'';
  const upi=upiH?`<div class="pgw-upi"><div class="pgw-upiq">${qrSvg(upiH)}</div><div class="pgw-tt"><b>${I('upi')}${esc(label(st,'upi'))}</b><small>Scan with GPay, PhonePe or Paytm</small><span class="pgw-upiid">${esc(upiV)}</span>${opt.live?`<a class="pgw-upia" href="${esc(upiH)}">Pay on this device</a>`:''}</div></div>`:'';
  const hasHrs=st.hours&&st.hours.on;
  const info=(area||hasHrs)&&(vis.length<=4||!upi)?`<div class="pgw-info">${hasHrs&&oi?`<div><span class="pgw-ti">${I('clock')}</span><span class="pgw-tt"><b>${oi.open?'Open now':'Closed now'}</b><small>Today ${esc(oi.txt)}</small></span></div>`:''}${area?`<div><span class="pgw-ti">${I('pin')}</span><span class="pgw-tt"><b>${esc(area)}</b><small>${esc(st.loc.address||'')}</small></span></div>`:''}</div>`:'';
  const right=tiles||quote||upi||info?`<div class="pgw-r"><div class="pgw-grid">${tiles}${quote}</div>${upi}${info}</div>`:opt.edit?`<div class="pgw-r"><div class="pgw-grid"><div class="pgw-tile pgw-ghost">Your links show up here</div></div></div>`:'';
  return `<div class="pg pgw f-${st.look.font}${intro?' intro-on':''}${right?'':' solo'}" style="${V.css};background:${glow}${intro?`;--ie:${idurOf(st)}s`:''}">${bg}${ov}${intro}${P&&has(P.offer)?`<div class="pg-offer">${I('spark')}${esc(P.offer)}</div>`:''}<div class="pgw-in"><div class="pgw-l"><div class="pgw-logo${st.logo?'':' ini'}">${logoIn}</div><h1 class="pgw-name">${esc(st.biz.name||(opt.edit?'Your business name':''))}</h1>${has(st.biz.tagline)?`<p class="pgw-tag">${esc(st.biz.tagline)}</p>`:''}${chips?`<div class="pgw-chips">${chips}</div>`:''}<div class="pgw-pills">${pills.join('')}</div>${qr}</div>${right}</div>${made}</div>`;
}
/* QR for the live page: the full link carries the logo and is too long for a QR, so use the short (no-logo) link */
let LITE='';async function wideQR(box,st){const w=box.querySelector('.qrwait');if(!w)return;try{if(!LITE)LITE=WFB.live?location.href:ROOT_ABS()+'view#p='+await packPage(false,st,true);const c=w.parentNode;c.innerHTML=LITE.length>2300?qrFallback():qrSvg(LITE)}catch(e){}}
const ROOT_ABS=()=>location.origin+location.pathname.replace(/[^/]*$/,'');
/* keep the desktop page on one screen: shrink both columns together until it fits; only scroll if it would get too small */
function fitWide(root){(root?[root]:$$('.pgw')).forEach(pg=>{const inn=pg.querySelector('.pgw-in');if(!inn)return;const cols=[...inn.children];cols.forEach(c=>c.style.zoom='');
  const cs=getComputedStyle(inn),avail=inn.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),need=Math.max(...cols.map(c=>c.scrollHeight));
  const z=need>avail?Math.max(.66,avail/need):1;if(z<1)cols.forEach(c=>c.style.zoom=z.toFixed(3));pg.classList.toggle('pgw-scroll',need*z>avail+2)})}
/* the cinematic intro plays only the first time someone opens a card (per browser) */
function firstVisit(st){const k='wfb-seen-'+(st.biz.slug||slugify(st.biz.name||'')||'card');try{if(localStorage.getItem(k))return false;localStorage.setItem(k,String(Date.now()))}catch(e){}return true}
const isWide=()=>innerWidth>=900&&innerWidth>innerHeight*0.9;
/* Fit the page on one phone screen: hide the review quote, tighten, then turn the last big buttons into icons */
let MEAS=null;
function fitFor(st,w=280,h=613){
  if(!MEAS){MEAS=document.createElement('div');MEAS.setAttribute('aria-hidden','true');document.body.appendChild(MEAS)}
  MEAS.style.cssText=`position:fixed;left:-10000px;top:0;width:${w}px;height:${h}px;visibility:hidden;pointer-events:none`;
  /* same buttons everywhere: tighten spacing first, then shrink the whole card to fit (never hide or demote buttons) */
  const tries=[{lvl:0,n:0},{lvl:1,n:0},{lvl:2,n:0},{lvl:3,n:0}];
  for(const f of tries){MEAS.innerHTML=renderPage(st,{fit:f});const b=MEAS.querySelector('.pg-b');if(!b||b.scrollHeight<=b.clientHeight+1){MEAS.innerHTML='';return f}}
  MEAS.innerHTML='';return {lvl:3,n:0};
}
/* ---------- demo share links: the link carries the whole page (no database) ---------- */
const baseURL=()=>ROOT;
const absURL=v=>/^https?:\/\//i.test(v)?v:'https://'+v;
function hrefOf(st,k){
  const v=String(k==='maps'?'':st.links[k]||'').trim();
  switch(k){
    case 'whatsapp':return 'https://wa.me/'+intlDigits(v)+'?text='+encodeURIComponent('Hi '+(st.biz.name||'')+', I found you on WallForBizz.');
    case 'phone':return 'tel:+'+intlDigits(v);
    case 'email':return 'mailto:'+v;
    case 'instagram':return 'https://instagram.com/'+v.replace(/^@/,'').replace(/^https?:\/\/(www\.)?instagram\.com\//i,'').replace(/\/.*$/,'');
    case 'upi':return 'upi://pay?pa='+encodeURIComponent(v)+'&pn='+encodeURIComponent(st.biz.name||'')+'&cu=INR';
    case 'maps':return st.loc.lat!=null?`https://www.google.com/maps/search/?api=1&query=${st.loc.lat},${st.loc.lng}`:has(st.loc.link)?absURL(st.loc.link.trim()):'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent((st.biz.name||'')+' '+st.loc.address);
    default:return absURL(v);
  }
}
const b64u=u8=>{let s='';for(let i=0;i<u8.length;i+=32768)s+=String.fromCharCode.apply(null,u8.subarray(i,i+32768));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const unb64u=t=>{const s=atob(t.replace(/-/g,'+').replace(/_/g,'/'));const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u};
let TINY={src:'',out:''};
function tinyLogo(src){return new Promise(res=>{if(!src)return res('');if(TINY.src===src)return res(TINY.out);const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,96,96);const k=Math.min(96/im.width,96/im.height),w=im.width*k,h=im.height*k;x.drawImage(im,(96-w)/2,(96-h)/2,w,h);let o=c.toDataURL('image/webp',.72);if(!o.startsWith('data:image/webp'))o=c.toDataURL('image/jpeg',.72);TINY={src,out:o};res(o)};im.onerror=()=>res('');im.src=src})}
async function packPage(withLogo,src=S,mini){
  const L={};LKEYS.forEach(k=>{if(has(src.links[k]))L[k]=src.links[k].trim()});
  const d={v:1,cat:src.cat,biz:src.biz,loc:{address:src.loc.address,link:src.loc.lat!=null?'':src.loc.link,lat:src.loc.lat,lng:src.loc.lng},colors:src.colors,links:L,labels:src.labels,hours:src.hours,look:{theme:src.look.theme,pat:src.look.pat,font:src.look.font},prem:{intro:src.prem.intro,trans:src.prem.trans,idur:src.prem.idur,scene:src.prem.scene,domain:src.prem.domain,offer:src.prem.offer,shine:src.prem.shine},order:visKeys(src),size:src.size,sizedOnce:src.sizedOnce,sizeCustom:!!src.sizeCustom,plan:src.plan,tier:src.tier,reviews:withLogo?src.reviews.filter(r=>r.ok).slice(0,3).map(r=>({stars:r.stars,text:r.text,name:r.name,ok:true})):[]};
  if(withLogo)d.logo=await tinyLogo(src.logo);
  const prune=o=>{if(Array.isArray(o))return o.map(prune);if(o&&typeof o==='object'){const r={};for(const k in o){const v=prune(o[k]);if(v===''||v==null||(typeof v==='object'&&!Array.isArray(v)&&!Object.keys(v).length)||(Array.isArray(v)&&!v.length))continue;r[k]=v}return r}return o};
  if(mini){delete d.size;delete d.sizedOnce;delete d.sizeCustom;delete d.order;['domain','scene'].forEach(k=>delete d.prem[k]);d.biz={name:d.biz.name,tagline:d.biz.tagline}}
  const json=JSON.stringify(withLogo?d:prune(d));
  try{const buf=await new Response(new Blob([json]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer();return 'z'+b64u(new Uint8Array(buf))}
  catch(e){return 'j'+b64u(new TextEncoder().encode(json))}
}
async function unpackPage(code){
  const t=code.slice(1),bytes=unb64u(t);let json;
  if(code[0]==='z')json=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
  else json=new TextDecoder().decode(bytes);
  const d=JSON.parse(json),D=def(),st=Object.assign(D,d);
  ['biz','loc','colors','labels','size','hours','look','prem'].forEach(k=>st[k]=Object.assign(def()[k],d[k]||{}));
  st.links=Object.assign(def().links,d.links||{});st.prem.bg='none';st.look.bg='';st.logo=d.logo||'';st.reviews=d.reviews||[];
  return st;
}
const shareLink=async withLogo=>WFB.live?WFB.pageURL(S.biz.slug):ROOT+'view#p='+await packPage(withLogo);

/* ---------- QR downloads: PNG, A5 poster (PDF) and print ---------- */
async function qrLink(){if(WFB.live)return WFB.pageURL(S.biz.slug);if(!S.published)return 'https://'+url();try{return ROOT+'view#p='+await packPage(false,S,true)}catch(e){return 'https://'+url()}}
function qrMatrix(t){const q=qrcode(0,t.length>300?'L':'M');q.addData(t);q.make();return q}
function drawQR(x,q,X,Y,size){const n=q.getModuleCount(),c=size/n;x.fillStyle='#111';for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))x.fillRect(Math.floor(X+k*c),Math.floor(Y+r*c),Math.ceil(c),Math.ceil(c))}
function rr(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
function wrapText(x,t,maxW,maxLines){const w=String(t).split(/\s+/),lines=[];let cur='';for(const word of w){const tr=cur?cur+' '+word:word;if(x.measureText(tr).width>maxW&&cur){lines.push(cur);cur=word}else cur=tr}if(cur)lines.push(cur);if(lines.length>maxLines){lines.length=maxLines;lines[maxLines-1]+='…'}return lines}
async function posterCanvas(){
  const link=await qrLink(),q=qrMatrix(link),W=1240,H=1748,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),{top,dk,fg}=posterCols();
  try{await document.fonts.ready}catch(e){}
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,top);g.addColorStop(1,dk);x.fillStyle=g;x.fillRect(0,0,W,H);
  x.globalAlpha=.08;x.fillStyle='#fff';x.beginPath();x.arc(W-90,140,260,0,7);x.fill();x.beginPath();x.arc(80,H-120,220,0,7);x.fill();x.globalAlpha=1;
  x.fillStyle=fg;x.textAlign='center';x.font="800 92px 'Plus Jakarta Sans',system-ui,sans-serif";
  const nl=wrapText(x,S.biz.name||'Your business',W-180,2);nl.forEach((l,i)=>x.fillText(l,W/2,210+i*104));
  let y=210+nl.length*104;
  if(has(S.biz.tagline)){x.globalAlpha=.88;x.font="500 42px 'Plus Jakarta Sans',system-ui,sans-serif";wrapText(x,S.biz.tagline,W-220,2).forEach((l,i)=>x.fillText(l,W/2,y+10+i*54));y+=10+54*Math.min(2,wrapText(x,S.biz.tagline,W-220,2).length);x.globalAlpha=1}
  const qs=760,qx=(W-qs)/2,qy=Math.max(y+50,470);x.fillStyle='#fff';rr(x,qx-50,qy-50,qs+100,qs+100,56);x.fill();drawQR(x,q,qx,qy,qs);
  y=qy+qs+130;x.fillStyle=fg;x.font="700 54px 'Plus Jakarta Sans',system-ui,sans-serif";x.fillText('Scan to '+(cat().id==='cafe'||cat().id==='bakery'?'see our menu and order':'contact us'),W/2,y);
  x.font="800 48px 'Plus Jakarta Sans',system-ui,sans-serif";x.globalAlpha=.92;x.fillText(url(),W/2,y+80);x.globalAlpha=1;
  if(!S.plan){x.globalAlpha=.7;x.font="600 30px 'Plus Jakarta Sans',system-ui,sans-serif";x.fillText('Made with WallForBizz',W/2,H-70);x.globalAlpha=1}
  return c;
}
async function qrPNGCanvas(){const link=await qrLink(),q=qrMatrix(link),S2=1000,c=document.createElement('canvas');c.width=S2;c.height=S2+120;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);drawQR(x,q,80,80,S2-160);x.fillStyle='#111';x.textAlign='center';x.font="700 40px 'Plus Jakarta Sans',system-ui,sans-serif";x.fillText(S.biz.name||'',S2/2,S2+10);x.font="500 30px 'Plus Jakarta Sans',system-ui,sans-serif";x.fillStyle='#555';x.fillText(url(),S2/2,S2+60);return c}
const fileBase=()=>slugify(S.biz.name||'wallforbizz')||'wallforbizz';
function dl(blob,name){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
function pdfFromJPEG(jpg,wPt,hPt,pw,ph){
  const enc=new TextEncoder(),parts=[],offs=[];let len=0;const push=b=>{const u=typeof b==='string'?enc.encode(b):b;parts.push(u);len+=u.length};
  push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
  const obj=(n,body)=>{offs[n]=len;push(n+' 0 obj\n');if(Array.isArray(body))body.forEach(push);else push(body);push('\nendobj\n')};
  const content=`q ${wPt} 0 0 ${hPt} 0 0 cm /Im0 Do Q`;
  obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  obj(3,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${wPt} ${hPt}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
  obj(4,[`<< /Type /XObject /Subtype /Image /Width ${pw} /Height ${ph} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`,jpg,'\nendstream']);
  obj(5,`<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
  const x=len;push('xref\n0 6\n0000000000 65535 f \n'+[1,2,3,4,5].map(n=>String(offs[n]).padStart(10,'0')+' 00000 n \n').join(''));
  push(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${x}\n%%EOF`);
  return new Blob(parts,{type:'application/pdf'});
}
async function qrDownload(kind,el){
  const done=el?busy(el,'Preparing…'):()=>{};
  try{
    if(kind==='png'){const c=await qrPNGCanvas();c.toBlob(b=>{dl(b,fileBase()+'-qr.png');done();toast('QR downloaded','Saved as a PNG image.','check')},'image/png');return}
    const c=await posterCanvas();
    if(kind==='pdf'){const u=c.toDataURL('image/jpeg',.92),bin=atob(u.split(',')[1]),jpg=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)jpg[i]=bin.charCodeAt(i);dl(pdfFromJPEG(jpg,419.53,595.28,c.width,c.height),fileBase()+'-poster-A5.pdf');done();toast('Poster downloaded','A5 PDF, ready to print.','check');return}
    if(kind==='print'){const u=c.toDataURL('image/png'),w=window.open('','_blank');if(!w){done();toast('Allow pop-ups to print','Or download the PDF instead.','x');return}
      w.document.write(`<!doctype html><title>${esc(S.biz.name)} poster</title><style>@page{size:A5;margin:0}html,body{margin:0;background:#fff}img{display:block;width:148mm;height:210mm;margin:0 auto}@media screen{body{background:#333;padding:20px}img{width:min(148mm,90vw);height:auto;box-shadow:0 10px 40px #000a}}</style><img src="${u}" alt="Poster" onload="setTimeout(()=>print(),200)">`);w.document.close();done();return}
  }catch(e){done();toast('Couldn’t make the file',errMsg(e),'x')}
}
const qrBtns=()=>`<div class="qrdl"><button class="btn sm soft" data-act="qrdl:png">${I('down')}<span class="deski">QR (PNG)</span><span class="mobi">QR</span></button><button class="btn sm soft" data-act="qrdl:pdf">${I('down')}<span class="deski">A5 poster (PDF)</span><span class="mobi">Poster</span></button><button class="btn sm soft" data-act="qrdl:print">${I('print')}<span class="deski">Print poster</span><span class="mobi">Print</span></button></div>`;
/* QR poster colours: a deeper version of the main colour so the shop name stays readable at the top and the bottom */
const posterCols=()=>{const a=S.colors.accent||'#e23d4b',top=mix(a,'#000000',.68),dk=mix(a,'#000000',.36);return {top,dk,fg:onC(mix(top,dk,.35))}};
const posterStyle=()=>{const {top,dk,fg}=posterCols();return `background:linear-gradient(170deg,${top},${dk});color:${fg}`};
async function fillLive(){
  if(!S.published)return;
  try{
    const full=await shareLink(true),lite=await shareLink(false);
    $$('[data-live-href]').forEach(a=>{a.href=full});
    $$('[data-live-text]').forEach(e=>{e.textContent=full;e.title=full});
    $$('[data-wa-share]').forEach(a=>{a.href='https://wa.me/?text='+encodeURIComponent(`Check out ${S.biz.name}: ${full}`)});
    $$('[data-qr]').forEach(e=>{e.innerHTML=qrSvg(lite)});
  }catch(e){}
}
async function openViewer(code){
  SCREENS.forEach(s=>{const e=$('#s-'+s);if(e)e.hidden=true});const db=$('#demoBtn');if(db)db.hidden=true;
  const v=document.createElement('div');v.id='viewer';document.body.appendChild(v);
  try{
    const st=await unpackPage(code);document.title=(st.biz.name||'WallForBizz')+' · WallForBizz';
    v.innerHTML='<div class="vbox"></div>';const box=v.firstChild;
    const draw=intro=>{const w=isWide();box.classList.toggle('wide',w);box.innerHTML=w?renderWide(st,{live:true,intro}):renderPage(st,{live:true,intro,fit:fitFor(st,box.clientWidth,box.clientHeight)});if(w){fitWide(box.firstElementChild);wideQR(box,st)}};
    draw(firstVisit(st));let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>draw(false),200)});
    VIEW=st;
  }catch(e){v.innerHTML=`<div class="verr"><div style="width:44px">${MARK}</div><h2>This link didn’t open</h2><p style="color:#d3c0d9">It may have been cut off when it was copied. Ask for the link again.</p><a class="btn" href="${esc(baseURL())}">Make your own page</a></div>`}
}
let VIEW=null;
function vcard(st){
  const ph0=st.links.phone||st.links.whatsapp||'',ph=has(ph0)?intlDigits(ph0):'';
  const lines=['BEGIN:VCARD','VERSION:3.0','FN:'+(st.biz.name||''),'ORG:'+(st.biz.name||''),ph?'TEL;TYPE=CELL:+'+ph:'',has(st.links.email)?'EMAIL:'+st.links.email.trim():'',has(st.loc.address)?'ADR:;;'+st.loc.address.replace(/[;,]/g,' ')+';;;;':'','URL:'+location.href,'END:VCARD'].filter(Boolean);
  try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/vcard'}));a.download=slugify(st.biz.name||'contact')+'.vcf';document.body.appendChild(a);a.click();a.remove()}catch(e){toast('Couldn’t save the contact','Long-press the Call button to save the number instead.','user')}
}
/* Phone previews draw the card at a real phone size (320 px wide) and shrink the whole screen to fit the frame,
   so the preview looks exactly like the card on a customer's phone, whatever the size of the computer screen. */
const PHW=320;
const phoneHTML=(st,opt={})=>`<div class="scr"><div class="scrv" style="width:${PHW}px;height:${Math.round(PHW*19/9)-28}px">${renderPage(st,{...opt,fit:opt.paused?null:fitFor(st,PHW,Math.round(PHW*19/9)-28)})}</div></div>`;
function scaleScr(scr){const v=scr.firstElementChild;if(!v||!v.classList.contains('scrv'))return;const W=scr.clientWidth,H=scr.clientHeight;if(!W||!H)return;
  const h=Math.round(PHW*H/W);if(v.style.height!==h+'px')v.style.height=h+'px';v.style.width=PHW+'px';v.style.transform=`scale(${W/PHW})`;fitPg(v.querySelector('.pg'))}
/* desktop preview: the real 1280×800 desktop view, scaled down to fit */
const viewerBG=st=>`radial-gradient(ellipse 70% 60% at 30% 0%, ${mix(st.colors.accent||'#fc5d5c','#0b0a10',.42)} 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 85% 100%, ${mix(st.colors.accent||'#fc5d5c','#0b0a10',.22)} 0%, transparent 70%), #0b0a10`;
const webHTML=(st,opt={})=>`<div class="bframe"><div class="bbar"><i></i><i></i><i></i><span>${I('lock')}${esc(url(st))}</span></div><div class="bview"><div class="bstage">${renderWide(st,opt)}</div></div></div>`;
function fitWeb(){$$('.bview').forEach(v=>{const k=v.clientWidth/1280;const s=v.querySelector('.bstage');if(s){s.style.transform=`scale(${k})`;fitWide(s.firstElementChild)}v.style.height=Math.round(800*k)+'px'})}
document.fonts&&document.fonts.ready.then(()=>fitWide()).catch(()=>{});
addEventListener('resize',()=>{clearTimeout(window.__fw);window.__fw=setTimeout(fitWeb,120)});
const pvToggle=()=>`<div class="pvseg" role="radiogroup" aria-label="Preview size"><button class="${S.pv!=='web'?'on':''}" data-act="pv:phone" role="radio" aria-checked="${S.pv!=='web'}">${I('phone')}Phone</button><button class="${S.pv==='web'?'on':''}" data-act="pv:web" role="radio" aria-checked="${S.pv==='web'}">${I('laptop')}Desktop</button></div>`;

/* ---------- modal / toast ---------- */
function modal(html,cls=''){
  $('#modal').innerHTML=`<div class="mb" data-act="bgclose"><div class="md ${cls}" role="dialog" aria-modal="true">${cls.includes('phonewrap')?'':'<div class="grab"></div>'}<button class="x" data-act="close" aria-label="Close">${I('x')}</button>${html}</div></div>`;
}
const closeModal=()=>{$('#modal').innerHTML='';const f=window.__onClose;window.__onClose=null;if(f)f()};
function toast(title,body,ic='bell',small=''){
  const t=document.createElement('div');t.className='toast';
  t.innerHTML=`<span class="ti">${I(ic)}</span><div>${small?`<small>${esc(small)}</small>`:''}<b>${esc(title)}</b>${body?`<p>${esc(body)}</p>`:''}</div>`;
  $('#toasts').prepend(t);setTimeout(()=>t.remove(),5200);
}
async function copy(text){try{await navigator.clipboard.writeText(text);toast('Link copied','Paste it in WhatsApp, your Instagram bio or a browser.','copy')}catch(e){modal(`<h2>Copy your link</h2><p class="hint">Select it and copy.</p><textarea id="cp-link" rows="5" readonly style="margin-top:12px;font-size:13px">${esc(text)}</textarea>`);setTimeout(()=>{const t=$('#cp-link');if(t){t.focus();t.select()}},50)}}

/* ---------- confetti ---------- */
function confetti(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const cv=$('#cf');cv.hidden=false;const x=cv.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1);
  cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;x.setTransform(dpr,0,0,dpr,0,0);
  const cols=['#fc5d5c','#e23d4b','#ffb3b8','#ffffff','#f5c542',S.colors.accent];
  const P=Array.from({length:150},()=>({x:innerWidth/2+(Math.random()-.5)*120,y:innerHeight*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*14-4,r:Math.random()*6+4,c:cols[Math.random()*cols.length|0],a:Math.random()*6,va:(Math.random()-.5)*.4}));
  const t0=performance.now();
  (function f(t){const k=(t-t0)/2600;x.clearRect(0,0,innerWidth,innerHeight);
    P.forEach(p=>{p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;x.save();x.globalAlpha=Math.max(0,1-k);x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);x.restore()});
    if(k<1)requestAnimationFrame(f);else cv.hidden=true})(t0);
}

/* ---------- images ---------- */
/* Logo editor: drag to move, slider to zoom, or fit the whole logo. Returns {url,c} like readImg, or null if cancelled. */
function cropLogo(file){return new Promise(res=>{const r=new FileReader();r.onerror=()=>res(null);r.onload=()=>{const im=new Image();im.onerror=()=>{toast('Couldn’t open that image','Try a PNG or JPG file.','x');res(null)};im.onload=()=>{
  const B=280,cover=Math.max(B/im.width,B/im.height),fit=Math.min(B/im.width,B/im.height);let z=1,ox=0,oy=0,done=false;
  modal(`<h2>Adjust your logo</h2><p class="hint">Drag to move it. Zoom in or out so it sits nicely in the frame.</p>
    <div class="crop"><canvas id="cropC" width="560" height="560" aria-label="Logo preview"></canvas><span class="cropring" aria-hidden="true"></span></div>
    <div class="cropz"><button type="button" class="uib" data-act="cz:-" aria-label="Zoom out">−</button><input id="cropZ" type="range" min="${(fit/cover*.8).toFixed(3)}" max="4" step="0.01" value="1" aria-label="Zoom"><button type="button" class="uib" data-act="cz:+" aria-label="Zoom in">+</button></div>
    <div class="acts" style="margin-top:14px"><button class="btn soft" data-act="cropfit">Fit whole logo</button><button class="btn" data-act="cropok">Use this logo</button></div>`,'cropbox');
  const cv=$('#cropC'),x=cv.getContext('2d'),zi=$('#cropZ');
  const draw=(ctx,S2)=>{const k=S2/B,s2=cover*z*k,w=im.width*s2,h=im.height*s2;ctx.clearRect(0,0,S2,S2);ctx.drawImage(im,(S2-w)/2+ox*k,(S2-h)/2+oy*k,w,h)};
  const paint=()=>{x.fillStyle='#fff';x.fillRect(0,0,560,560);draw(x,560)};
  const clamp=()=>{const s2=cover*z,w=im.width*s2,h=im.height*s2,mx=Math.max(0,(w-B)/2)+B*.35,my=Math.max(0,(h-B)/2)+B*.35;ox=Math.max(-mx,Math.min(mx,ox));oy=Math.max(-my,Math.min(my,oy))};
  paint();let drag=null;
  cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,ox,oy};cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{if(!drag)return;const sc=B/cv.getBoundingClientRect().width;ox=drag.ox+(e.clientX-drag.x)*sc;oy=drag.oy+(e.clientY-drag.y)*sc;clamp();paint()});
  cv.addEventListener('pointerup',()=>{drag=null});cv.addEventListener('pointercancel',()=>{drag=null});
  cv.addEventListener('wheel',e=>{e.preventDefault();z=Math.max(+zi.min,Math.min(4,z*(e.deltaY<0?1.08:.93)));zi.value=z;clamp();paint()},{passive:false});
  zi.addEventListener('input',()=>{z=+zi.value;clamp();paint()});
  window.__crop={zoom:d=>{z=Math.max(+zi.min,Math.min(4,z*(d>0?1.15:.87)));zi.value=z;clamp();paint()},fit:()=>{z=fit/cover;ox=oy=0;zi.value=z;paint()},ok:()=>{const o=document.createElement('canvas');o.width=o.height=320;draw(o.getContext('2d'),320);done=true;window.__crop=null;closeModal();res({url:o.toDataURL('image/png'),c:o})}};
  window.__onClose=()=>{window.__crop=null;if(!done)res(null)};
 };im.src=r.result};r.readAsDataURL(file)})}
function readImg(file,max,type,q){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*s));c.height=Math.max(1,Math.round(im.height*s));c.getContext('2d').drawImage(im,0,0,c.width,c.height);res({url:c.toDataURL(type,q),c})};im.onerror=rej;im.src=r.result};r.onerror=rej;r.readAsDataURL(file)})}
function extract(src){
  const t=document.createElement('canvas');t.width=t.height=48;const x=t.getContext('2d');x.drawImage(src,0,0,48,48);
  const d=x.getImageData(0,0,48,48).data,m=new Map();
  for(let i=0;i<d.length;i+=4){if(d[i+3]<140)continue;const r=d[i],g=d[i+1],b=d[i+2],mx=Math.max(r,g,b)/255,mn=Math.min(r,g,b)/255,l=(mx+mn)/2,s=mx===mn?0:(l>.5?(mx-mn)/(2-mx-mn):(mx-mn)/(mx+mn));
    if(l>.94||l<.06)continue;const k=(r>>5)+'-'+(g>>5)+'-'+(b>>5),e=m.get(k)||{w:0,r:0,g:0,b:0,n:0};e.w+=.25+s*1.6;e.r+=r;e.g+=g;e.b+=b;e.n++;m.set(k,e)}
  const out=[];[...m.values()].sort((a,b)=>b.w-a.w).forEach(e=>{const c=[e.r/e.n,e.g/e.n,e.b/e.n];if(out.length<5&&out.every(o=>{const p=hex2(o);return Math.hypot(p[0]-c[0],p[1]-c[1],p[2]-c[2])>58}))out.push(toHex(c))});
  return out;
}

/* ---------- theme ---------- */
const uiBtn=()=>`<button class="uib" data-act="ui" aria-label="Switch to ${S.ui==='dark'?'light':'dark'} theme" title="Switch to ${S.ui==='dark'?'light':'dark'} theme">${I(S.ui==='dark'?'sun':'moon')}</button>`;
const langBtn=()=>`<button class="uib lng" data-act="lang:${S.lang==='ta'?'en':'ta'}" aria-label="${S.lang==='ta'?'View in English':'தமிழில் பார்க்க'}" title="${S.lang==='ta'?'English':'தமிழ்'}">${S.lang==='ta'?'EN':'த'}</button>`;
function applyUI(){document.documentElement.dataset.ui=S.ui;$$('.uislot').forEach(e=>e.innerHTML=langBtn()+uiBtn())}

/* ---------- screens ---------- */
const SCREENS=['landing','signup','welcome','wizard','live','dash','quick'];
const PAGE=document.body.dataset.page||'static';
const URLS={quick:'quick',landing:'',signup:'signup',welcome:'welcome',wizard:'builder',live:'published',dash:'dashboard'};
const ROOT=location.href.replace(/[#?].*$/,'').replace(/[^\/]*$/,'');
/* clean address bar: /builder.html -> /builder (GitHub Pages serves both) */
if(/\.html$/.test(location.pathname)){try{history.replaceState(history.state,'',location.pathname.replace(/index\.html$/,'').replace(/\.html$/,'')+location.search+location.hash)}catch(e){}}
function show(){
  SCREENS.forEach(s=>{const e=$('#s-'+s);if(e)e.hidden=S.screen!==s});
  if(S.screen!=='wizard'&&MAP){MAP.remove();MAP=null;MK=null}
  const r={landing:rLanding,signup:rSignup,welcome:rWelcome,wizard:rWizard,live:rLive,dash:rDash,quick:rQuick}[S.screen];
  if(r&&$('#s-'+S.screen))r();
  {const m=$('#addonsMount');if(m)m.innerHTML=addonsHTML('page')}
  applyUI();
  const db=$('#demoBtn');if(db){let on=false;try{const q=new URLSearchParams(location.search);if(q.has('demo'))localStorage.setItem('wfb-demoui',q.get('demo')==='off'?'':'1');on=!!localStorage.getItem('wfb-demoui')}catch(e){}
    if(!on)db.remove();else{db.innerHTML=I('sliders')+'<span>Demo</span>';db.setAttribute('aria-label','Demo controls')}}
  save();
}
function go(s,flash){if(flash)S.flash=flash;closeModal();endTour();S.screen=s;if(s===PAGE){show();scrollTo(0,0);return}save();location.href=ROOT+URLS[s]}

/* landing */
function rLanding(){
  $$('.icslot').forEach(e=>{e.innerHTML=I(e.dataset.i)});
  $('#heroPhone').innerHTML=phoneHTML(SAMPLE,{intro:true});
  $('#feats').innerHTML=[['wa','One-tap WhatsApp','Orders and bookings land straight in your WhatsApp. No commission.'],['star','Your review wall','Customers leave a review from a link or table QR. You approve what shows.'],['chart','See who taps','Visits and taps on WhatsApp, Call and Maps, day by day.'],['film','Cinematic intro','Premium pages open with a full-screen, movie-style intro and your photo or video behind everything.']].map(([i,h,p])=>`<div class="feat"><div class="ic">${I(i)}</div><h3>${h}</h3><p>${p}</p></div>`).join('');
  const li=a=>a.map(t=>`<li>${I('check')}${t}</li>`).join('');
  $('#prices').innerHTML=`<div class="price"><b>Basic</b><div class="amt">₹99<small> / month</small></div><div class="yr">or ₹999 a year · save ₹189</div><ul>${li(TIERF.basic)}</ul><button class="btn ghost" data-act="go:signup">Start 7-day trial</button></div>
  <div class="price hot"><b>Premium · most popular</b><div class="amt">₹199<small> / month</small></div><div class="yr">or ₹1,999 a year · save ₹389</div><ul>${li(TIERF.premium)}</ul><button class="btn" data-act="go:signup">Start 7-day trial</button></div>`;
}

/* signup */
function rSignup(){
  const c=$('#authCard'),L=S.authMode==='login',N=OTPN(),C=WFB.config;
  if(!S.otp){
    c.innerHTML=`<div style="width:34px">${MARK}</div><h2>${S.quickPending&&!L?'Last step: save your card':L?'Welcome back':'Create your page'}</h2><p class="hint">${S.quickPending&&!L?'Your card is ready. Sign in so you can edit it anytime. 7 days free, no card needed.':L?'Log in to manage your page.':'7 days free. No card needed.'}</p>
    ${C.GOOGLE_LOGIN!==false?`<div style="margin-top:22px"><button class="gbtn" data-act="google">${G}Continue with Google</button></div><div class="or">or use email</div>`:'<div style="height:18px"></div>'}
    <form id="emailForm" style="display:grid;gap:12px" novalidate>
      ${L?'':`<label class="f">Your name<input id="su-name" data-k="user.name" autocomplete="name" placeholder="e.g. Priya" value="${esc(S.user.name)}" maxlength="40"></label>${fe('su-name')}`}
      <label class="f">Email<input id="su-email" data-k="user.email" type="email" autocomplete="email" inputmode="email" placeholder="you@gmail.com" value="${esc(S.user.email)}"></label>${fe('su-email')}
      <div class="err" id="su-err"></div>
      <button class="btn wide" type="submit">${L?'Send login code':'Continue'} ${I('arrow')}</button>
    </form>
    <p class="note" style="text-align:center;margin-top:14px">${L?`New here? <button class="link" data-act="authmode:signup" style="padding:0">Create a page</button>`:`Already have a page? <button class="link" data-act="authmode:login" style="padding:0">Log in</button>`}</p>
    ${L?'':`<div class="perks"><span>${I('check')}Ready in 3 minutes</span><span>${I('check')}Cancel anytime</span><span>${I('check')}Tamil and English help</span></div>`}
    ${WFB.live?'':`<p class="modechip">${I('sliders')}Demo mode · login, payments and messages are simulated in this browser</p>`}
    <p class="note" style="text-align:center;margin-top:10px;font-size:12px">By continuing you agree to our <a href="terms">Terms</a> and <a href="privacy">Privacy Policy</a>.</p>`;
  }else{
    c.innerHTML=`<button class="link" data-act="otp-back" style="padding-left:0;text-decoration:none;display:inline-flex;gap:6px;align-items:center">${I('back')} Back</button><h2>Check your email</h2><p class="hint">We sent a ${N}-digit code to <b style="color:var(--ink)">${esc(S.user.email)}</b></p>
    <form id="otpForm" novalidate><div class="otp otp${N}">${Array.from({length:N},(_,i)=>`<input id="otp${i}" inputmode="numeric" maxlength="${i?1:N}" autocomplete="${i?'off':'one-time-code'}" aria-label="Digit ${i+1}">`).join('')}</div>
    ${WFB.live?'<p class="note">Didn’t get it? Check spam or promotions.</p>':`<p class="note">Demo mode: your code is <b style="color:var(--ink)" id="demoCode">${esc(S.demoCode||'')}</b> · <button class="link" data-act="outbox" style="padding:0">open demo inbox</button></p>`}<div class="err" id="otp-err"></div>
    <button class="btn wide" type="submit" style="margin-top:14px">Verify and continue</button></form>
    <button class="link" data-act="resend">Resend code</button>`;
    setTimeout(()=>$('#otp0')?.focus(),50);
  }
}
const OTPN=()=>Math.max(4,Math.min(8,+(WFB.config.OTP_LENGTH||6)));
/* welcome */
function rWelcome(){
  const nm=S.user.name.trim().split(' ')[0];
  $('#welBody').innerHTML=`<div class="welh">${uiBtn()}</div><h1>${nm&&!S.askName?`Hi ${esc(nm)}, let's`:'Let’s'} build your page.</h1><p class="hint" style="margin-top:10px;font-size:17px">Two quick questions so we can set things up for you.</p>
  ${S.askName?`<h2>What should we call you?</h2><input id="wel-name" data-k="user.name" value="${esc(S.user.name)}" placeholder="Your first name" autocomplete="given-name" maxlength="40">${fe('wel-name')}`:''}
  <h2>What do you do?</h2><div class="chips" role="radiogroup">${CATS.map(c=>`<button class="chip${S.cat===c.id?' on':''}" data-act="cat:${c.id}" role="radio" aria-checked="${S.cat===c.id}">${I(c.i)}${c.n}</button>`).join('')}</div><div class="err" id="wel-err" style="margin-top:10px"></div>
  <h2>What do you want most?</h2><div class="radios" role="radiogroup">${GOALS.map(([id,t,s])=>`<button class="radio${S.goal===id?' on':''}" data-act="goal:${id}" role="radio" aria-checked="${S.goal===id}"><span class="rd"></span><span>${t}<small>${s}</small></span></button>`).join('')}</div>
  <div class="fixbar"><button class="link" data-act="wel-skip">Skip for now</button><span class="grow"></span><button class="btn" data-act="wel-next">Continue ${I('arrow')}</button></div>`;
  if(S.askName&&S.touched['wel-name'])showErr('wel-name');
}

/* wizard */
const STEPIDS=[['f-name','f-mlink'],[],LKEYS.flatMap(k=>['l-'+k,'lb-'+k]).concat(['lb-maps']),[],['p-dom'],[]];
function rWizard(){
  if(S.screen==='dash')return designRefresh();
  if(MAP){MAP.remove();MAP=null;MK=null}
  const h=$('#wzHead');
  h.innerHTML=`<div class="row"><button class="brand" data-act="${S.editing?'dash':'go:landing'}" aria-label="Exit">${MARK}<span class="stepnum">${S.editing?'Editing your page':'Step '+(S.step+1)+' of 6 · '+STEPS[S.step]}</span></button><div class="rt">${uiBtn()}${S.editing?`<button class="btn sm soft" data-act="save-edit">Done</button>`:`<button class="link deskil" data-act="sample">Use a sample</button>`}<button class="hpv" id="hpvBtn" data-act="preview" aria-label="Preview your card"></button></div></div>
  <div class="prog">${STEPS.map((s,i)=>{const can=S.editing||i<=S.maxStep;return `<button class="${i<S.step?'done':i===S.step?'cur':''}${can?' can':''}" ${can?`data-act="step:${i}"`:'tabindex="-1"'} aria-label="Step ${i+1}: ${s}"><i></i><span>${s}</span></button>`}).join('')}</div>`;
  $('#wzForm').innerHTML=stepHTML()+`<div class="fixbar">${S.step>0?`<button class="btn ghost" data-act="back">${I('back')}<span>Back</span></button>`:''}<span class="grow"></span><button class="btn" data-act="next">${S.step===5?(S.editing?'Save changes':'Publish my page'):'Continue'} ${I(S.step===5?'spark':'arrow')}</button></div>`;
  preview();slugMsg();
  STEPIDS[S.step].forEach(id=>{if(S.touched[id])showErr(id)});
  if(S.step===0&&S.loc.mode==='map')setTimeout(initMap,30);
}
function stepHTML(){
  const c=cat();
  if(S.step===0){
    const lm=S.loc.mode;
    return `<div><h2>About your business</h2><p class="hint" style="margin-top:8px">This is how customers will find and remember you.</p>${S.editing?'':`<button class="link mobil smpl" data-act="sample">${I('spark')}No details yet? Fill a sample</button>`}</div>
  <label class="f">Business name<input id="f-name" data-k="biz.name" value="${esc(S.biz.name)}" placeholder="e.g. WallForBizz" autocomplete="organization" maxlength="40"></label>${fe('f-name')}
  <label class="f">Your link<div class="slug"><span>wallforbizz.com/</span><input id="f-slug" data-k="biz.slug" value="${esc(S.biz.slug)}" placeholder="yourname" autocapitalize="off" spellcheck="false" maxlength="30"></div></label><div id="slugmsg" aria-live="polite"></div>
  <div class="f"><label for="f-tag"><span>One line about you <span class="opt">type your own or let AI write it</span></span></label><div class="aiw"><input id="f-tag" data-k="biz.tagline" value="${esc(S.biz.tagline)}" placeholder="${esc(c.tag)}" maxlength="60"><button type="button" class="aib" data-act="ai" aria-label="Write with AI" title="Write with AI">${I('spark')}</button></div><div id="aibox"></div></div>
  <div class="f"><span>Location <span class="opt">optional</span></span>
    <div class="seg full" role="tablist"><button class="${lm==='type'?'on':''}" data-act="locm:type" role="tab" aria-selected="${lm==='type'}">${I('type')}Type address</button><button class="${lm==='map'?'on':''}" data-act="locm:map" role="tab" aria-selected="${lm==='map'}">${I('map')}Pick on map</button></div>
    ${lm==='type'?`<input id="f-addr" data-k="loc.address" value="${esc(S.loc.address)}" placeholder="Shop no, street, area, city" maxlength="120" autocomplete="street-address">
    <input id="f-mlink" data-k="loc.link" value="${esc(S.loc.lat!=null?'':S.loc.link)}" placeholder="Google Maps link (optional) · maps.app.goo.gl/…" autocapitalize="off" spellcheck="false">${fe('f-mlink')}`:
    `<div class="mapbox"><div class="msearch"><input id="m-q" placeholder="Search a street, area or landmark" autocomplete="off"><button class="btn sm soft" data-act="msearch" aria-label="Search">${I('search')}</button></div><div id="map"></div>
    <div class="mrow"><button class="btn sm soft" data-act="mgeo">${I('target')}Use my location</button><small id="mstat">${S.loc.lat!=null?'Pin set. Drag it to adjust.':'Tap the map to drop your pin.'}</small></div>
    <input id="f-addr2" data-k="loc.address" value="${esc(S.loc.address)}" placeholder="Address (fills in from the pin, edit if needed)" maxlength="120"></div>`}
  </div>
  <div class="tip">${I('spark')}<span>Short links are easier to say out loud and type. Your name is enough.</span></div>`;
  }
  if(S.step===1){
    const pal=S.palette.length?S.palette:SWATCH;
    return `<div><h2>Add your logo</h2><p class="hint" style="margin-top:8px">We’ll pick your page colours from it.</p></div>
    <label class="drop"><span class="thumb">${S.logo?`<img src="${S.logo}" alt="Your logo">`:I('img')}</span><span><b>${S.logo?'Change logo':'Upload your logo'}</b><small>PNG or JPG · square works best</small></span><input id="f-logo" type="file" accept="image/png,image/jpeg,image/webp" hidden></label>
    ${S.logo?`<button class="link" data-act="logo-rm" style="justify-self:start">Remove logo</button>`:`<p class="note">No logo yet? No problem. We’ll show your initials in your colour.</p>`}
    <div class="f">${S.palette.length?'Colours from your logo':'Pick a colour'}<div class="sw">${pal.map(h=>`<button class="swb${S.colors.accent.toLowerCase()===h.toLowerCase()?' on':''}" style="background:${h}" data-act="sw:${h}" aria-label="Colour ${h}"></button>`).join('')}<label class="swc" title="Pick your own">${I('plus')}<input id="f-color" type="color" data-k="colors.accent" value="${S.colors.accent}" aria-label="Pick your own colour"></label></div></div>
    <div class="tip">${I('spark')}<span>${S.palette.length?'We picked the strongest colour from your logo. Tap another to try it.':'Upload a logo and we’ll match your colours automatically.'}</span></div>`;
  }
  if(S.step===2){
    const keys=[...c.links,...(c.links.includes('other')?[]:['other'])],n=filled();
    const row=k=>{const L=LINKS[k],v=S.links[k],mob=L.v==='mob';
      return `<div class="lr${has(v)?' fill':''}" id="row-${k}"><span class="li">${I(L.i)}</span>
      <div class="lab">${I('pen')}<input id="lb-${k}" data-k="labels.${k}" value="${esc(label(S,k))}" placeholder="${esc(defLabel(S,k))}" maxlength="30" aria-label="Button name for ${esc(L.n||c.menu)}"></div>
      <div class="val">${mob?phoneField('l-'+k,k,v,L.ph,`aria-label="${esc(L.n)} number"`):`<input id="l-${k}" data-k="links.${k}" type="${L.v==='email'?'email':'text'}" inputmode="${L.v==='email'?'email':L.v==='url'?'url':'text'}" value="${esc(v)}" placeholder="${esc(L.ph)}" autocapitalize="off" spellcheck="false" aria-label="${esc(L.n||c.menu)}">`}</div>
      ${fe('l-'+k)}${fe('lb-'+k)}</div>`};
    const locRow=`<div class="lr${hasLoc(S)?' fill':''}"><span class="li">${I('pin')}</span><div class="lab">${I('pen')}<input id="lb-maps" data-k="labels.maps" value="${esc(label(S,'maps'))}" placeholder="Directions" maxlength="30" aria-label="Button name for directions"></div><div class="val"><div class="ro"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${hasLoc(S)?esc(S.loc.address||'Pin on map'):'No location yet'}</span><button class="btn sm soft" data-act="step:0">${hasLoc(S)?'Change':'Add'}</button></div></div>${fe('lb-maps')}</div>`;
    const card=k=>{const on=has(S.links[k]),nm=has(S.labels&&S.labels[k])?S.labels[k]:(k==='whatsapp'?'WhatsApp':k==='phone'?'Call':k==='menu'?c.menu:(LINKS[k].n||k));return `<button type="button" class="qkln${on?' on':''}" data-act="qkln:${k}" id="row-${k}"><i>${I(LINKS[k].i)}</i><b>${esc(nm)}</b>${on?`<span class="qkok" aria-label="Added">${I('check')}</span>`:''}</button>`};
    const mapCard=`<button type="button" class="qkln${hasLoc(S)?' on':''}" data-act="step:0"><i>${I('pin')}</i><b>${esc(label(S,'maps'))}</b>${hasLoc(S)?`<span class="qkok" aria-label="Added">${I('check')}</span>`:''}</button>`;
    return `<div><h2>Add your links</h2><p class="hint" style="margin-top:8px">Tap a card to add a link. You can rename any button, like “Email” to “Gmail”.</p></div>
    <div><div class="count" id="lcount"><span>${n} of ${keys.length} added</span><span>${n>=3?'Looking great':'Add at least 3'}</span></div><div class="meter"><i style="width:${Math.min(100,n/keys.length*100)}%"></i></div></div>
    <div class="qklinks bld">${['whatsapp','phone',...keys.filter(k=>k!=='whatsapp'&&k!=='phone')].map(card).join('')}${mapCard}</div><div class="err" id="links-err"></div>
    <div class="tog"><span>Show opening hours</span><button class="sw2" role="switch" aria-checked="${S.hours.on}" data-act="hours" aria-label="Show opening hours"></button></div>
    ${S.hours.on?`<div class="hrs"><label class="f">Opens<input id="h-open" type="time" data-k="hours.open" value="${S.hours.open}"></label><label class="f">Closes<input id="h-close" type="time" data-k="hours.close" value="${S.hours.close}"></label></div>`:''}
    <div class="tip">${I('spark')}<span>${esc(c.tip)}</span></div>`;
  }
  if(S.step===3){
    const vis=visKeys(S),f=fitFor(S),bigs=vis.filter(k=>sizeOf(S,k,vis)==='big'),dn=Math.min(f.n,Math.max(0,bigs.length-1)),dem=bigs.slice(bigs.length-dn);
    const card=(k,big)=>`<div class="dcard${big?' big':''}" data-key="${k}" tabindex="0" role="listitem" aria-label="${esc(label(S,k))}, ${big?'big button':'icon'}. Drag to move."><span class="grip" aria-hidden="true">${I('grip')}</span><span class="li">${I(iconOf(k))}</span><b>${esc(label(S,k))}</b><button type="button" class="dsz" data-act="sz:${k}:${big?'icon':'big'}" aria-label="${big?'Make '+esc(label(S,k))+' an icon':'Make '+esc(label(S,k))+' a big button'}">${big?I('down'):I('up')}<span>${big?'Make icon':'Make big'}</span></button></div>`;
    const bk=vis.filter(k=>sizeOf(S,k,vis)==='big'),ik=vis.filter(k=>sizeOf(S,k,vis)!=='big');
    return `<div><h2>Arrange your page</h2><p class="hint" style="margin-top:8px"><span class="deski">Drag cards to change the order, or drag a card between <b>Big buttons</b> and <b>Icons</b>. The first big button is your main one.</span><span class="mobi">Hold and drag to reorder. Tap the arrow to switch between a big button and an icon.</span></p></div>
    ${vis.length?`<div class="dzone" data-zone="big" role="list" aria-label="Big buttons"><p class="dzt">Big buttons<span class="mobi"> · first is your main</span></p>${bk.map(k=>card(k,true)).join('')||'<p class="dze">Drag a card here to make it a big button</p>'}</div>
    <div class="dzone ic" data-zone="icon" role="list" aria-label="Icons"><p class="dzt">Icons</p>${ik.map(k=>card(k,false)).join('')||'<p class="dze">Drag a card here to make it an icon</p>'}</div>
    <button class="link" data-act="ord-reset" style="justify-self:start">Reset to suggested</button>`:`<div class="box empty"><span class="eic">${I('menu')}</span><h3>No buttons yet</h3><p>Add your links first, then arrange them here.</p><button class="btn sm" data-act="step:2">Add links</button></div>`}
    <div class="tip deskb">${I('spark')}<span>Make your top 2 or 3 actions big, like ${esc(cat().wa)} and Directions. Icons work well for Instagram, YouTube, email and UPI.</span></div>`;
  }
  if(S.step===4){
    const a=S.colors.accent,ao=onC(a),P=S.prem,locked=S.plan&&S.tier==='basic';
    const tv={night:[mix(a,'#0e0612',.15),a,'#fff6ea'],cream:['#fbf4e8',a,'#2a1420'],bold:[a,ao,ao],minimal:['#ffffff',a,'#16121a']};
    return `<div><h2>Choose your look</h2><p class="hint" style="margin-top:8px">You can change this anytime.</p></div>
    <div class="f">Theme<div class="opts four">${THEMES.map(([id,n])=>`<button class="opt2${S.look.theme===id?' on':''}" data-act="theme:${id}"><span class="mini" style="background:${tv[id][0]};--mb:${tv[id][1]};--mt:${tv[id][2]}"></span>${n}</button>`).join('')}</div></div>
    <div class="f">Cover photo<label class="drop"><span class="thumb wide">${S.look.bg?`<img src="${S.look.bg}" alt="Cover photo">`:I('img')}</span><span><b>${S.look.bg?'Change cover':'Upload a cover photo'}</b><small>Shows at the top of your page</small></span><input id="f-bg" type="file" accept="image/png,image/jpeg,image/webp" hidden></label>
    ${S.look.bg?`<button class="link" data-act="bg-rm" style="justify-self:start">Remove cover</button>`:''}</div>
    <div class="f">Or a pattern<div class="pats">${[0,1,2,3].map(p=>`<button class="patb pg-hero p${p}${!S.look.bg&&S.look.pat===p?' on':''}" style="--a:${a};--a2:${mix(a,'#000000',.62)}" data-act="pat:${p}" aria-label="Pattern ${p+1}"></button>`).join('')}</div></div>
    <div class="f">Font<div class="opts three">${FONTS.map(([id,n,f])=>`<button class="opt2${S.look.font===id?' on':''}" data-act="font:${id}"><span class="aa" style="font-family:${f},sans-serif">Aa</span>${n}</button>`).join('')}</div></div>
    <div class="prem"><div class="premh">${I('crown')}<b>Premium features</b><span class="ptag">${locked?'Not on your plan':S.plan?'On your plan':'Free in your trial'}</span></div>
      <p class="note" style="margin-top:-8px">${locked?'Upgrade to Premium to show these on your page.':'Included while you try WallForBizz. Keep them with Premium for ₹199/month.'}</p>
      <div class="f">Page background<div class="seg full">${[['none','None','x'],['photo','Photo','img'],['video','Video','video']].map(([v,n,i])=>`<button class="${P.bg===v?'on':''}" data-act="pbg:${v}">${I(i)}${n}</button>`).join('')}</div>
      ${P.bg==='photo'?`<label class="drop"><span class="thumb wide">${P.photo?`<img src="${P.photo}" alt="">`:I('img')}</span><span><b>${P.photo?'Change photo':'Upload a background photo'}</b><small>Fills the whole page behind your buttons</small></span><input id="p-photo" type="file" accept="image/png,image/jpeg,image/webp" hidden></label>`:''}
      ${P.bg==='video'?`<label class="drop"><span class="thumb wide">${P.video?`<video src="${P.video}" muted autoplay loop playsinline></video>`:I('video')}</span><span><b>${P.video?'Change video':'Upload a background video'}</b><small>MP4 or WebM, under 20 MB. Plays silently on loop</small></span><input id="p-video" type="file" accept="video/mp4,video/webm" hidden></label><p class="note">Demo: the video stays until you reload the page.</p>`:''}</div>
      <div class="tog"><span>Cinematic intro<small>A full-screen movie-style intro with your logo, name and drawings for your business. Plays when someone opens your page.</small></span><button class="sw2" role="switch" aria-checked="${P.intro}" data-act="ptog:intro" aria-label="Cinematic intro"></button></div>
      ${P.intro?`<div class="f"><span>Intro drawing</span><div class="scn">${Object.entries(SCENES).map(([id,v])=>`<button class="${(P.scene||S.cat||'cafe')===id?'on':''}" data-act="scene:${id}">${I(v.i)}${v.n}</button>`).join('')}</div></div>
      <label class="f"><span>Your domain <span class="opt">optional · shown in the intro</span></span><input id="p-dom" data-k="prem.domain" value="${esc(P.domain)}" placeholder="${esc(url())}" autocapitalize="off" spellcheck="false" maxlength="60"></label>${fe('p-dom')}
      <div class="f"><span>Transition into your page</span><div class="scn">${TRANS.map(([id,n])=>`<button class="${transOf(P.trans)===id?'on':''}" data-act="trans:${id}">${n}</button>`).join('')}</div></div>
      <div class="f"><span>Intro length</span><div class="scn">${IDUR.map(([id,n,t])=>`<button class="${((P.idur||'short')===id)?'on':''}" data-act="idur:${id}">${n} <small style="opacity:.7">· ${t}</small></button>`).join('')}</div></div>
      <button class="btn sm soft" data-act="replay" style="justify-self:start">${I('refresh')}Play intro in preview</button>`:''}
      <label class="f">Offer banner <input id="p-offer" data-k="prem.offer" value="${esc(P.offer)}" placeholder="Today’s special: Ghee roast dosa ₹90" maxlength="60"></label>
      <div class="tog"><span>Shiny main button<small>A soft shine moves across your WhatsApp button</small></span><button class="sw2" role="switch" aria-checked="${P.shine}" data-act="ptog:shine" aria-label="Shiny main button"></button></div>
      ${locked?`<button class="btn gold" data-act="upgrade">${I('crown')}Upgrade to Premium · ₹199/month</button>`:''}
    </div>`;
  }
  const n=filled(),th=THEMES.find(t=>t[0]===S.look.theme)[1],P=S.prem,pf=[P.bg!=='none'&&(P.photo||P.video)?'background '+P.bg:'',P.intro?'cinematic intro':'',has(P.offer)?'offer':'',P.shine?'shine':''].filter(Boolean),vk=visKeys(S),fz=fitFor(S),nb=Math.max(0,vk.filter(k=>sizeOf(S,k,vk)==='big').length-fz.n);
  return `<div><h2>${S.editing?'Review changes':'Ready to go live?'}</h2><p class="hint" style="margin-top:8px">${S.editing?'Your changes go live as soon as you save.':'Check the preview, then publish. You can edit anything later.'}</p></div>
  <div class="sum"><div><span>Link</span><b>${esc(url())}</b></div><div><span>Logo</span><b>${S.logo?'Uploaded':'Initials'} ${I('check')}</b></div><div><span>Buttons</span><b>${n+(hasLoc(S)?1:0)} ${I('check')}</b></div><div><span>Location</span><b>${hasLoc(S)?esc(shortAddr(S.loc.address)||'Pin on map'):'Not added'}</b></div><div><span>Layout</span><b>${nb} big · ${vk.length-nb} icons · one screen ${I('check')}</b></div><div><span>Look</span><b>${th}${S.look.bg?' · cover':''} ${I('check')}</b></div><div><span>Premium</span><b>${pf.length?esc(pf.join(', ')):'None used'}</b></div></div>
  ${S.editing?'':`<div class="tip">${I('gift')}<span>Your <b>7-day free trial</b> starts when you publish, with every Premium feature. No card needed.</span></div>`}`;
}
function slugMsg(){
  const m=$('#slugmsg');if(!m)return;const s=S.biz.slug;
  m.className='';m.textContent='';
  if(!s){if(S.touched['f-slug']){m.className='err';m.textContent='Choose a name for your link.'}return}
  if(s.length<3){m.className='err';m.textContent='Use at least 3 letters or numbers.'}
  else if(TAKEN.includes(s)){m.className='err';m.textContent=`“${s}” is taken. Try ${s}${shortAddr(S.loc.address).split(/[ ,]/)[0].toLowerCase().replace(/[^a-z]/g,'')||'cbe'}?`}
  else{m.className='okc';m.textContent='✓ '+url()+' is available'}
}
function preview(intro){
  const sg=$('#wzPvSeg');if(sg){sg.innerHTML=pvToggle();const web=S.pv==='web',ph=$('#wzPhone'),ww=$('#wzWeb');if(ph)ph.hidden=web;if(ww)ww.hidden=!web;$('.wzpv')?.classList.toggle('web',web);if(web){ph&&(ph.innerHTML='');ww.innerHTML=webHTML(S,{edit:true,intro});fitWeb();return}}
  const p=$('#wzPhone');if(p)p.innerHTML=phoneHTML(S,{edit:true,intro});
  const w=$('#wzWeb');if(w&&!w.hidden){w.innerHTML=webHTML(S,{edit:true,intro});fitWeb()}
  const th=`<span class="pvthumb" style="background:${S.colors.accent};color:${onC(S.colors.accent)}">${S.logo?`<img src="${S.logo}" alt="" style="width:100%;height:100%;object-fit:contain;background:#fff">`:esc(initials(S.biz.name))}</span>`,hb=$('#hpvBtn');if(hb){hb.innerHTML=th+'<span>Preview</span>';hb.style.background=S.colors.accent;hb.style.color=onC(S.colors.accent);hb.style.borderColor='transparent'}
  const b=$('#pvBtn');if(b)b.innerHTML=`<span class="pvthumb" style="background:${S.colors.accent};color:${onC(S.colors.accent)}">${S.logo?`<img src="${S.logo}" alt="" style="width:100%;height:100%;object-fit:contain;background:#fff">`:esc(initials(S.biz.name))}</span>Preview`;
}
function validStep(){
  if(S.step===0){const ok=validateAll(['f-name',...(S.loc.mode==='type'?['f-mlink']:[])]);S.touched['f-slug']=1;slugMsg();const s=S.biz.slug;const sok=s.length>=3&&!TAKEN.includes(s);if(ok&&!sok)$('#f-slug').focus();return ok&&sok}
  if(S.step===2){
    const bad=LKEYS.find(k=>has(S.links[k])&&VAL[LINKS[k].v](S.links[k]));if(bad){qkLnOpen(bad);setTimeout(()=>{const x=$('#fe-q-l-'+bad);if(x)x.textContent=VAL[LINKS[bad].v](S.links[bad])},90);return false}
    const ok=true;const e=$('#links-err');
    const any=['whatsapp','phone','email','instagram'].some(k=>has(S.links[k]));
    if(e)e.textContent=any?'':'Add at least one way to reach you: WhatsApp, phone, email or Instagram.';
    if(ok&&!any)e.scrollIntoView({block:'center',behavior:'smooth'});
    return ok&&any;
  }
  if(S.step===4)return validateAll(['p-dom']);
  return true;
}

/* ---------- AI tagline (simulated) ---------- */
let AISET=[];
function aiGen(){
  const c=cat(),city=shortAddr(S.loc.address).split(',').pop()?.trim(),nm=S.biz.name.trim();
  let pool=c.ai.slice();if(city)pool=pool.concat(c.ai.slice(0,2).map(t=>t+' in '+city));if(nm)pool.push(`${nm}: ${c.ai[2].charAt(0).toLowerCase()+c.ai[2].slice(1)}`);
  pool=pool.filter(t=>t.length<=60&&!AISET.includes(t));
  for(let i=pool.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[pool[i],pool[j]]=[pool[j],pool[i]]}
  AISET=pool.slice(0,3);return AISET;
}
function aiShow(){
  const b=$('#aibox');if(!b)return;
  b.innerHTML=`<div class="aibox"><div class="ah">${I('spark')}Writing ideas for you…</div><div class="shim"></div><div class="shim"></div><div class="shim"></div></div>`;
  setTimeout(()=>{if(!$('#aibox'))return;const s=aiGen();
    $('#aibox').innerHTML=`<div class="aibox"><div class="ah">${I('spark')}Pick one, then edit it if you like</div>${s.map((t,i)=>`<button class="sug" data-act="aipick:${i}">${esc(t)}</button>`).join('')}<div class="af"><button class="btn sm soft" data-act="ai">${I('refresh')}More ideas</button><button class="link" data-act="aiclose">Write my own</button></div><p class="note" style="padding:0 4px">Simulated AI in this demo. The real app calls your own GPT.</p></div>`},700);
}

/* ---------- map (Leaflet + OpenStreetMap) ---------- */
let MAP=null,MK=null;
const mstat=t=>{const e=$('#mstat');if(e)e.textContent=t};
const PIN='<svg viewBox="0 0 30 40" width="30" height="40" aria-hidden="true"><path d="M15 39s13-14 13-24A13 13 0 0 0 2 15c0 10 13 24 13 24z" fill="#fc5d5c" stroke="#fff" stroke-width="2"/><circle cx="15" cy="15" r="5" fill="#fff"/></svg>';
function initMap(){
  const el=$('#map');if(!el)return;if(MAP){MAP.remove();MAP=null;MK=null}
  if(!window.L){el.innerHTML='<div class="mapfb">The map couldn’t load here. Switch to “Type address”.</div>';return}
  const hasPin=S.loc.lat!=null,c=hasPin?[S.loc.lat,S.loc.lng]:[11.0168,76.9558];
  MAP=L.map(el,{zoomControl:true}).setView(c,hasPin?16:12);
  const tl=L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(MAP);
  let te=0;tl.on('tileerror',()=>{if(!te++)mstat('Map tiles are blocked in this preview. They load on the hosted demo, or type your address.')});
  MAP.on('click',e=>setPin(e.latlng.lat,e.latlng.lng,true));
  if(hasPin)setPin(S.loc.lat,S.loc.lng,false);
  setTimeout(()=>MAP&&MAP.invalidateSize(),120);
}
function setPin(lat,lng,rev){
  if(!MAP)return;S.loc.lat=+lat.toFixed(6);S.loc.lng=+lng.toFixed(6);S.loc.link=`https://www.google.com/maps/search/?api=1&query=${S.loc.lat},${S.loc.lng}`;
  if(!MK){MK=L.marker([lat,lng],{icon:L.divIcon({className:'',html:PIN,iconSize:[30,40],iconAnchor:[15,40]}),draggable:true}).addTo(MAP);MK.on('dragend',()=>{const p=MK.getLatLng();setPin(p.lat,p.lng,true)})}else MK.setLatLng([lat,lng]);
  if(rev)reverseGeo(lat,lng);mstat('Pin set. Drag it to adjust.');preview();save();
}
const nomAddr=j=>{const a=j.address||{};const p=[a.house_number&&a.road?a.house_number+' '+a.road:a.road,a.neighbourhood||a.suburb||a.quarter,a.city||a.town||a.village||a.county].filter(Boolean);return p.length?p.join(', '):String(j.display_name||'').split(',').slice(0,3).join(',')};
function setAddr(t){S.loc.address=t;const a=$('#f-addr2');if(a)a.value=t;preview();save()}
async function reverseGeo(lat,lng){try{const r=await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&addressdetails=1&zoom=18&lat=${lat}&lon=${lng}`,{headers:{'Accept-Language':'en'}});const j=await r.json();if(j&&j.display_name)setAddr(nomAddr(j))}catch(e){mstat('Pin set. Address lookup works on the hosted demo, so type it below.')}}
async function mapSearch(){
  const q=($('#m-q')||{}).value?.trim();if(!q||!MAP)return;mstat('Searching…');
  try{const r=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=1&countrycodes=in&q=${encodeURIComponent(q)}`,{headers:{'Accept-Language':'en'}});const j=await r.json();
    if(!j.length){mstat('No place found. Try a nearby landmark.');return}
    const lat=+j[0].lat,lng=+j[0].lon;MAP.setView([lat,lng],16);setPin(lat,lng,false);setAddr(nomAddr(j[0]));
  }catch(e){mstat('Search isn’t available in this preview. It works on the hosted demo.')}
}
function myLocation(){
  if(!navigator.geolocation||!MAP){mstat('Location isn’t available on this device.');return}
  mstat('Finding you…');
  navigator.geolocation.getCurrentPosition(p=>{const {latitude:lat,longitude:lng}=p.coords;MAP.setView([lat,lng],17);setPin(lat,lng,true)},()=>mstat('Location permission was blocked. Search or tap the map instead.'),{enableHighAccuracy:true,timeout:10000});
}

/* live */
function rLive(){
  const u=url(),wa='https://wa.me/?text='+encodeURIComponent(`Check out ${S.biz.name}: https://${u}`);
  $('#liveBody').innerHTML=`<div><span class="badge-ok">${I('check')}Published</span><h1>Your page is live.</h1><p class="hint" style="font-size:18px;margin-top:12px">Share it everywhere your customers are. Your 7-day free trial has started.</p>
  <div class="urlbox"><b data-live-text>Making your link…</b><button class="btn sm" data-act="copy">${I('copy')}Copy</button></div>
  ${WFB.live?'':`<p class="note" style="margin:-6px 0 14px">Demo link: it carries your whole page so it opens on any phone. In live mode it will be <b>${esc(u)}</b>.</p>`}
  <div class="ogcard" id="ogCard" hidden><img alt="Link preview"><div><b>${esc(S.biz.name)}</b><small>${esc(S.biz.tagline||'')}</small><span>${esc(u)}</span></div></div>
  <div class="shares"><a href="${wa}" target="_blank" rel="noopener" data-wa-share>${I('wa')}WhatsApp</a><a href="#" target="_blank" rel="noopener" data-live-href>${I('eye')}Open page</a><button data-act="qr">${I('qr')}QR code</button></div>
  <div class="next soft">${I('ig')}<div><b>Next: add it to your Instagram bio</b><p>Takes 30 seconds.</p></div><button class="btn sm ghost" data-act="insta">Show me</button></div>
  <button class="btn wide ghost" data-act="dash" style="margin-top:14px">Go to dashboard ${I('arrow')}</button></div>
  <div class="livepv"><div class="phone">${phoneHTML(S,{intro:true})}</div></div>`;
  fillLive();
  WFB.pages.mine().then(p=>{const c=$('#ogCard');if(p&&p.og_image&&c){c.querySelector('img').src=p.og_image;c.hidden=false}}).catch(()=>{});
  if(S.party){S.party=false;save();setTimeout(confetti,300)}
}

/* dashboard */
const NAV=[['home','Home','home'],['card','My card','edit'],['stats','Stats','chart'],['reviews','Reviews','star'],['share','Share','share']];
const tabFix=t=>t==='edit'||t==='design'?'card':t;
function checks(){
  return [['page','Create your page',true,null],['logo','Add your logo',!!S.logo,'edit:1'],['links','Add 3 or more links',filled()>=3,'edit:2'],['loc','Add your location',hasLoc(S),'edit:0'],['insta','Put your link in your Instagram bio',S.check.insta,'insta'],['review','Get your first review',S.reviews.some(r=>r.ok),'tab:reviews'],['stats','Check your stats',S.check.stats,'tab:stats']];
}
function rewardCheck(){if(checks().every(c=>c[2])&&!S.bonus&&!S.plan){S.bonus=true;WFB.profile.claimBonus().catch(()=>{});setTimeout(()=>{confetti();toast('3 extra trial days added','You finished getting started. Nice work.','gift')},300)}}
function stats(){if(realOn())return realStats();const d=Math.max(0,S.day),arr=[];for(let i=6;i>=0;i--){const k=d-i;arr.push({k,v:k>0?VIS[Math.min(k,VIS.length-1)]+(k>13?k%5*3:0):0})}const tot=arr.reduce((s,a)=>s+a.v,0);return {arr,tot,wa:Math.round(tot*.27),call:Math.round(tot*.11),maps:Math.round(tot*.16),ig:Math.round(tot*.09),upi:Math.round(tot*.05)}}
const avHTML=(cls='av')=>S.logo?`<span class="${cls}"><img src="${S.logo}" alt=""></span>`:`<span class="${cls}" style="background:${S.colors.accent};color:${onC(S.colors.accent)}">${esc(initials(S.biz.name))}</span>`;
function rDash(){
  S.tab=tabFix(S.tab);
  rewardCheck();
  const st=status(),l=left(),tn=S.tier==='premium'?'Premium':'Basic';
  const pill=st==='pro'?`<button class="pill pro" data-act="tab:plan" data-tour="trial">${I('crown')}${tn} · ${S.plan}</button>`:st==='trial'?`<button class="pill${l<=2?' warn':''}" data-act="tab:plan" data-tour="trial">${I('clock')}<span class="pl-l">Trial · ${l} day${l===1?'':'s'} left</span><span class="pl-s">${l}d</span></button>`:`<button class="pill warn" data-act="tab:plan" data-tour="trial">${I('lock')}${st==='grace'?'Trial ended':'Page paused'}</button>`;
  $('#dash').innerHTML=`<nav class="dnav" aria-label="Dashboard"><span class="brand navbrand">${MARK}WallForBizz</span>${NAV.map(([id,n,i])=>`<button class="${S.tab===id?'on':''}" data-act="tab:${id}" data-tour="${id}" aria-current="${S.tab===id?'page':'false'}">${I(i)}<span>${n}</span></button>`).join('')}<button class="desk ${S.tab==='addons'?'on':''}" data-act="tab:addons">${I('gift')}<span>Add-ons</span></button><button class="desk ${S.tab==='plan'?'on':''}" data-act="tab:plan">${I('crown')}<span>Plan</span></button><button class="desk ${S.tab==='account'?'on':''}" data-act="tab:account">${I('user')}<span>Account</span></button><button class="desk" data-act="tour-start">${I('spark')}<span>Restart tour</span></button><button class="mob${['addons','plan','account'].includes(S.tab)?' on':''}" data-act="more" data-tour="more">${I('menu')}<span>More</span></button></nav>
  <header class="dtop"><div class="dtl"><button class="avbtn" data-act="tab:account" aria-label="Account">${avHTML()}</button><div><b>${esc(S.biz.name||'Your page')}</b><small>${esc(url())}</small><button class="mstat${st!=='pro'&&(st!=='trial'||l<=2)?' warn':''}" data-act="tab:plan">${st==='pro'?tn+' plan':st==='trial'?`Trial · ${l} day${l===1?'':'s'} left`:st==='grace'?'Trial ended · choose a plan':'Page paused'}</button></div></div><div class="dtr">${langBtn()}<button class="uib bell" data-act="bell" aria-label="Notifications">${I('bell')}${S.unread?`<i>${S.unread>9?'9+':S.unread}</i>`:''}</button>${uiBtn()}${pill}${st==='pro'&&S.tier==='premium'?'':`<button class="btn sm soft" data-act="${st==='pro'?'upgrade':'paywall'}">Upgrade</button>`}</div></header>
  <main class="dmain" id="dmain">${tabHTML()}</main>`;
  fillLive();
  if(S.tab==='stats'&&!S.check.stats){S.check.stats=true;save()}
  try{if(localStorage.getItem('wfb-tourdone'))S.tourDone=true}catch(e){}
  if(!S.tourDone&&S.tab==='home'&&!$('#modal').innerHTML)setTimeout(tourIntro,650);
  dashRefresh();
  setTimeout(fitWeb,0);
}
function banner(){
  const st=status();
  if(st==='grace')return `<div class="banner">${I('bell')}<p><b>Your trial has ended</b>Your page stays live for ${left()+3} more day${left()+3===1?'':'s'}. Pick a plan to keep it.</p><button class="btn sm" data-act="paywall">Choose a plan</button></div>`;
  if(st==='paused')return `<div class="banner">${I('lock')}<p><b>Your page is paused</b>Customers see a “resting” page. Pick a plan and everything comes back instantly.</p><button class="btn sm" data-act="paywall">Bring it back</button></div>`;
  return '';
}
function tabHTML(){
  const st=status(),u=url();
  if(S.tab==='home'){
    const ck=checks(),done=ck.filter(c=>c[2]).length,s=stats(),hr=new Date().getHours(),nm=S.user.name.trim().split(' ')[0];
    const promo=S.tier==='premium'&&S.plan?'':`<div class="box" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><span class="eic" style="width:48px;height:48px;border-radius:14px">${I('crown')}</span><div style="flex:1;min-width:180px"><b>${S.plan?'Get Premium':'You’re trying Premium'}</b><p class="note" style="font-size:14px">Video or photo background, cinematic intro, offer banner and a shiny button.</p></div><button class="btn sm ghost" data-act="${S.plan?'upgrade':'tab:card'}">${S.plan?'See Premium':'Open Design'}</button></div>`;
    return `${banner()}<h1>Good ${hr<12?'morning':hr<17?'afternoon':'evening'}${nm?', '+esc(nm):''}</h1>
    <div class="g2"><div style="display:grid;gap:18px;align-content:start">
      <div class="box"><div class="lkcard">${avHTML()}<div class="meta"><b>${esc(S.biz.name)}</b><span>${esc(u)}</span></div></div>
      <div class="acts"><button class="btn sm" data-act="copy">${I('copy')}Copy link</button><a class="btn sm soft" href="#" target="_blank" rel="noopener" data-live-href>${I('eye')}Open live page</a><button class="btn sm soft" data-act="view">${I('eye')}Preview</button><button class="btn sm soft" data-act="qr">${I('qr')}QR</button></div>${WFB.live?'':'<p class="note" style="margin-top:10px">Demo: your link changes when you edit the page. Copy it again after changes.</p>'}</div>
      ${hasStats()?`<div class="tiles"><div class="tile"><small>${I('eye')}Visits · 7 days</small><b>${s.tot}</b></div><div class="tile"><small>${I('wa')}WhatsApp taps</small><b>${s.wa}</b></div><div class="tile"><small>${I('pin')}Directions</small><b>${s.maps}</b></div></div>${realOn()?'':'<p class="note">Demo: sample numbers. Real visits show once people open your link.</p>'}`:`<div class="box empty"><span class="eic">${I('chart')}</span><h3>No visits yet</h3><p>Share your link and your numbers will show up here.</p><button class="btn sm" data-act="copy">${I('copy')}Copy link</button></div>`}
      ${promo}
      <div class="box" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><span class="eic" style="width:48px;height:48px;border-radius:14px">${I('gift')}</span><div style="flex:1;min-width:180px"><b>Add-ons for your page</b><p class="note" style="font-size:14px">Custom domain, QR standee, Google profile, logo, NFC card and more.</p></div><button class="btn sm ghost" data-act="tab:addons">See add-ons</button></div>
    </div>
    <div class="box" style="align-self:start"><h2>Get started</h2><div class="count" style="margin-top:6px"><span>${done} of ${ck.length} done</span><span>${Math.round(done/ck.length*100)}%</span></div><div class="pbar"><i style="width:${done/ck.length*100}%"></i></div>
      <div class="ck">${ck.map(([id,t,ok,act])=>`<button class="${ok?'done':''}" ${act&&!ok?`data-act="${act}"`:'disabled'}><span class="cb">${ok?I('check'):''}</span><span>${t}</span>${ok?'':`<span class="go">${I('arrow')}</span>`}</button>`).join('')}</div>
      ${S.bonus?`<div class="reward">${I('gift')}3 extra trial days added. Thanks for finishing setup.</div>`:S.plan?'':`<div class="reward">${I('gift')}Finish all 7 and get 3 extra trial days.</div>`}
    </div></div>`;
  }
  if(isMob()&&['stats','reviews','share','card'].includes(S.tab))return mobTab();
  if(S.tab==='stats'){
    if(!hasStats())return `<h1>Stats</h1><div class="box empty"><span class="eic">${I('chart')}</span><h3>No visits yet</h3><p>Share your link and you’ll see visits and taps here, day by day.</p><div class="acts" style="justify-content:center"><button class="btn sm" data-act="copy">${I('copy')}Copy link</button><button class="btn sm soft" data-act="insta">${I('ig')}Add to Instagram</button></div>${WFB.live?'':'<p class="note">Tip: open your page in another tab to log a visit</p>'}</div>`;
    const s=stats(),mx=Math.max(1,...s.arr.map(a=>a.v)),days=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],today=new Date().getDay();
    const taps=[[label(S,'whatsapp'),s.wa],[label(S,'maps'),s.maps],[label(S,'phone'),s.call],[label(S,'instagram'),s.ig],[label(S,'upi'),s.upi]],tm=Math.max(1,...taps.map(t=>t[1]));
    return `<h1>${s.wa} people tapped WhatsApp this week</h1><div class="tiles"><div class="tile"><small>${I('eye')}Visits</small><b>${s.tot}</b></div><div class="tile"><small>${I('wa')}WhatsApp</small><b>${s.wa}</b></div><div class="tile"><small>${I('phone')}Calls</small><b>${s.call}</b></div><div class="tile"><small>${I('pin')}Directions</small><b>${s.maps}</b></div></div>
    <div class="g2"><div class="box"><h2>Visits, last 7 days</h2><div class="cols">${s.arr.map((a,i)=>`<div><b>${a.v||''}</b><i style="height:${a.v/mx*100}%"></i><span>${days[(today-6+i+70)%7]}</span></div>`).join('')}</div></div>
    <div class="box"><h2>What people tap</h2><div class="hb">${taps.map(([n,v])=>`<div><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(n)}</span><s><i style="width:${v/tm*100}%"></i></s><b>${v}</b></div>`).join('')}</div></div></div>${realOn()?'':'<p class="note">Demo: sample numbers. Real visits show once people open your link.</p>'}`;
  }
  if(S.tab==='reviews'){
    const pend=S.reviews.filter(r=>!r.ok&&!r.hidden),live=S.reviews.filter(r=>r.ok),hid=S.reviews.filter(r=>!r.ok&&r.hidden),rl=reviewLink().replace(/^https?:\/\//,'');
    const card=r=>`<div class="rev"><div class="stars">${'★'.repeat(r.stars)}<span style="color:var(--ln)">${'★'.repeat(5-r.stars)}</span></div><p>“${esc(r.text)}”</p><div class="who"><span>${esc(r.name)}</span>${r.ok?`<span style="display:flex;gap:8px;align-items:center"><span class="tag live">On your wall</span><button class="btn sm ghost" data-act="rev-hide:${r.id}">Hide</button></span>`:`<span style="display:flex;gap:8px;align-items:center"><span class="tag pend">Waiting</span><button class="btn sm soft" data-act="rev-ok:${r.id}">Show on wall</button><button class="btn sm ghost" data-act="rev-hidew:${r.id}">Hide</button><button class="btn sm ghost danger" data-act="rev-del:${r.id}" aria-label="Delete review">Delete</button></span>`}</div></div>`;
    return `<h1>Review wall</h1>${S.plan&&S.tier==='basic'?`<div class="next soft" style="margin-bottom:14px">${I('crown')}<span>Reviews show on your card with <b>Premium</b>: a star icon that opens what real customers say. You can still collect and approve reviews now.</span><button class="btn sm soft" data-act="upgrade">Upgrade</button></div>`:''}<div class="box"><h2>Your review link</h2><p class="note" style="font-size:14px">Send it to happy customers or print it on your table QR. They don’t need to sign up.</p><div class="urlbox" style="margin:14px 0 0"><b>${esc(rl)}</b><button class="btn sm" data-act="copyrev">${I('copy')}Copy</button></div><div class="acts"><button class="btn sm soft" data-act="revform">${I('eye')}See what customers see</button></div></div>
    ${S.reviews.length?`${pend.length?`<h2 style="font-size:20px">Waiting for you (${pend.length})</h2><div style="display:grid;gap:10px">${pend.map(card).join('')}</div>`:''}${live.length?`<h2 style="font-size:20px">On your wall (${live.length})</h2><div style="display:grid;gap:10px">${live.map(card).join('')}</div>`:''}${hid.length?`<h2 style="font-size:20px">Hidden (${hid.length})</h2><p class="note" style="margin-top:-8px">Only you can see these.</p><div style="display:grid;gap:10px">${hid.map(r=>`<div class="rev hid"><div class="stars">${'★'.repeat(r.stars)}<span style="color:var(--ln)">${'★'.repeat(5-r.stars)}</span></div><p>“${esc(r.text)}”</p><div class="who"><span>${esc(r.name)}</span><span style="display:flex;gap:8px;align-items:center"><button class="btn sm ghost" data-act="rev-unhide:${r.id}">Unhide</button><button class="btn sm ghost danger" data-act="rev-del:${r.id}">Delete</button></span></div></div>`).join('')}</div>`:''}`:`<div class="box empty"><span class="eic">${I('star')}</span><h3>Your wall is empty</h3><p>Send your review link to 3 happy customers. You choose which reviews show on your page.</p><button class="btn sm" data-act="revform">Try the review form</button></div>`}`;
  }
  if(S.tab==='share'){
    const a=S.colors.accent;
    return `<h1>Share your page</h1><div class="g2"><div class="box"><div class="poster" style="${posterStyle()}"><h3>${esc(S.biz.name)}</h3><div class="qr" data-qr>${qrSvg('https://'+u)}</div><p>Scan to ${cat().id==='cafe'||cat().id==='bakery'?'see our menu and order':'contact us'}</p><b style="font-size:14px">${esc(u)}</b></div>${qrBtns()}<p class="note" style="text-align:center;margin-top:10px">Print the A5 poster for your counter or table.</p></div>
    <div class="box"><h2>Your link</h2><div class="urlbox" style="margin:12px 0"><b data-live-text>${esc(u)}</b><button class="btn sm" data-act="copy">${I('copy')}Copy</button></div><div class="rows"><a href="https://wa.me/?text=${encodeURIComponent('Check out '+S.biz.name+': https://'+u)}" target="_blank" rel="noopener" data-wa-share><span class="ri">${I('wa')}</span><span><b>Share on WhatsApp</b><small>Send to contacts or post on your status</small></span></a><button data-act="insta"><span class="ri">${I('ig')}</span><span><b>Add to Instagram bio</b><small>Step-by-step guide</small></span><span class="go">${I('arrow')}</span></button><button data-act="view"><span class="ri">${I('eye')}</span><span><b>View your page</b><small>See it the way customers do</small></span><span class="go">${I('arrow')}</span></button></div></div></div>`;
  }
  if(S.tab==='card')return designHTML();
  if(S.tab==='account')return accountHTML();
  if(S.tab==='addons')return `<h1>Add-ons</h1><p class="hint" style="margin-top:-8px">Pick what you need and send it to us on WhatsApp. We’ll reply with a price.</p>${addonsHTML('dash')}`;
  /* plan */
  const p=PRICE[S.cur],l=left(),tot=7+(S.bonus?3:0),tp=S.tier&&p[S.tier];
  return `${banner()}<h1>Your plan</h1><div class="g2"><div class="box">${st==='pro'?`<span class="tag live">Active</span><h2 style="margin-top:10px;font-size:26px">${S.tier==='premium'?'Premium':'Basic'} · ${S.plan}</h2><p class="hint">${money(S.plan==='yearly'?tp.y:tp.m,S.cur)} / ${S.plan==='yearly'?'year':'month'} · ${S.sub&&S.sub.cancel?`ends on ${fmtD(S.sub.end)}`:`renews ${S.sub?'on '+fmtD(S.sub.end):'automatically'}`}.</p>${S.sub&&!S.sub.cancel?`<button class="link" data-act="cancel-sub" style="padding-left:0">Cancel subscription</button>`:''}<ul class="flist" style="margin-top:16px">${TIERF[S.tier].map(t=>`<li>${I('check')}${t}</li>`).join('')}</ul>`:
  `<span class="tag ${st==='trial'?'pend':''}">${st==='trial'?'Free trial · all Premium features':st==='grace'?'Grace period':'Paused'}</span><h2 style="margin-top:10px;font-size:26px">${st==='trial'?`${l} of ${tot} days left`:st==='grace'?'Your trial has ended':'Your page is paused'}</h2><div class="days" style="grid-template-columns:repeat(${tot},minmax(0,1fr))">${Array.from({length:tot},(_,i)=>`<i class="${i<S.day?'u':i===S.day?'t':''}"></i>`).join('')}</div><p class="hint">Basic from ${money(p.basic.m,S.cur)}/month · Premium from ${money(p.premium.m,S.cur)}/month.</p><button class="btn wide" style="margin-top:16px" data-act="paywall">Choose a plan</button>`}</div>
  <div class="box"><h2>${I('crown')} Premium</h2><p class="hint" style="margin:6px 0 12px">${S.tier==='premium'&&S.plan?'You have every Premium feature.':'Make your page stand out.'}</p><ul class="flist">${TIERF.premium.slice(1).map(t=>`<li>${I('check')}${t}</li>`).join('')}</ul>${S.tier==='premium'&&S.plan?'':`<button class="btn gold wide" data-act="upgrade">${S.plan?'Upgrade to Premium':'Choose Premium'}</button>`}</div></div>`;
}
function qrSvg(t){try{if(!window.qrcode)throw 0;const q=qrcode(0,t.length>300?'L':'M');q.addData(t);q.make();return q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){return qrFallback()}}
const qrFallback=()=>`<div class="qrfb">${I('phone')}<span>Open this page on your phone</span></div>`;

/* ---------- modals content ---------- */
function paywall(stage='plans'){
  const p=PRICE[S.cur],y=S.billing==='yearly',tp=p[S.pickTier],amt=money(y?tp.y:tp.m,S.cur)+(y?' / year':' / month');
  if(stage==='plans'){
    const tier=t=>{const q=p[t],sv=q.m*12-q.y;return `<button class="tier${S.pickTier===t?' on':''}" data-act="tier:${t}" role="radio" aria-checked="${S.pickTier===t}">${t==='premium'?'<span class="pop">Most popular</span>':''}<span class="th"><span class="rd"></span><b>${t==='premium'?'Premium':'Basic'}</b></span><span class="amt">${money(y?q.y:q.m,S.cur)}<small> / ${y?'year':'month'}</small></span>${y?`<span class="save">Save ${money(sv,S.cur)}</span>`:`<small class="note">or ${money(q.y,S.cur)} a year</small>`}<ul>${TIERF[t].slice(t==='premium'?1:0,t==='premium'?5:4).map(f=>`<li>${I('check')}${f}</li>`).join('')}</ul></button>`};
    const note=S.pickTier==='basic'&&usesPrem()?`<div class="tip">${I('crown')}<span>Your page uses Premium features. On Basic they’ll be hidden from your page, but kept in case you upgrade later.</span></div>`:'';
    return modal(`<h2>${S.plan?'Change your plan':'Keep your page live'}</h2><p class="hint">${status()==='trial'?`${left()} day${left()===1?'':'s'} left in your free trial.`:S.plan?'Switch anytime.':'Pick a plan to keep your page online.'}</p>
    <div class="ctl"><div class="seg" role="radiogroup" aria-label="Billing"><button class="${!y?'on':''}" data-act="bill:monthly">Monthly</button><button class="${y?'on':''}" data-act="bill:yearly">Yearly · save more</button></div>${WFB.config.ALLOW_USD?`<div class="seg" role="radiogroup" aria-label="Currency"><button class="${S.cur==='INR'?'on':''}" data-act="cur:INR">₹ INR</button><button class="${S.cur==='USD'?'on':''}" data-act="cur:USD">$ USD</button></div>`:''}</div>
    <div class="tiers" role="radiogroup">${tier('basic')}${tier('premium')}</div>${note}
    <button class="btn wide" data-act="pay" style="margin-top:6px">Continue · ${amt}</button><p class="note" style="text-align:center;margin-top:10px">UPI AutoPay · Cards · Net banking · Cancel anytime</p>`);
  }
  return modal(`<span class="tag pend">Demo payment · no money is taken</span><h2 style="margin-top:8px">Payment</h2><p class="hint">${S.pickTier==='premium'?'Premium':'Basic'} · ${y?'yearly':'monthly'} · <b style="color:var(--ink)">${amt}</b></p>
  <div class="plans">${[['upi','UPI AutoPay','GPay, PhonePe, Paytm and more'],['card','Credit or debit card','Visa, Mastercard, RuPay'],['nb','Net banking','All major banks']].map(([id,t,s])=>`<button class="plan${(S.pm||'upi')===id?' on':''}" data-act="pm:${id}"><span class="rd"></span><span><b>${t}</b><small>${s}</small></span></button>`).join('')}</div>
  <button class="btn wide" data-act="paid">Pay ${money(y?tp.y:tp.m,S.cur)}</button><p class="note" style="text-align:center;margin-top:10px">In live mode this step opens Razorpay Checkout (UPI AutoPay, cards, net banking).</p><button class="link" data-act="paywall" style="display:flex;gap:6px;align-items:center;margin:4px auto 0">${I('back')} Change plan</button>`);
}
/* ---------- add-ons: picked services are sent to us on WhatsApp ---------- */
const WA_NUM='916369252024';
const ADDONS=[
 ['domain','globe','Custom domain','Your own address like yourshop.com, connected to your page.'],
 ['qr','qr','QR standee and stickers','Printed QR for your counter, tables and packaging.'],
 ['gbp','pin','Google Business Profile','Set up or fix your Google Maps listing so customers find you.'],
 ['intro','film','Custom intro animation','A cinematic intro drawn from your logo, like The Cupid’s.'],
 ['logo','palette','Logo design','A clean logo and colours that look great on your page.'],
 ['menu','menu','Menu or catalogue design','Your menu, price list or catalogue as a neat digital page or PDF.'],
 ['shoot','camera','Photo and reel shoot','Photos and a short video of your shop or products (Coimbatore).'],
 ['nfc','nfc','NFC tap card','Customers tap the card on their phone to open your page.'],
 ['updates','refresh','Updates done for you','Send changes on WhatsApp and we update your page.']
];
const aoSel=()=>(S.addons||[]).filter(id=>ADDONS.some(a=>a[0]===id));
function addonsHTML(where){
  const sel=aoSel();
  const cards=ADDONS.map(([id,ic,t,d])=>{const on=sel.includes(id);return `<button class="ao" data-act="ao:${id}" aria-pressed="${on}"><span class="aic">${I(ic)}</span><b>${t}</b><small>${d}</small><span class="apr">Price on WhatsApp</span><span class="aadd">${I(on?'check':'plus')}${on?'Added':'Add'}</span></button>`}).join('');
  const bar=sel.length?`<div class="aobar"><span>${sel.length} add-on${sel.length>1?'s':''} selected<small>${esc(sel.map(id=>ADDONS.find(a=>a[0]===id)[2]).join(', '))}</small></span><button class="btn sm" data-act="ao-send">${I('wa')}Send on WhatsApp</button></div>`:'';
  return `<div class="aogrid">${cards}</div>${bar}${sel.length?'':`<p class="note" style="margin-top:14px">Tap <b>Add</b> on what you need. We’ll reply on WhatsApp with a price.</p>`}`;
}
function aoText(){
  const sel=aoSel(),v=id=>{const e=document.getElementById(id);return e?e.value.trim():''};
  const lines=['Hi WallForBizz, I’d like these add-ons:',...sel.map(id=>'• '+ADDONS.find(a=>a[0]===id)[2]),'',`Name: ${v('ao-name')}`,`Business: ${v('ao-biz')}`];
  if(v('ao-city'))lines.push(`City: ${v('ao-city')}`);
  if(S.published)lines.push(`My page: ${url()}`,`Plan: ${S.plan?(S.tier==='premium'?'Premium':'Basic')+' · '+S.plan:'Free trial'}`);
  if(v('ao-notes'))lines.push('',`Details: ${v('ao-notes')}`);
  return lines.join('\n');
}
function aoUpdate(){
  const a=$('#ao-wa'),m=$('#ao-msg');if(!a)return;
  const ok=v=>{const e=document.getElementById(v);return e&&e.value.trim().length>=2};
  const valid=aoSel().length&&ok('ao-name')&&ok('ao-biz');
  const t=aoText();if(m)m.textContent=t;
  a.href=valid?'https://wa.me/'+WA_NUM+'?text='+encodeURIComponent(t):'#';
  a.setAttribute('aria-disabled',valid?'false':'true');
  const n=$('#ao-need');if(n)n.textContent=valid?'':'Add your name and business name to continue.';
}
function aoModal(){
  const sel=aoSel();if(!sel.length){toast('Pick an add-on first','Tap Add on the services you want.','plus');return}
  modal(`<h2>Send your requirement</h2><p class="hint">We’ll reply on WhatsApp with the price and next steps.</p>
  <div style="display:grid;gap:12px;margin-top:16px">
  <label class="f">Your name<input id="ao-name" data-ao value="${esc(S.user.name)}" placeholder="e.g. Priya" maxlength="40" autocomplete="name"></label>
  <label class="f">Business name<input id="ao-biz" data-ao value="${esc(S.biz.name)}" placeholder="e.g. WallForBizz" maxlength="60" autocomplete="organization"></label>
  <label class="f"><span>City <span class="opt">optional</span></span><input id="ao-city" data-ao value="${esc(shortAddr(S.loc.address).split(',').pop()?.trim()||'')}" placeholder="e.g. Coimbatore" maxlength="40"></label>
  <label class="f"><span>Anything we should know? <span class="opt">optional</span></span><textarea id="ao-notes" data-ao rows="3" maxlength="400" placeholder="e.g. Need 10 table QR standees by next week"></textarea></label>
  <div class="f">Message preview<div class="aomsg" id="ao-msg"></div></div>
  <div class="err" id="ao-need"></div>
  <a class="btn wide" id="ao-wa" href="#" target="_blank" rel="noopener" aria-disabled="true">${I('wa')}Send on WhatsApp</a>
  <p class="note" style="text-align:center">Opens WhatsApp with this message to +91 63692 52024.</p></div>`);
  aoUpdate();
}
const usesPrem=()=>{const P=S.prem;return (P.bg==='photo'&&P.photo)||(P.bg==='video'&&P.video)||has(P.offer)||P.intro||P.shine};
function insta(){
  modal(`<h2>Add it to your Instagram bio</h2><p class="hint">Customers tap it from your profile. Takes 30 seconds.</p>
  <ol class="howto"><li><span>Copy your link<div class="urlbox" style="margin:10px 0 0"><b>${esc(url())}</b><button class="btn sm" data-act="copy">${I('copy')}Copy</button></div></span></li><li><span>Open Instagram and tap <b>Edit profile</b></span></li><li><span>Tap <b>Links</b>, then <b>Add external link</b></span></li><li><span>Paste your link, add the title “Order and contact”, and save</span></li></ol>
  <button class="btn wide" data-act="insta-done">${I('check')}I’ve done it</button>`);
}
function revForm(){
  modal(`<h2>How was your visit?</h2><p class="hint">This is what customers see when they open your review link.</p>
  <div class="starin" role="radiogroup" aria-label="Rating">${[1,2,3,4,5].map(n=>`<button type="button" class="${(S.rs||0)>=n?'on':''}" data-act="rs:${n}" aria-label="${n} star${n>1?'s':''}">★</button>`).join('')}</div><div class="fe" id="fe-rs"></div>
  <form id="revForm" style="display:grid;gap:12px" novalidate><label class="f">Your review<textarea id="rv-text" rows="3" maxlength="200" placeholder="What did you love?">The food was amazing and ordering on WhatsApp was so easy.</textarea></label><div class="fe" id="fe-rv-text"></div>
  <label class="f">Your name<input id="rv-name" value="Meena" maxlength="30"></label><button class="btn wide" type="submit">Post review</button></form><p class="note" style="margin-top:10px">Sample review filled in for this prototype.</p>`);
}
function demo(){
  const l=left();
  modal(`<h2>Demo controls</h2><p class="hint">Demo mode: no API keys yet, so login, the database, payments and messages run in this browser. Paste keys in <b>assets/js/config.js</b> to go live.</p>
  <h3>Jump to</h3><div class="dgrid">${[['landing','Landing'],['signup','Sign up'],['welcome','Welcome'],['wizard','Builder'],['live','Page is live'],['dash','Dashboard']].map(([s,n])=>`<button class="btn sm soft" data-act="dj:${s}">${n}</button>`).join('')}</div>
  <h3>Trial time · day ${S.day} · ${S.plan?'on '+S.tier+' plan':l>0?l+' days left':'trial over'}</h3><div class="dgrid"><button class="btn sm soft" data-act="dd:1">+1 day</button><button class="btn sm soft" data-act="dset:5">Day 5 reminder</button><button class="btn sm soft" data-act="dset:${7+(S.bonus?3:0)}">Trial ends</button><button class="btn sm soft" data-act="dset:${10+(S.bonus?3:0)}">Page paused</button></div>
  <h3>Backend (demo)</h3><div class="dgrid"><button class="btn sm soft" data-act="outbox">Demo inbox</button><button class="btn sm soft" data-act="admin">Admin panel</button></div>
  <h3>Other</h3><div class="dgrid"><button class="btn sm soft" data-act="dtour">Restart tour</button><button class="btn sm soft" data-act="dplan">Cancel plan</button><button class="btn sm soft" data-act="dsample">Fill sample page</button><button class="btn sm ghost" data-act="dreset">Reset everything</button></div>`);
}
function reminder(){
  if(S.plan)return;const l=left(),s=stats(),Tm=WFB.templates;
  {const m=l===2?Tm.trialLeft(2,s.tot):l===0?Tm.trialEnd():l===-3?Tm.paused():null;if(m)WFB.notify.push(m,['inapp','email','whatsapp']).then(()=>{loadBell()})}
  if(l===5)toast('Add your link to your Instagram bio','It takes 30 seconds and doubles your visits.','ig','Email · day 2 of trial');
  else if(l===2)toast(`2 days left · ${s.tot} visits so far`,`Your page got ${s.tot} visits and ${s.wa} WhatsApp taps. Keep it live from ₹99/month.`,'chart','Email · trial reminder');
  else if(l===0){toast('Your free trial ends today','Pick Basic or Premium to keep your page live.','clock','Email · last day');setTimeout(()=>paywall(),400)}
  else if(l===-1)toast('Your page is in a 3-day grace period','It’s still live. Choose a plan to keep it that way.','bell','Email · grace period');
  else if(l===-3)toast('Your page is paused','Customers now see a “resting” page. Upgrade to bring it back.','lock','Email · paused');
}

/* ---------- tour ---------- */
const TOUR=[['home','Your home base','Your link, QR and next steps live here.'],['card','My card','Change your details, links, colours and intro here.'],['share','Share and print','Copy your link or print the QR for your counter.'],['stats','See who taps','Visits and taps on WhatsApp, Call and Maps, day by day.'],['reviews','Your review wall','Collect reviews from customers and show the best ones on your page.'],['trial','7 days free','You’re trying every Premium feature. Pick Basic or Premium anytime.']];
let ti=-1;
function tourIntro(){
  try{if(localStorage.getItem('wfb-tourdone'))S.tourDone=true}catch(e){}
  if(S.tourDone||S.screen!=='dash'||$('#modal').innerHTML||ti!==-1)return;
  $('#tour').hidden=false;$('#spot').style.cssText='top:50%;left:50%;width:0;height:0;outline:0';
  const t=$('#tip');t.style.top='50%';t.style.left='50%';t.style.transform='translate(-50%,-50%)';
  t.innerHTML=`<h3>Welcome to your dashboard</h3><p>Want a quick tour? 6 tips, about 30 seconds.</p><div class="tr"><button class="lk2" data-act="tour-skip">Skip</button><small></small><button class="btn sm" data-act="tour-go">Show me</button></div>`;
  ti=-2;
}
function tourStep(){
  const [id,h,p]=TOUR[ti],el=$$(`[data-tour="${id}"]`).find(e=>e.offsetParent!==null);
  if(!el){ti++;return ti<TOUR.length?tourStep():endTour(true)}
  const r=el.getBoundingClientRect(),sp=$('#spot'),t=$('#tip'),pad=6;
  sp.style.cssText=`top:${r.top-pad}px;left:${r.left-pad}px;width:${r.width+pad*2}px;height:${r.height+pad*2}px`;
  t.style.transform='none';
  t.innerHTML=`<h3>${h}</h3><p>${p}</p><div class="tr">${ti>0?`<button class="lk2" data-act="tour-back">Back</button>`:`<button class="lk2" data-act="tour-skip">Skip</button>`}<small>${ti+1} of ${TOUR.length}</small><button class="btn sm" data-act="tour-next">${ti===TOUR.length-1?'Done':'Next'}</button></div>`;
  const tw=t.offsetWidth,th=t.offsetHeight,below=r.bottom+14+th<innerHeight;
  let top=below?r.bottom+14:r.top-th-14;top=Math.max(12,Math.min(innerHeight-th-12,top));
  let lf=r.left+r.width/2-tw/2;lf=Math.max(12,Math.min(innerWidth-tw-12,lf));
  t.style.top=top+'px';t.style.left=lf+'px';
}
function endTour(done){if(ti===-1&&!done)return;ti=-1;$('#tour').hidden=true;if(done){S.tourDone=true;try{localStorage.setItem('wfb-tourdone','1')}catch(e){}save()}}

/* ---------- events ---------- */
function act(a,el){
  const [k,v]=a.split(/:(.*)/s);
  switch(k){
    case 'ui':S.ui=S.ui==='dark'?'light':'dark';applyUI();$$('.uib:not(.bell)').forEach(b=>{b.outerHTML=uiBtn()});save();break;
    case 'go':if(v==='login'){S.authMode='login';S.otp=false;save();location.href=ROOT+'signup?mode=login';break}if(v==='signup'){S.authMode='signup';if(S.published&&S.uid){go('dash');break}v='quick'}go(v);break;
    case 'dj':if(v==='dash'||v==='live'||v==='wizard'||v==='welcome'){demoEnsure(v==='dash'||v==='live').then(()=>go(v));break}go(v);break;
    case 'close':closeModal();if(S.screen==='dash'&&!S.tourDone)setTimeout(tourIntro,300);break;
    case 'sampleview':modal(`<div class="phone">${phoneHTML(SAMPLE,{intro:true})}</div><p class="note" style="text-align:center;margin-top:12px;color:#fff4e3">Our own WallForBizz page</p>`,'phonewrap');break;
    case 'google':googleLogin();break;
    case 'ds-save':dsSave(el);break;
    case 'ds-undo':dsUndo();break;
    case 'lang':S.lang=v;save();if(window.WFBI18N)WFBI18N.set(v,false);if(S.screen==='quick'){rQuick();break}if(v==='en'){location.reload();break}applyUI();if(S.screen==='dash')rDash();break;
    case 'qk':S.qstep=+v;save();rQuick();scrollTo(0,0);break;
    case 'qkcat':if(v==='other'){S.cat='other';S.qother=true;save();rQuick();setTimeout(()=>{const o=$('#q-other');if(o){o.focus();o.scrollIntoView({block:'center',behavior:'smooth'})}},60);break}
      S.qother=false;qkApplyCat(v);S.qstep=2;save();rQuick();scrollTo(0,0);break;
    case 'qkln':qkLnOpen(v);break;
    case 'reviews':showReviews(VIEW||S);break;
    case 'writerev':closeModal();setTimeout(custReview,80);break;
    case 'cz':window.__crop&&window.__crop.zoom(v==='+'?1:-1);break;
    case 'cropfit':window.__crop&&window.__crop.fit();break;
    case 'cropok':window.__crop&&window.__crop.ok();break;
    case 'qktag':qkTagOpen();break;
    case 'qktagrm':S.biz.tagline='';closeModal();break;
    case 'qktagp':{const i=$('#q-tag');if(i){i.value=el.textContent;S.biz.tagline=el.textContent;S.qtagAuto=false;qkPreview()}break}
    case 'qklnrm':S.links[v]='';if(S.labels)delete S.labels[v];closeModal();break;
    case 'qkprev':fullPreview(S);break;
    case 'fpvclose':fpvClose();break;
    case 'qkloc':qkLocate(el);break;
    case 'qkpub':qkPublish(el);break;
    case 'qkadv':S.step=0;S.maxStep=Math.max(S.maxStep||0,1);go(S.uid?'wizard':'signup');break;
    case 'authmode':S.authMode=v;S.otp=false;rSignup();break;
    case 'resend':sendCode(true);break;
    case 'outbox':outboxModal();break;
    case 'bell':bellModal();break;
    case 'logout':logout();break;
    case 'export':exportData();break;
    case 'delete-acct':deleteModal();break;
    case 'delete-go':deleteAccount();break;
    case 'receipt':receipt(v);break;
    case 'cancel-sub':cancelSub();break;
    case 'cancel-go':cancelGo();break;
    case 'admin':location.href=ROOT+'admin';break;
    case 'otp-back':S.otp=false;rSignup();break;
        case 'cat':S.cat=v;rWelcome();break;
    case 'goal':S.goal=v;rWelcome();break;
    case 'wel-next':{let ok=true;if(S.askName){S.touched['wel-name']=1;if(showErr('wel-name'))ok=false}if(!S.cat){$('#wel-err').textContent='Pick what you do so we can set things up for you.';ok=false}if(ok){S.step=0;go('wizard')}break}
    case 'wel-skip':S.cat=S.cat||'shop';S.step=0;go('wizard');break;
    case 'sample':fillSample();S.maxStep=5;S.touched={};rWizard();toast('Our WallForBizz page filled in','Change anything to make it yours.','spark');break;
    case 'step':S.step=+v;rWizard();scrollTo(0,0);break;
    case 'back':S.step=Math.max(0,S.step-1);rWizard();scrollTo(0,0);break;
    case 'next':nextStep(el);break;
    case 'save-edit':if(!validStep())break;saveEdit(el);break;
    case 'locm':S.loc.mode=v;rWizard();break;
    case 'msearch':mapSearch();break;
    case 'mgeo':myLocation();break;
    case 'ai':aiShow();break;
    case 'aiclose':$('#aibox').innerHTML='';$('#f-tag')?.focus();break;
    case 'aipick':{const t=AISET[+v];if(t){S.biz.tagline=t;const i=$('#f-tag');if(i)i.value=t;$('#aibox').innerHTML='';preview();save();toast('Tagline added','Edit it any way you like.','spark')}break}
    case 'hours':S.hours.on=!S.hours.on;rWizard();break;
    case 'mv':{const [key,dir]=v.split(':'),vis=visKeys(S),i=vis.indexOf(key),j=i+(dir==='up'?-1:1);if(i<0||j<0||j>=vis.length)break;const o=orderOf(S),x=o.indexOf(vis[i]),y=o.indexOf(vis[j]);[o[x],o[y]]=[o[y],o[x]];S.order=o;rWizard();const b=$(`[data-act="mv:${key}:${dir}"]`);(b&&!b.disabled?b:$(`[data-act="mv:${key}:${dir==='up'?'down':'up'}"]`))?.focus();break}
    case 'sz':{const [key,z]=v.split(':');initSizes();S.size[key]=z;rWizard();break}
    case 'autoicon':{const f=fitFor(S);initSizes();const vis=visKeys(S),bigs=vis.filter(k=>S.size[k]==='big');bigs.slice(bigs.length-Math.min(f.n,bigs.length-1)).forEach(k=>S.size[k]='icon');rWizard();toast('Done','Everything now fits on one screen.','check');break}
    case 'ord-reset':S.order=[];S.size={};S.sizedOnce=false;S.sizeCustom=false;rWizard();break;
    case 'sw':S.colors.accent=v;rWizard();break;
    case 'logo-rm':S.logo='';S.palette=[];rWizard();break;
    case 'bg-rm':S.look.bg='';rWizard();break;
    case 'theme':S.look.theme=v;rWizard();break;
    case 'pat':S.look.pat=+v;S.look.bg='';rWizard();break;
    case 'font':S.look.font=v;rWizard();break;
    case 'pbg':S.prem.bg=v;rWizard();break;
    case 'scene':S.prem.scene=v;rWizard();preview(true);break;
    case 'skipintro':{const pg=el.closest('.pg');el.classList.add('go');if(pg)pg.classList.add('intro-skip');setTimeout(()=>el.remove(),700);break}
    case 'trans':S.prem.trans=v;rWizard();preview(true);break;
    case 'idur':S.prem.idur=v;rWizard();preview(true);break;
    case 'ptog':S.prem[v]=!S.prem[v];rWizard();if(v==='intro'&&S.prem.intro)preview(true);break;
    case 'replay':preview(true);if(innerWidth<900)introOnly();break;
    case 'wshare':{const u=location.href.split('#review')[0],t=(VIEW&&VIEW.biz.name)||document.title;if(navigator.share)navigator.share({title:t,url:u}).catch(()=>{});else navigator.clipboard?.writeText(u).then(()=>toast('Link copied','Paste it anywhere to share.','check'),()=>{});break}
    case 'pv':S.pv=v;save();if(S.screen==='quick')rQuick();else if(S.screen==='dash'){const m=$('#dmain');if(m){m.innerHTML=tabHTML();fitWeb()}}else preview();break;
    case 'preview':if(innerWidth<900){fullPreview(S,premOn(S)&&!!S.prem.intro);break}modal(`<div class="phone">${phoneHTML(S,{edit:true,intro:S.screen==='wizard'&&S.step===4})}</div>`,'phonewrap');break;
    case 'copy':(S.published?shareLink(true):Promise.resolve('https://'+url())).then(copy);break;
    case 'vcard':if(VIEW)vcard(VIEW);break;
    case 'copyrev':copy(reviewLink());break;
    case 'rvtab':{S.rvTab=v;const m=$('#dmain');if(m)m.innerHTML=tabHTML();break}
    case 'dshare':{const lk='https://'+url();if(navigator.share)navigator.share({title:S.biz.name,url:lk}).catch(()=>{});else copy(lk);break}
    case 'qr':{const a=S.colors.accent;modal(`<h2>Your QR code</h2><p class="hint">Print it for your counter, table or packaging.</p><div class="poster" style="${posterStyle()};margin-top:16px"><h3>${esc(S.biz.name)}</h3><div class="qr" data-qr>${qrSvg('https://'+url())}</div><b style="font-size:14px">${esc(url())}</b></div>${qrBtns()}<button class="btn wide soft qrcopy" style="margin-top:12px" data-act="copy">${I('copy')}Copy link</button>${WFB.live?'':'<p class="note qrnote" style="text-align:center;margin-top:10px">Demo QR opens your page without the logo, to keep the code scannable.</p>'}`,'qrbox');fillLive();break}
    case 'insta':insta();break;
    case 'ao':{S.addons=aoSel();const i=S.addons.indexOf(v);if(i>-1)S.addons.splice(i,1);else S.addons.push(v);save();const m=$('#addonsMount');if(m)m.innerHTML=addonsHTML('page');else if(S.screen==='dash')rDash();break}
    case 'ao-send':aoModal();break;
    case 'insta-done':S.check.insta=true;closeModal();toast('Nice. Your bio is set','Customers can now tap your page from Instagram.','ig');if(S.screen==='dash')rDash();break;
    case 'view':if(innerWidth<900&&status()!=='paused'){fullPreview(S,true);break}modal(`<div class="phone">${phoneHTML(S,{paused:status()==='paused',intro:true})}</div>`,'phonewrap');break;
    case 'dash':S.tab=S.tab||'home';S.editing=false;go('dash');break;
    case 'tab':{const w=tabFix(v);if(S.tab==='card'&&w!=='card'&&S.designDirty){askDesign(()=>act('tab:'+w));break}closeModal();S.tab=w;endTour();rDash();scrollTo(0,0);save();break}
    case 'qrdl':qrDownload(v,el);break;
    case 'more':modal(`<h2>More</h2><div class="rows morerows">${[['plan','crown','Plan','Trial, plans and payments'],['addons','gift','Add-ons','Domain, QR standee, logo and more'],['account','user','Account','Profile, alerts and your data']].map(([t,i,n,d])=>`<button data-act="tab:${t}"><span class="ri">${I(i)}</span><span><b>${n}</b><small>${d}</small></span><span class="go">${I('arrow')}</span></button>`).join('')}<button data-act="tour-start"><span class="ri">${I('spark')}</span><span><b>Restart tour</b><small>See the tips again</small></span><span class="go">${I('arrow')}</span></button></div>`);break;
    case 'dsq':{const nx=window.__dsNext;window.__dsNext=null;if(v==='save'){dsSave(el).then(()=>{closeModal();nx&&nx()})}else{dsRevert().then(()=>{closeModal();nx&&nx()})}break}
    case 'edit':if(S.designDirty){askDesign(()=>act('edit:'+v));break}S.editing=true;S.step=+v;S.maxStep=5;go('wizard');break;
    case 'paywall':endTour();S.pickTier=S.tier||S.pickTier||'premium';paywall();break;
    case 'upgrade':endTour();S.pickTier='premium';paywall();break;
    case 'tier':S.pickTier=v;paywall();break;
    case 'cur':S.cur=v;paywall();break;
    case 'bill':S.billing=v;paywall();break;
    case 'pay':if(WFB.live){livePay(el);break}paywall('pay');break;
    case 'pm':S.pm=v;paywall('pay');break;
    case 'paid':demoPay(el);break;
    case 'revform':S.rs=0;revForm();break;
    case 'rs':S.rs=+v;$$('.starin button').forEach((b,i)=>{b.classList.toggle('on',i<S.rs);b.setAttribute('aria-checked',String(i+1===S.rs))});{const e=$('#fe-rs');if(e)e.textContent=''}break;
    case 'rev-ok':{const r=S.reviews.find(x=>x.id==v);if(r){r.ok=true;WFB.reviews.setApproved(r.id,true).catch(e=>toast('Couldn’t save',e.message,'x'))}rDash();save();break}
    case 'rev-hidew':{const r=S.reviews.find(x=>x.id==v);if(r){r.hidden=true;r.ok=false;WFB.reviews.setHidden(r.id,true).catch(e=>toast('Couldn’t save',errMsg(e),'x'))}rDash();save();toast('Review hidden','It won’t show on your page. Find it under Hidden.','check');break}
    case 'rev-unhide':{const r=S.reviews.find(x=>x.id==v);if(r){r.hidden=false;WFB.reviews.setHidden(r.id,false).catch(e=>toast('Couldn’t save',errMsg(e),'x'))}rDash();save();break}
    case 'rev-del':modal(`<h2>Delete this review?</h2><p class="hint">It will be removed for good. This can’t be undone.</p><div class="acts" style="margin-top:16px"><button class="btn soft" data-act="close">Keep it</button><button class="btn danger" data-act="rev-delok:${v}">Delete</button></div>`);break;
    case 'rev-delok':{S.reviews=S.reviews.filter(x=>x.id!=v);WFB.reviews.remove(v).catch(e=>toast('Couldn’t delete',errMsg(e),'x'));closeModal();rDash();save();toast('Review deleted','','check');break}
    case 'rev-hide':{const r=S.reviews.find(x=>x.id==v);if(r){r.ok=false;WFB.reviews.setApproved(r.id,false).catch(e=>toast('Couldn’t save',e.message,'x'))}rDash();save();break}
    case 'demo':demo();break;
    case 'dd':S.day++;demo();reminder();if(S.screen==='dash')rDash();save();break;
    case 'dset':S.day=+v;closeModal();if(PAGE!=='dash'){S.remind=true;demoEnsure(true).then(()=>go('dash'));break}rDash();reminder();save();break;
    case 'dtour':S.tourDone=false;try{localStorage.removeItem('wfb-tourdone')}catch(e){}closeModal();if(PAGE!=='dash'){S.tab='home';demoEnsure(true).then(()=>go('dash'))}else{S.tab='home';rDash()}break;
    case 'tour-start':S.tourDone=false;try{localStorage.removeItem('wfb-tourdone')}catch(e){}S.tab='home';rDash();break;
    case 'dplan':WFB.billing.endNow().then(syncAccount).then(()=>{closeModal();if(S.screen==='dash')rDash()});break;
    case 'dsample':fillSample();closeModal();show();break;
    case 'dreset':try{localStorage.removeItem('wfb-v4')}catch(e){}WFB.admin.resetDemo();{const ui=S.ui;S=def();S.ui=ui}go('landing');break;
    case 'tour-go':ti=0;tourStep();break;
    case 'tour-next':ti++;if(ti>=TOUR.length)endTour(true);else tourStep();break;
    case 'tour-back':ti=Math.max(0,ti-1);tourStep();break;
    case 'tour-skip':endTour(true);break;
  }
}
/* drag and drop for the Layout step (mouse and touch) */
(function(){let d=null;
  const commit=()=>{const big=[...document.querySelectorAll('.dzone[data-zone="big"] .dcard')].map(e=>e.dataset.key),ic=[...document.querySelectorAll('.dzone[data-zone="icon"] .dcard')].map(e=>e.dataset.key);
    const o=orderOf(S),seq=[...big,...ic];S.order=[...seq,...o.filter(k=>!seq.includes(k))];initSizes();big.forEach(k=>S.size[k]='big');ic.forEach(k=>S.size[k]='icon');S.sizeCustom=true;save();rWizard();preview()};
  document.addEventListener('pointerdown',e=>{const c=e.target.closest&&e.target.closest('.dcard');if(!c||e.target.closest('button'))return;d={c,x:e.clientX,y:e.clientY,on:false,id:e.pointerId}});
  document.addEventListener('pointermove',e=>{if(!d)return;if(!d.on){if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<6)return;d.on=true;const r=d.c.getBoundingClientRect();d.dx=e.clientX-r.left;d.dy=e.clientY-r.top;d.ph=document.createElement('div');d.ph.className='dph'+(d.c.classList.contains('big')?' big':'');d.ph.style.height=r.height+'px';d.ph.style.width=r.width+'px';d.c.after(d.ph);d.c.classList.add('drag');d.c.style.width=r.width+'px';document.body.classList.add('dragging')}
    e.preventDefault();d.c.style.left=(e.clientX-d.dx)+'px';d.c.style.top=(e.clientY-d.dy)+'px';
    d.c.style.visibility='hidden';const el=document.elementFromPoint(e.clientX,e.clientY);d.c.style.visibility='';const z=el&&el.closest('.dzone');if(!z)return;
    const cards=[...z.querySelectorAll('.dcard:not(.drag)')];let best=null,bd=1e9;cards.forEach(c=>{const r=c.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dd=Math.hypot(e.clientX-cx,e.clientY-cy);if(dd<bd){bd=dd;best={c,after:z.classList.contains('ic')?e.clientX>cx:e.clientY>cy}}});
    const emp=z.querySelector('.dze');if(emp)emp.remove();d.ph.className='dph'+(z.dataset.zone==='big'?' big':'');
    if(best){best.after?best.c.after(d.ph):best.c.before(d.ph)}else z.appendChild(d.ph)},{passive:false});
  const end=()=>{if(!d)return;const was=d.on;if(was){d.ph.replaceWith(d.c);d.c.classList.remove('drag');d.c.style.cssText='';document.body.classList.remove('dragging');commit()}d=null};
  document.addEventListener('pointerup',end);document.addEventListener('pointercancel',end);
  document.addEventListener('keydown',e=>{const c=e.target.closest&&e.target.closest('.dcard');if(!c||!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();const z=c.parentElement,sib=(e.key==='ArrowUp'||e.key==='ArrowLeft')?c.previousElementSibling:c.nextElementSibling;if(sib&&sib.classList.contains('dcard')){(e.key==='ArrowUp'||e.key==='ArrowLeft')?sib.before(c):sib.after(c);const k=c.dataset.key;commit();setTimeout(()=>{const n=document.querySelector(`.dcard[data-key="${k}"]`);n&&n.focus()},30)}});
})();
/* Final safety net: every phone card on screen shows ALL its buttons. If they don't fit, the card body shrinks a little instead of hiding anything. */
function fitPg(pg){const b=pg&&pg.querySelector(':scope > .pg-b');if(!b||!b.clientHeight)return;
  /* sizes come from layout (offsetHeight ignores entrance animations). Grow the card into empty space, or shrink it if it is too full,
     and keep the gap under the logo the same. */
  const set=z=>{if(z===1){b.style.zoom='';b.style.paddingTop='';b.style.paddingBottom='';pg.style.removeProperty('--gz');return}
    b.style.zoom=z;b.style.paddingTop=(pt/z)+'px';b.style.paddingBottom=(pb/z)+'px';if(z>1)pg.style.setProperty('--gz',Math.min(z,1.35));else pg.style.removeProperty('--gz')};
  b.style.zoom='';b.style.paddingTop='';b.style.paddingBottom='';pg.style.removeProperty('--gz');
  const cs=getComputedStyle(b),pt=parseFloat(cs.paddingTop)||0,pb=parseFloat(cs.paddingBottom)||0,gap=parseFloat(cs.rowGap||cs.gap)||0;
  const room=()=>{const z=parseFloat(b.style.zoom)||1,kids=[...b.children].filter(e=>getComputedStyle(e).display!=='none'&&getComputedStyle(e).position!=='absolute');
    const C=kids.reduce((a,e)=>{const m=getComputedStyle(e);return a+e.offsetHeight+(parseFloat(m.marginTop)||0)+(parseFloat(m.marginBottom)||0)},0)+gap*Math.max(0,kids.length-1);
    return {C,A:b.clientHeight-(pt+pb)/z}};
  let {C,A}=room();
  if(C<=A+1){let g=Math.min(1.45,(A/C)*.9);if(g<1.04)return;
    for(let i=0;i<8;i++){set(g);const r=room();if(r.C<=r.A*.97||g<=1.04)break;g=Math.max(1,g-.06)}
    if(g<=1.04)set(1);return}
  let z=Math.max(.5,(A/C)*.99);for(let i=0;i<6;i++){set(z);const r=room();if(r.C<=r.A+1||z<=.5)break;z=Math.max(.5,z-.04)}}
const SCRRO=typeof ResizeObserver!=='undefined'?new ResizeObserver(es=>es.forEach(e=>scaleScr(e.target))):null;
const fitAllPg=()=>{document.querySelectorAll('.scr').forEach(sc=>{if(SCRRO&&!sc.__ro){sc.__ro=1;SCRRO.observe(sc)}scaleScr(sc)});document.querySelectorAll('.pg:not(.pgw)').forEach(pg=>{if(!pg.closest('.scrv'))fitPg(pg)})};
(function(){let t=0;const q=()=>{cancelAnimationFrame(t);t=requestAnimationFrame(fitAllPg)};
  new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&(n.classList.contains('pg')||n.querySelector&&n.querySelector('.pg'))){q();return}}).observe(document.documentElement,{childList:true,subtree:true});
  addEventListener('resize',q);document.fonts&&document.fonts.ready.then(q);addEventListener('load',q);document.addEventListener('load',e=>{if(e.target.tagName==='IMG'&&e.target.closest('.pg'))q()},true)})();
function initSizes(){if(S.sizeCustom)return;const vis=visKeys(S);S.size={};vis.forEach(k=>{S.size[k]=sizeOf(S,k,vis)});S.sizedOnce=true;S.sizeCustom=true}
function fillSample(){
  const s=JSON.parse(JSON.stringify(SAMPLE));
  Object.assign(S,{cat:S.cat||s.cat,biz:s.biz,loc:s.loc,logo:s.logo,palette:[],colors:s.colors,links:s.links,labels:{...s.labels},hours:s.hours,look:s.look,prem:s.prem,order:s.order,size:s.size,sizedOnce:true,slugTouched:true});
  if(!S.user.name)S.user.name='Priya';if(!S.goal)S.goal='orders';
}
document.addEventListener('click',e=>{const ao=e.target.closest('#ao-wa');if(ao&&ao.getAttribute('aria-disabled')!=='true'){saveAddon();setTimeout(()=>{closeModal();toast('Opening WhatsApp','Send the message there. We’ll reply soon.','wa')},300);return}if(e.target.closest('a'))return;const el=e.target.closest('[data-act]');if(!el)return;if(el.dataset.act==='bgclose'){if(e.target===el)closeModal();return}e.preventDefault();act(el.dataset.act,el)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&document.querySelector('.fpv')){fpvClose();return}
  if(e.key==='Escape'){if($('#modal').innerHTML)closeModal();else if(ti!==-1)endTour(true)}
  if(e.key==='Enter'&&e.target.id==='m-q'){e.preventDefault();mapSearch()}
  if(e.key==='Backspace'&&e.target.id&&e.target.id.startsWith('otp')&&!e.target.value){const p=$('#otp'+(+e.target.id.slice(3)-1));p&&p.focus()}
});
document.addEventListener('focusout',e=>{
  const t=e.target;if(!t.id)return;
  if(t.id.startsWith('lb-')){const k=t.id.slice(3);if(!has(t.value)){delete S.labels[k];t.value=defLabel(S,k);preview();save()}}
  if(t.id==='f-slug'){S.touched['f-slug']=1;slugMsg()}
  if(/^(su-|wel-|f-name|f-mlink|l-|lb-|p-dom)/.test(t.id)&&has(t.value)){S.touched[t.id]=1;showErr(t.id)}
  if(/^(su-name|su-email|wel-name|f-name)$/.test(t.id)){S.touched[t.id]=1;showErr(t.id)}
});
function otpFill(d,from=0){const N=OTPN();d=String(d).replace(/\D/g,'');if(d.length>=N)from=0;for(let i=0;i<N;i++){const e=$('#otp'+i);if(!e)continue;if(i>=from&&d[i-from]!==undefined)e.value=d[i-from];}
  const all=Array.from({length:N},(_,i)=>($('#otp'+i)||{}).value||'').join('');const nx=$('#otp'+Math.min(N-1,from+d.length));if(nx)nx.focus();if(all.length===N&&/^\d+$/.test(all))$('#otpForm').requestSubmit()}
document.addEventListener('paste',e=>{const t=e.target;if(t&&t.id&&/^otp\d$/.test(t.id)){const d=(e.clipboardData||window.clipboardData).getData('text').replace(/\D/g,'');if(d.length>1){e.preventDefault();otpFill(d,+t.id.slice(3))}}});
document.addEventListener('input',e=>{
  const t=e.target,k=t.dataset.k;
  if(t.hasAttribute&&t.hasAttribute('data-ao')){aoUpdate();return}
  if(t.id&&/^otp\d$/.test(t.id)){const d=t.value.replace(/\D/g,'');if(d.length>1){otpFill(d,+t.id.slice(3));return}t.value=d.slice(-1);if(t.value){const n=$('#otp'+(+t.id.slice(3)+1));n?n.focus():$('#otpForm').requestSubmit()}return}
  if(!k)return;
  let v=t.value;
  if(k==='biz.slug'){v=slugify(v);t.value=v;S.slugTouched=true}
  if(k==='links.whatsapp'||k==='links.phone'){const sel=t.closest('.phf')&&t.closest('.phf').querySelector('select.cc'),cc=sel?sel.value:'91';if(cc==='91'){const d=mobDigits(v).slice(0,10);v=d.length>5?d.slice(0,5)+' '+d.slice(5):d}else{v=v.replace(/\D/g,'').slice(0,14)}if(t.value!==v)t.value=v;v=joinPhone(cc,v)}
  setPath(S,k,v);
  if(k==='loc.link'&&has(v)){S.loc.lat=null;S.loc.lng=null}
  if(k==='biz.name'&&!S.slugTouched){S.biz.slug=slugify(v);const sl=$('#f-slug');if(sl)sl.value=S.biz.slug}
  if(k.startsWith('links.')){const key=k.slice(6),row=$('#row-'+key);row&&row.classList.toggle('fill',has(v));const n=filled(),c=cat(),m=$('.meter i'),ct=$('#lcount');if(m)m.style.width=Math.min(100,n/c.links.length*100)+'%';if(ct)ct.innerHTML=`<span>${n} of ${c.links.length} added</span><span>${n>=3?'Looking great':'Add at least 3'}</span>`;const le=$('#links-err');if(le&&has(v))le.textContent=''}
  if(k==='colors.accent')$$('.swb').forEach(b=>b.classList.remove('on'));
  if(t.id&&S.touched[t.id])showErr(t.id);
  if(S.screen==='wizard'){preview();if(k.startsWith('biz.')||k.startsWith('loc.'))slugMsg()}
  if(S.screen==='quick')qkInput(k);
  if(S.screen==='dash'&&S.tab==='card'&&t.closest&&t.closest('.dsform')){preview();dsDirty()}
  save();
});
document.addEventListener('toggle',e=>{if(e.target&&e.target.id==='qkMore'){S.qmore=e.target.open;save()}},true);
document.addEventListener('change',e=>{const t=e.target;if(!t.matches||!t.matches('select.cc'))return;const box=t.closest('.phf'),inp=box&&box.querySelector('input'),cv=box&&box.querySelector('.ccv');if(cv)cv.textContent=((CC.find(x=>x[0]===t.value)||['','🌐'])[1])+' +'+t.value;S.ccDef=t.value;if(inp){inp.maxLength=t.value==='91'?11:15;inp.placeholder=t.value==='91'?'98765 43210':'Phone number';inp.dispatchEvent(new Event('input',{bubbles:true}));inp.focus()}save()});
document.addEventListener('change',async e=>{
  const t=e.target;
  try{
    if(t.id==='q-logo'&&t.files[0]){const cr=await cropLogo(t.files[0]);t.value='';if(!cr)return;const {url:u,c}=cr;S.logo=u;S.palette=extract(c);if(S.palette.length){const best=S.palette.find(h=>{const [r,g,b]=hex2(h);return Math.max(r,g,b)-Math.min(r,g,b)>60})||S.palette[0];S.colors.accent=best}save();rQuick()}
    if(t.id==='q-call'){S.qcall=t.checked;S.links.phone=t.checked?S.links.whatsapp:'';save();qkPreview()}
    if(t.id==='f-logo'&&t.files[0]){const cr=await cropLogo(t.files[0]);t.value='';if(!cr)return;const {url:u,c}=cr;S.logo=u;S.palette=extract(c);if(S.palette.length){const best=S.palette.find(h=>{const [r,g,b]=hex2(h);return Math.max(r,g,b)-Math.min(r,g,b)>60})||S.palette[0];S.colors.accent=best}rWizard();toast('Logo added','We matched your page colours to it.','palette')}
    if(t.id==='f-bg'&&t.files[0]){const {url:u}=await readImg(t.files[0],900,'image/jpeg',.8);S.look.bg=u;rWizard()}
    if(t.id==='p-photo'&&t.files[0]){const {url:u}=await readImg(t.files[0],1080,'image/jpeg',.78);S.prem.photo=u;rWizard()}
    if(t.id==='p-video'&&t.files[0]){const f=t.files[0];if(f.size>20*1024*1024){toast('That video is too big','Please use an MP4 or WebM under 20 MB.','video');return}if(S.prem.video&&S.prem.video.startsWith('blob:'))URL.revokeObjectURL(S.prem.video);S.prem.video=URL.createObjectURL(f);VIDEO_FILE=f;rWizard()}
    if(t.id==='f-color')rWizard();
  }catch(err){toast('Couldn’t read that file','Try a PNG or JPG image, or an MP4 video.','img')}
  save();
});
['dragover','dragleave','drop'].forEach(n=>document.addEventListener(n,e=>{const d=e.target.closest&&e.target.closest('.drop');if(!d)return;e.preventDefault();d.classList.toggle('over',n==='dragover');if(n==='drop'&&e.dataTransfer.files[0]){const inp=d.querySelector('input');const dt=new DataTransfer();dt.items.add(e.dataTransfer.files[0]);inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}))}}));
document.addEventListener('submit',e=>{
  e.preventDefault();const f=e.target;
  if(f.id==='emailForm'){if(!validateAll(S.authMode==='login'?['su-email']:['su-name','su-email']))return;sendCode(false,f)}
  if(f.id==='otpForm'){const N=OTPN(),code=Array.from({length:N},(_,i)=>$('#otp'+i).value).join('');if(!new RegExp('^\\d{'+N+'}$').test(code)){$('#otp-err').textContent=`Enter all ${N} digits.`;return}verifyCode(code,f)}
  if(f.id==='gDemo'){googleDemo(f)}
  if(f.id==='qkForm0'){qkNext0(f)}
  if(f.id==='qkLnForm'){qkLnSave(f)}
  if(f.id==='qkTagForm'){S.biz.tagline=($('#q-tag').value||'').trim();closeModal()}
  if(f.id==='qkFormO'){const L=qL(),v=($('#q-other').value||'').trim();if(v.length<3){$('#fe-q-other').textContent=L.oErr;$('#q-other').focus();return}S.catOther=v;S.qtagAuto=S.qtagAuto||!has(S.biz.tagline);qkApplyCat('other');S.qother=false;S.qstep=2;save();rQuick();scrollTo(0,0)}
  if(f.id==='profForm'){saveProfile(f)}
  if(f.id==='custRev'){custReviewSubmit(f)}
  if(f.id==='revForm'){if(!S.rs){$('#fe-rs').textContent='Tap the stars to give a rating.';return}const tx=$('#rv-text').value.trim(),nm=$('#rv-name').value.trim()||'A customer';if(tx.length<5){$('#fe-rv-text').textContent='Write at least a few words.';return}WFB.reviews.add(S.biz.slug,{stars:S.rs,text:tx,name:nm}).then(r=>{S.reviews.unshift({id:r.id,stars:r.stars,text:r.text,name:r.name,ok:false});closeModal();toast('New review waiting','Approve it to show it on your wall.','star');S.tab='reviews';if(S.screen==='dash')rDash();save()}).catch(e=>toast('Couldn’t post the review',e.message,'x'))}
});
addEventListener('resize',()=>{if(ti>=0)tourStep()});

/* =====================================================================
   BACKEND WIRING — login, database, payments, notifications, account.
   Everything goes through window.WFB (assets/js/backend.js), which runs
   in demo mode (this browser) until keys are pasted in config.js.
   ===================================================================== */
let VIDEO_FILE=null,VIEWROW=null,LASTREF=0;
const fmtD=d=>d?new Date(d).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}):'';
const fmtDT=d=>d?new Date(d).toLocaleString('en-IN',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}):'';
function busy(el,txt){if(!el||!el.tagName)return()=>{};const h=el.innerHTML,d=el.disabled;el.disabled=true;el.classList.add('busy');el.innerHTML=`<span class="spin"></span>${esc(txt)}`;return()=>{el.disabled=d;el.classList.remove('busy');el.innerHTML=h}}
const errMsg=e=>(e&&e.message)||'Please try again.';

/* ----- page data <-> app state (what is stored in the database) ----- */
function pageData(){
  const L={};LKEYS.forEach(k=>{if(has(S.links[k]))L[k]=S.links[k].trim()});
  return {v:2,cat:S.cat,goal:S.goal,biz:{...S.biz},loc:{...S.loc},logo:S.logo,palette:S.palette,colors:{...S.colors},links:L,labels:{...S.labels},hours:{...S.hours},look:{...S.look},prem:{...S.prem},order:[...(S.order||[])],size:{...S.size},sizedOnce:S.sizedOnce,sizeCustom:!!S.sizeCustom};
}
/* Data from the database is untrusted: only allow safe image URLs, colours and known options */
const SAFE_MEDIA=/^(data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+\/=]+|https:\/\/[^\s"'()<>\\]+|blob:[^\s"'()<>\\]+)$/;
const SAFE_VIDEO=/^(https:\/\/[^\s"'()<>\\]+|blob:[^\s"'()<>\\]+)$/;
function cleanPage(d){
  d=JSON.parse(JSON.stringify(d||{}));
  const m=v=>typeof v==='string'&&SAFE_MEDIA.test(v)?v:'';
  d.logo=m(d.logo);d.look=d.look||{};d.look.bg=m(d.look.bg);d.prem=d.prem||{};d.prem.photo=m(d.prem.photo);
  d.prem.video=typeof d.prem.video==='string'&&SAFE_VIDEO.test(d.prem.video)?d.prem.video:'';
  d.colors=d.colors||{};if(!/^#[0-9a-f]{3,8}$/i.test(d.colors.accent||''))d.colors.accent='#e23d4b';
  if(!THEMES.some(t=>t[0]===d.look.theme))d.look.theme='night';
  if(!FONTS.some(f=>f[0]===d.look.font))d.look.font='jakarta';
  d.look.pat=Math.max(0,Math.min(9,+d.look.pat||0));
  if(!CATS.some(c=>c.id===d.cat))d.cat='shop';
  if(!['none','photo','video'].includes(d.prem.bg))d.prem.bg='none';
  d.prem.trans=transOf(d.prem.trans);if(!IDUR.some(x=>x[0]===d.prem.idur))d.prem.idur='short';
  d.palette=(d.palette||[]).filter(h=>/^#[0-9a-f]{6}$/i.test(h));
  d.order=(d.order||[]).filter(k=>LKEYS.includes(k)||k==='maps');
  return d;
}
function applyPage(st,raw){
  const d=cleanPage(raw),D=def();
  st.cat=d.cat||st.cat;st.goal=d.goal||st.goal;
  ['biz','loc','colors','labels','hours','look','prem'].forEach(k=>st[k]=Object.assign(D[k],d[k]||{}));
  st.links=Object.assign(D.links,d.links||{});st.logo=d.logo||'';st.palette=d.palette||[];
  st.order=d.order||[];st.size=d.size||{};st.sizedOnce=!!d.sizedOnce;st.sizeCustom=!!d.sizeCustom;st.slugTouched=true;
  return st;
}

/* ----- auth ----- */
async function sendCode(resend,form){
  const email=S.user.email.trim().toLowerCase(),btn=form?form.querySelector('button[type=submit]'):null,done=busy(btn,'Sending…');
  const er=$('#su-err');if(er)er.textContent='';
  try{
    const r=await WFB.auth.sendOtp(email,S.user.name.trim());
    S.user.email=email;S.demoCode=r&&r.demoCode||'';S.otp=true;save();rSignup();
    toast(resend?'New code sent':'Code sent',WFB.live?'Check your inbox and spam folder.':`Demo mode: your code is ${S.demoCode}`,'mail');
  }catch(e){done();if(er)er.textContent=errMsg(e);else toast('Couldn’t send the code',errMsg(e),'x')}
}
async function verifyCode(code,form){
  const done=busy(form.querySelector('button[type=submit]'),'Checking…');
  try{const r=await WFB.auth.verifyOtp(S.user.email,code);await afterLogin(r)}
  catch(e){done();$('#otp-err').textContent=errMsg(e);$$('.otp input').forEach(i=>i.value='');$('#otp0')?.focus()}
}
function googleLogin(){
  if(WFB.live){WFB.auth.google().catch(e=>toast('Google sign-in failed',errMsg(e),'x'));return}
  modal(`<span class="tag pend">Demo mode</span><h2 style="margin-top:8px">Continue with Google</h2><p class="hint">Google sign-in is simulated until you paste your keys. In live mode this opens Google’s own account chooser.</p>
  <form id="gDemo" style="display:grid;gap:12px;margin-top:16px" novalidate>
    <label class="f">Name on the Google account<input id="gd-name" value="${esc(S.user.name||'Priya')}" maxlength="40" autocomplete="name"></label>
    <label class="f">Gmail address<input id="gd-email" type="email" value="${esc(S.user.email||'priya@gmail.com')}" autocomplete="email"></label>
    <div class="err" id="gd-err"></div><button class="btn wide" type="submit">Continue as this account</button></form>`);
}
async function googleDemo(f){
  const name=$('#gd-name').value.trim(),email=$('#gd-email').value.trim();
  if(VAL.email(email)){$('#gd-err').textContent=VAL.email(email);return}
  const done=busy(f.querySelector('button'),'Signing in…');
  try{S.user.name=S.user.name||name;const r=await WFB.auth.google({email,name});closeModal();await afterLogin(r)}catch(e){done();$('#gd-err').textContent=errMsg(e)}
}
async function afterLogin(res){
  const u=res.user;if(!u)return;
  if(S.ownerId&&S.ownerId!==u.id){const ui=S.ui;S=def();S.ui=ui}
  S.uid=u.id;S.ownerId=u.id;S.user.email=u.email;if(!has(S.user.name)&&u.name)S.user.name=u.name;
  let pg=null;try{pg=await WFB.pages.mine()}catch(e){}
  if(pg){applyPage(S,pg.data);S.pageId=pg.id;S.published=!!pg.published}else{S.pageId=null;S.published=false}
  await syncAccount();
  if(S.profile&&has(S.profile.name)&&!has(S.user.name))S.user.name=S.profile.name;
  S.otp=false;S.demoCode='';S.askName=!has(S.user.name);save();
  if(S.quickPending&&!pg&&has(S.biz.name)){S.quickPending=false;save();return publish(null)}
  S.quickPending=false;
  if(S.published){S.tab='home';go('dash',{t:`Welcome back${S.user.name?', '+S.user.name.split(' ')[0]:''}`,b:'You’re logged in.',i:'check'})}
  else if(pg||(S.biz.name&&S.cat)){S.step=S.step||0;go('wizard')}
  else go('quick');
}
async function syncAccount(){
  try{
    const [p,b]=await Promise.all([WFB.profile.get(),WFB.billing.get()]);
    if(p){S.profile={name:p.name||'',email:p.email||S.user.email,phone:p.phone||'',notify_email:p.notify_email!==false,notify_whatsapp:!!p.notify_whatsapp,role:p.role||'user',created_at:p.created_at,trial_ends_at:p.trial_ends_at};if(!has(S.user.name)&&has(p.name))S.user.name=p.name}
    const s=b.subscription;
    S.sub=s?{tier:s.tier,cycle:s.cycle,end:s.current_end,cancel:!!s.cancel_at_period_end,amount:s.amount,currency:s.currency||'INR'}:null;
    S.plan=s?s.cycle:'';S.tier=s?s.tier:'';S.payments=b.payments||[];
    if(WFB.live&&p&&p.trial_ends_at){const total=(WFB.config.TRIAL_DAYS||7)+(p.bonus_claimed?3:0),lft=Math.ceil((new Date(p.trial_ends_at)-Date.now())/864e5);S.bonus=!!p.bonus_claimed;S.day=Math.max(0,total-lft)}
    save();
  }catch(e){console.warn('[sync]',e)}
}
async function logout(){try{await WFB.auth.signOut()}catch(e){}const ui=S.ui;S=def();S.ui=ui;save();go('landing',{t:'Logged out',b:'See you soon.',i:'check'})}

/* ----- build, publish, save ----- */
async function nextStep(el){
  if(!validStep())return;
  if(S.step===0){
    const done=busy(el,'Checking link…');let ok=false;try{ok=await WFB.pages.slugFree(S.biz.slug)}catch(e){toast('Couldn’t check your link',errMsg(e),'x')}done();
    if(!ok){const m=$('#slugmsg');if(m){m.className='err';m.textContent=`“${S.biz.slug}” is taken. Try another one.`}$('#f-slug')?.focus();return}
  }
  if(S.step<5){S.step++;S.maxStep=Math.max(S.maxStep,S.step);rWizard();scrollTo(0,0);return}
  if(S.editing)return saveEdit(el);
  return publish(el);
}
async function publish(el){
  const done=busy(el,'Publishing…');
  try{
    const og=await makeOG(S).catch(()=>''),first=!S.published;
    const pg=await WFB.pages.save(pageData(),{publish:true,og,first,video:VIDEO_FILE});
    S.pageId=pg.id;S.published=true;if(!WFB.live)S.day=0;S.party=true;
    if(WFB.live&&pg.data)applyPage(S,pg.data);
    await syncAccount();go('live');
  }catch(e){done();toast('Couldn’t publish',errMsg(e),'x')}
}
async function saveEdit(el){
  if(S.designDirty)return askDesign(()=>saveEdit(el),true);
  const done=busy(el,'Saving…');
  try{
    const og=await makeOG(S).catch(()=>'');
    const pg=await WFB.pages.save(pageData(),{og,video:VIDEO_FILE});
    if(WFB.live&&pg.data)applyPage(S,pg.data);
    S.editing=false;S.tab='card';go('dash',{t:'Changes saved',b:'Your page is updated.',i:'check'});
  }catch(e){done();toast('Couldn’t save',errMsg(e),'x')}
}
/* Link preview image (1200×630) made in the browser on every publish/save.
   The Worker puts its URL in og:image, so WhatsApp/Instagram show this shop’s own thumbnail. */
function makeOG(st){return new Promise(res=>{
  const W=1200,H=630,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),a=st.colors.accent||'#e23d4b';
  const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,mix(a,'#120818',.9));g.addColorStop(1,mix(a,'#120818',.45));x.fillStyle=g;x.fillRect(0,0,W,H);
  x.globalAlpha=.10;x.fillStyle='#fff';for(let i=0;i<7;i++){x.beginPath();x.arc(W-120-i*40,90+i*70,200-i*18,0,7);x.fill()}x.globalAlpha=1;
  const draw=img=>{
    /* logo as a rounded square, the same shape as on the card */
    const S2=228,lx=96,ly=H/2-S2/2,rad=S2*.26,box=(px,py,w,h,r)=>{x.beginPath();x.roundRect?x.roundRect(px,py,w,h,r):x.rect(px,py,w,h)};
    x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=30;x.shadowOffsetY=10;box(lx-7,ly-7,S2+14,S2+14,rad+6);x.fillStyle=mix(a,'#120818',.82);x.fill();x.restore();
    x.save();box(lx,ly,S2,S2,rad);x.fillStyle='#fff';x.fill();x.clip();
    if(img){const k=Math.max(S2/img.width,S2/img.height),w=img.width*k,h=img.height*k;x.drawImage(img,lx+(S2-w)/2,ly+(S2-h)/2,w,h)}
    else{x.fillStyle=a;x.fillRect(lx,ly,S2,S2);x.fillStyle=onC(a);x.font='700 84px Outfit, system-ui, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(initials(st.biz.name),lx+S2/2,ly+S2/2+4)}
    x.restore();
    const tx=420,ink='#ffffff';x.textAlign='left';x.textBaseline='alphabetic';x.fillStyle=ink;
    const fit=(t,size,maxW,wt)=>{let s=size;do{x.font=`${wt} ${s}px Outfit, system-ui, sans-serif`;s-=2}while(x.measureText(t).width>maxW&&s>24);return s};
    const nm=st.biz.name||'Your business';fit(nm,76,W-tx-70,700);x.fillText(nm,tx,H/2-30);
    if(has(st.biz.tagline)){x.globalAlpha=.85;fit(st.biz.tagline,34,W-tx-70,400);x.fillText(st.biz.tagline,tx,H/2+28);x.globalAlpha=1}
    const area=shortAddr(st.loc.address);
    const chips=[has(st.links.whatsapp)?'WhatsApp':'',has(st.links.phone)?'Call':'',hasLoc(st)?'Directions':''].filter(Boolean).concat(area?[area]:[]).slice(0,4);let cxp=tx;x.font='600 24px Outfit, system-ui, sans-serif';
    chips.forEach(t=>{const w=x.measureText(t).width+36;x.fillStyle='rgba(255,255,255,.16)';x.beginPath();x.roundRect?x.roundRect(cxp,H/2+64,w,46,23):x.rect(cxp,H/2+64,w,46);x.fill();x.fillStyle='#fff';x.fillText(t,cxp+18,H/2+95);cxp+=w+12});
    x.globalAlpha=.75;x.font='500 26px Outfit, system-ui, sans-serif';x.fillText(url(st),tx,H-60);x.globalAlpha=1;
    res(c.toDataURL('image/jpeg',.82));
  };
  if(st.logo){const im=new Image();im.crossOrigin='anonymous';im.onload=()=>draw(im);im.onerror=()=>draw(null);im.src=st.logo}else draw(null);
})}

/* ----- dashboard data: real stats, reviews, notifications ----- */
const realOn=()=>!!S.real&&(WFB.live||S.real.views>0||Object.keys(S.real.taps||{}).length>0);
const hasStats=()=>realOn()?(S.real.views>0||Object.values(S.real.taps||{}).some(Boolean)):S.day>0;
function realStats(){const r=S.real,t=r.taps||{};return {arr:(r.days||[]).map((d,i)=>({k:i,v:d.v})),tot:r.views||0,wa:t.whatsapp||0,call:t.phone||0,maps:t.maps||0,ig:t.instagram||0,upi:t.upi||0}}
async function loadBell(){try{const n=await WFB.notify.list();S.notes=n;S.unread=n.filter(x=>!x.read).length;const b=$('.bell');if(b)b.innerHTML=I('bell')+(S.unread?`<i>${S.unread>9?'9+':S.unread}</i>`:'')}catch(e){}}
async function dashRefresh(force){
  if(!force&&Date.now()-LASTREF<15000){return}
  LASTREF=Date.now();
  loadBell();
  if(!S.pageId)return;
  try{
    const [st,rv]=await Promise.all([WFB.events.stats(S.pageId,7),WFB.reviews.list(S.pageId)]);
    const before=JSON.stringify([S.real,S.reviews]);
    S.real=st;S.reviews=(rv||[]).map(r=>({id:r.id,stars:r.stars,text:r.text,name:r.name,ok:!!r.approved,hidden:!!r.hidden}));
    if(JSON.stringify([S.real,S.reviews])!==before&&S.screen==='dash'&&['home','stats','reviews'].includes(S.tab)&&!$('#modal').innerHTML){const m=$('#dmain');if(m){m.innerHTML=tabHTML();fillLive()}}
    save();
  }catch(e){console.warn('[dash]',e)}
}
async function bellModal(){
  await loadBell();const n=S.notes||[];
  modal(`<h2>Notifications</h2><p class="hint">Messages about your page, trial and payments.</p><div class="nlist">${n.length?n.map(x=>`<div class="nitem${x.read?'':' new'}"><span class="ti">${I(x.icon||'bell')}</span><div><b>${esc(x.title)}</b><p>${esc(x.body)}</p><small>${fmtDT(x.created_at)}</small></div></div>`).join(''):`<div class="box empty"><span class="eic">${I('bell')}</span><h3>All caught up</h3><p>We’ll let you know about visits, reviews and payments.</p></div>`}</div>`);
  if(S.unread){WFB.notify.markRead().then(()=>{S.unread=0;const b=$('.bell');if(b)b.innerHTML=I('bell')})}
}
async function outboxModal(){
  const o=await WFB.notify.outbox();
  modal(`<span class="tag pend">Demo mode</span><h2 style="margin-top:8px">Demo inbox</h2><p class="hint">Emails and WhatsApp messages the live app would send. In live mode Brevo/Resend and the WhatsApp Cloud API deliver these.</p><div class="nlist">${o.length?o.slice(0,40).map(m=>`<div class="nitem"><span class="ti">${I(m.channel==='whatsapp'?'wa':'mail')}</span><div><small>${m.channel==='whatsapp'?'WhatsApp':'Email'} to ${esc(m.to)} · ${fmtDT(m.created_at)}</small><b>${esc(m.subject)}</b><p>${esc(m.body)}</p></div></div>`).join(''):'<p class="note">Nothing sent yet.</p>'}</div>`);
}
function reviewLink(){return WFB.live?WFB.pageURL(S.biz.slug)+'#review':ROOT+'view?s='+encodeURIComponent(S.biz.slug)+'#review'}

/* ----- payments ----- */
async function livePay(el){
  const done=busy(el,'Opening checkout…');
  try{
    await WFB.billing.checkout({tier:S.pickTier,cycle:S.billing||'monthly',currency:S.cur,prefill:{name:S.user.name,email:S.user.email,phone:S.profile&&S.profile.phone}});
    closeModal();toast('Payment received','Activating your plan…','crown');
    for(let i=0;i<6;i++){await syncAccount();if(S.plan)break;await new Promise(r=>setTimeout(r,1500))}
    paidDone();
  }catch(e){done();if(!/cancel/i.test(errMsg(e)))toast('Payment didn’t go through',errMsg(e),'x')}
}
async function demoPay(el){
  const done=busy(el,'Processing…');
  try{await WFB.billing.checkout({tier:S.pickTier,cycle:S.billing||'monthly',currency:S.cur,method:S.pm||'upi'});await syncAccount();closeModal();paidDone()}
  catch(e){done();toast('Payment failed',errMsg(e),'x')}
}
function paidDone(){
  confetti();toast(S.tier==='premium'?'Welcome to Premium':'You’re on Basic',S.tier==='premium'?'Every Premium feature stays on your page. Receipt sent to your email.':'Your page stays live. Receipt sent to your email.','crown');
  loadBell();if(S.screen==='dash')rDash();else if(S.screen==='wizard')rWizard();save();
}
function cancelSub(){modal(`<h2>Cancel subscription?</h2><p class="hint">Your page keeps all features until ${fmtD(S.sub&&S.sub.end)}. After that it moves to a 3-day grace period, then pauses. You can come back anytime.</p><div class="acts" style="margin-top:18px"><button class="btn ghost" data-act="close">Keep my plan</button><button class="btn" data-act="cancel-go">Cancel at period end</button></div>`)}
async function cancelGo(){try{await WFB.billing.cancel();await syncAccount();closeModal();toast('Subscription cancelled',`You keep your plan until ${fmtD(S.sub&&S.sub.end)}.`,'check');loadBell();rDash()}catch(e){toast('Couldn’t cancel',errMsg(e),'x')}}
function receipt(id){
  const p=(S.payments||[]).find(x=>x.id===id);if(!p)return;const C=WFB.config,amt=WFB.money(p.amount,p.currency);
  const gst=has(C.GSTIN),base=gst?(p.amount/1.18):p.amount,tax=p.amount-base;
  const h=`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Receipt ${esc(p.invoice_no||'')}</title><style>body{font:15px/1.5 system-ui,sans-serif;max-width:640px;margin:40px auto;padding:0 20px;color:#1d1b2e}h1{font-size:22px;margin:0}table{width:100%;border-collapse:collapse;margin:22px 0}td,th{padding:10px;border-bottom:1px solid #e4e0ee;text-align:left}td:last-child,th:last-child{text-align:right}.m{color:#6a6580;font-size:13px}button{padding:10px 16px;border-radius:10px;border:0;background:#1d1b2e;color:#fff;font-weight:600;cursor:pointer}@media print{button{display:none}}</style></head><body>
  <h1>${gst?'Tax invoice':'Payment receipt'}</h1><p class="m">${esc(C.LEGAL_NAME||'WallForBizz')}<br>${esc(C.LEGAL_ADDRESS||'')}${gst?'<br>GSTIN: '+esc(C.GSTIN):''}</p>
  <p><b>No:</b> ${esc(p.invoice_no||p.id)}<br><b>Date:</b> ${fmtD(p.created_at)}<br><b>Billed to:</b> ${esc(S.user.name)} · ${esc(S.user.email)}</p>
  <table><tr><th>Description</th><th>Amount</th></tr><tr><td>${esc(p.description||'WallForBizz subscription')}<br><span class="m">SAC 998319 · ${esc(url())}</span></td><td>${WFB.money(base.toFixed(2),p.currency)}</td></tr>${gst?`<tr><td>GST 18%</td><td>${WFB.money(tax.toFixed(2),p.currency)}</td></tr>`:''}<tr><th>Total paid</th><th>${amt}</th></tr></table>
  <p class="m">Payment ID: ${esc(p.provider_payment_id||'')} · Method: ${esc(p.method||'')}${gst?'':'<br>Not registered under GST; no GST charged.'}${WFB.live?'':'<br><b>Demo receipt — no money was taken.</b>'}</p><button onclick="print()">Print or save as PDF</button></body></html>`;
  const w=open('','_blank');if(!w){toast('Allow pop-ups','Your browser blocked the receipt window.','x');return}w.document.write(h);w.document.close();
}

/* ----- account ----- */
function accountHTML(){
  const p=S.profile||{},pays=S.payments||[],adminBtn=(p.role==='admin'||!WFB.live)?`<button class="btn sm soft" data-act="admin">${I('sliders')}Admin panel</button>`:'';
  return `<h1>Account</h1><div class="g2"><div style="display:grid;gap:18px;align-content:start">
  <div class="box"><h2>Profile</h2><form id="profForm" style="display:grid;gap:12px;margin-top:12px" novalidate>
    <label class="f">Your name<input id="pf-name" value="${esc(p.name||S.user.name)}" maxlength="40" autocomplete="name"></label>
    <label class="f">Email<input value="${esc(S.user.email)}" disabled></label>
    <label class="f"><span>WhatsApp number <span class="opt">for alerts</span></span><input id="pf-phone" inputmode="tel" value="${esc(p.phone||S.links.whatsapp||'')}" placeholder="98765 43210" maxlength="14"></label><div class="fe" id="fe-pf-phone"></div>
    <label class="sw"><input type="checkbox" id="pf-em" ${p.notify_email!==false?'checked':''}><span></span>Email me about trial, payments and reviews</label>
    <label class="sw"><input type="checkbox" id="pf-wa" ${p.notify_whatsapp?'checked':''}><span></span>Send important alerts on WhatsApp</label>
    <button class="btn sm" type="submit" style="justify-self:start">Save</button></form></div>
  <div class="box"><h2>Your data</h2><p class="note" style="font-size:14px;margin:6px 0 14px">Download everything we store about you, or delete your account and page for good.</p>
    <div class="acts"><button class="btn sm soft" data-act="export">${I('copy')}Download my data</button><button class="btn sm ghost" data-act="delete-acct">Delete account</button></div></div>
  </div><div style="display:grid;gap:18px;align-content:start">
  <div class="box"><h2>Plan and payments</h2><p class="hint" style="margin:6px 0 12px">${S.plan?`${S.tier==='premium'?'Premium':'Basic'} · ${S.plan} · ${S.sub&&S.sub.cancel?'ends':'renews'} ${fmtD(S.sub&&S.sub.end)}`:status()==='trial'?`Free trial · ${left()} day${left()===1?'':'s'} left`:'No active plan'}</p>
    <div class="acts" style="margin-top:0"><button class="btn sm" data-act="${S.plan?'upgrade':'paywall'}">${S.plan?'Change plan':'Choose a plan'}</button>${S.sub&&!S.sub.cancel?`<button class="btn sm ghost" data-act="cancel-sub">Cancel</button>`:''}</div>
    ${pays.length?`<div class="ptable">${pays.map(x=>`<div><span><b>${esc(x.description||'Subscription')}</b><small>${fmtD(x.created_at)} · ${esc(x.invoice_no||'')}</small></span><b>${WFB.money(x.amount,x.currency)}</b><button class="btn sm soft" data-act="receipt:${esc(x.id)}">Receipt</button></div>`).join('')}</div>`:'<p class="note" style="margin-top:12px">No payments yet.</p>'}</div>
  <div class="box"><h2>Session</h2><p class="note" style="font-size:14px;margin:6px 0 14px">Signed in as <b>${esc(S.user.email)}</b> · ${WFB.live?'Live':'Demo mode (data stays in this browser)'}</p><div class="acts"><button class="btn sm ghost" data-act="logout">Log out</button>${adminBtn}</div></div>
  </div></div>`;
}
async function saveProfile(f){
  const name=$('#pf-name').value.trim(),ph=$('#pf-phone').value.trim(),fe=$('#fe-pf-phone');fe.textContent='';
  if(ph&&VAL.mob(ph)){fe.textContent=VAL.mob(ph);return}
  if($('#pf-wa').checked&&!ph){fe.textContent='Add your WhatsApp number to get WhatsApp alerts.';return}
  const done=busy(f.querySelector('button[type=submit]'),'Saving…');
  try{await WFB.profile.update({name,phone:ph?mobDigits(ph):'',notify_email:$('#pf-em').checked,notify_whatsapp:$('#pf-wa').checked});if(name)S.user.name=name;await syncAccount();done();toast('Saved','Your profile is updated.','check')}catch(e){done();toast('Couldn’t save',errMsg(e),'x')}
}
async function exportData(){
  try{const d=await WFB.account.exportData();const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d,null,2)],{type:'application/json'}));a.download='wallforbizz-my-data.json';document.body.appendChild(a);a.click();a.remove();toast('Download started','Your data is in wallforbizz-my-data.json.','copy')}catch(e){toast('Couldn’t export',errMsg(e),'x')}
}
function deleteModal(){modal(`<h2>Delete your account?</h2><p class="hint">This removes your page, reviews, stats and account. ${S.sub?'Your subscription is cancelled too. ':''}This can’t be undone.</p><label class="f" style="margin-top:16px">Type DELETE to confirm<input id="del-ok" autocomplete="off"></label><div class="err" id="del-err"></div><button class="btn wide" style="margin-top:14px;background:#d6455d" data-act="delete-go">Delete everything</button>`)}
async function deleteAccount(){
  if(($('#del-ok')||{}).value!=='DELETE'){$('#del-err').textContent='Type DELETE in capitals.';return}
  try{await WFB.account.deleteAccount();const ui=S.ui;S=def();S.ui=ui;save();go('landing',{t:'Account deleted',b:'Your page and data have been removed.',i:'check'})}catch(e){$('#del-err').textContent=errMsg(e)}
}
function saveAddon(){
  const v=id=>{const e=document.getElementById(id);return e?e.value.trim():''};
  WFB.addons.request({items:aoSel().map(id=>ADDONS.find(a=>a[0]===id)[2]),name:v('ao-name'),business:v('ao-biz'),city:v('ao-city'),notes:v('ao-notes')}).then(()=>{S.addons=[];save();const m=$('#addonsMount');if(m)m.innerHTML=addonsHTML('page');loadBell()}).catch(()=>{});
}
/* Demo controls can jump straight to the dashboard: make a demo login + page first */
async function demoEnsure(needPage){
  if(WFB.live)return;
  let me=await WFB.auth.session();
  if(!me){const r=await WFB.auth.google({email:'priya@gmail.com',name:'Priya'});me=r.user}
  if(S.ownerId!==me.id){const ui=S.ui;S=def();S.ui=ui}
  S.uid=me.id;S.ownerId=me.id;S.user.email=me.email;if(!has(S.user.name))S.user.name=me.name;
  if(needPage){
    const pg=await WFB.pages.mine();
    if(pg&&pg.published){applyPage(S,pg.data);S.pageId=pg.id;S.published=true}
    else{if(!S.biz.name)fillSample();const p=await WFB.pages.save(pageData(),{publish:true,og:await makeOG(S).catch(()=>'')});S.pageId=p.id;S.published=true}
  }
  await syncAccount();save();
}

/* ----- public page viewer (view?s=slug, or injected by the Worker) ----- */
async function startViewer(){
  if(location.hash.startsWith('#p='))return openViewer(location.hash.slice(3));
  const slug=new URLSearchParams(location.search).get('s')||(window.__WFB_SLUG__||'');
  let row=window.__WFB_PAGE__||null;
  if(!row&&slug){try{row=await WFB.pages.get(slug.toLowerCase())}catch(e){}}
  if(!row){if(!slug){location.replace(ROOT);return}return viewerError('This page isn’t available','The link may be wrong, or the page was removed.')}
  VIEWROW=row;
  SCREENS.forEach(s=>{const e=$('#s-'+s);if(e)e.hidden=true});const db=$('#demoBtn');if(db)db.hidden=true;
  const st=applyPage(def(),row.data);st.reviews=(row.reviews||[]).map(r=>({stars:r.stars,text:r.text,name:r.name,ok:true}));
  st.plan=row.status==='active'?(row.cycle||'monthly'):'';st.tier=row.status==='active'?(row.tier||'basic'):'';
  document.title=(st.biz.name||'WallForBizz')+' · WallForBizz';
  const v=document.createElement('div');v.id='viewer';document.body.appendChild(v);v.innerHTML='<div class="vbox"></div>';const box=v.firstChild;
  const paused=row.status==='paused';
  const draw=intro=>{const w=isWide()&&!paused;box.classList.toggle('wide',w);box.innerHTML=w?renderWide(st,{live:true,intro}):renderPage(st,{live:true,intro,paused,fit:paused?null:fitFor(st,box.clientWidth,box.clientHeight)});if(w){fitWide(box.firstElementChild);wideQR(box,st)}};
  draw(firstVisit(st));let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>draw(false),200)});
  VIEW=st;
  if(!paused){WFB.events.track(row.id,'view');v.addEventListener('click',e=>{const a=e.target.closest('[data-tap]');if(a)WFB.events.track(row.id,'tap',a.dataset.tap)},true)}
  if(location.hash==='#review')setTimeout(custReview,600);
}
function viewerError(h,p){const v=document.createElement('div');v.id='viewer';document.body.appendChild(v);v.innerHTML=`<div class="verr"><div style="width:44px">${MARK}</div><h2>${esc(h)}</h2><p style="color:#d3c0d9">${esc(p)}</p><a class="btn" href="${esc(baseURL())}">Make your own page</a></div>`}
function showReviews(st){const rv=(st.reviews||[]).filter(r=>r.ok&&!r.hidden);if(!rv.length)return;
  const avg=(rv.reduce((x,r)=>x+r.stars,0)/rv.length),st5=n=>`<span class="rvs" aria-label="${n} out of 5">${[1,2,3,4,5].map(i=>`<i class="${i<=Math.round(n)?'on':''}">★</i>`).join('')}</span>`;
  modal(`<h2>What customers say</h2><div class="rvsum"><b>${avg.toFixed(1)}</b><div>${st5(avg)}<small>${rv.length} review${rv.length>1?'s':''} for ${esc(st.biz.name||'')}</small></div></div>
    <div class="rvlist">${rv.map(r=>`<figure class="rvitem"><div class="rvtop"><span class="rvav">${esc((r.name||'?').trim().charAt(0).toUpperCase())}</span><b>${esc(r.name||'Customer')}</b>${st5(r.stars)}</div>${r.text?`<blockquote>${esc(r.text)}</blockquote>`:''}</figure>`).join('')}</div>
    ${VIEWROW?`<div class="acts" style="margin-top:14px"><button class="btn soft wide" data-act="writerev">${I('edit')}Write a review</button></div>`:''}`,'rvbox')}
function custReview(){
  if(!VIEWROW)return;S.rs=0;
  modal(`<h2>How was your visit?</h2><p class="hint">Your review for <b style="color:var(--ink)">${esc(VIEW.biz.name)}</b>. The owner approves reviews before they show.</p>
  <div class="starin" role="radiogroup" aria-label="Rating">${[1,2,3,4,5].map(n=>`<button type="button" data-act="rs:${n}" aria-label="${n} star${n>1?'s':''}">★</button>`).join('')}</div><div class="fe" id="fe-rs"></div>
  <form id="custRev" style="display:grid;gap:12px" novalidate><label class="f">Your review<textarea id="cr-text" rows="3" maxlength="300" placeholder="What did you love?"></textarea></label><div class="fe" id="fe-cr-text"></div>
  <label class="f">Your name<input id="cr-name" maxlength="40" placeholder="e.g. Meena"></label><button class="btn wide" type="submit">Post review</button></form>`);
}
async function custReviewSubmit(f){
  if(!S.rs){$('#fe-rs').textContent='Tap the stars to give a rating.';return}
  const tx=$('#cr-text').value.trim();if(tx.length<5){$('#fe-cr-text').textContent='Write at least a few words.';return}
  const done=busy(f.querySelector('button'),'Posting…');
  try{await WFB.reviews.add(VIEWROW.slug,{stars:S.rs,text:tx,name:$('#cr-name').value.trim()||'A customer'});closeModal();history.replaceState(null,'',location.pathname+location.search);toast('Thank you!','Your review was sent to the owner.','star')}catch(e){done();$('#fe-cr-text').textContent=errMsg(e)}
}

/* =====================================================================
   QUICK CARD — 3 screens, about a minute. The full builder stays as "Advanced".
   1) name + WhatsApp  2) what you do  3) logo · location · Instagram (all optional)
   ===================================================================== */
const QL={
 en:{step:'Step',live:'Live preview',back:'Back',next:'Next',
  t0:'Let’s make your card',s0:'Just 2 things to start. It takes a minute.',name:'Shop or business name',namePh:'e.g. Sri Murugan Stores',wa:'WhatsApp number',call:'Customers can call this number too',link:'Your link:',
  dfyT:'Too busy?',dfyB:'Send your details on WhatsApp. We’ll make the card for you.',
  t1:'What do you do?',s1:'Tap one. We’ll set the right buttons for you.',
  cats:{cafe:'Restaurant or café',bakery:'Bakery',salon:'Salon or spa',shop:'Shop or store',service:'Service',freelancer:'Freelancer',creator:'Creator',other:'Others'},
  oT:'What do you do? In one line',oPh:'e.g. Wedding photographer, Tuition classes',oErr:'Tell us what you do in one line.',prev:'Preview',
  t2:'Make it yours',s2:'All optional. Skip anything you don’t have.',logo:'Add your logo',logoChange:'Change logo',logoH:'We’ll match your card colours to it',
  loc:'Use my shop location',locDone:'Location added',locH:'Tap this while you’re at your shop',locBusy:'Finding your location…',ig:'Instagram',pub:'Save and publish',pubH:'We’ll email you a 6-digit code to save your card.',
  adv:'Want more options?',advB:'Open the full builder',more:'Add more links',moreH:'optional',lt:'Your links',yd:'Your details',ltH:'Tap a card to add',tg:'Add a tagline',tgOn:'Tagline',tgH:'One line about you. Optional.',tgPick:'Or pick one',tgPh:'e.g. Fresh cakes, made to order',lnS:{phone:'Call',email:'Email',upi:'UPI pay',website:'Website',youtube:'YouTube',instagram:'Instagram',other:'Others'},lbl:'Button name',lblH:'This is what customers see on your page',lnk:'Link',othPh:'e.g. Book a table, Our catalogue',add:'Add',save:'Save',rm:'Remove',
  ln:{phone:'Call number',email:'Email',upi:'UPI ID (for payments)',website:'Website',youtube:'YouTube'},
  menuL:{Menu:'Menu link',"Price list":'Price list link',Catalogue:'Catalogue link',Services:'Services link',Portfolio:'Portfolio link','Latest video':'Latest video link'},
  errName:'Enter your shop name.',errWa:'Enter a 10-digit WhatsApp number.',locErr:'Couldn’t get your location. You can add it later in the full builder.'},
 ta:{step:'படி',live:'நேரடி முன்னோட்டம்',back:'பின்செல்',next:'அடுத்து',
  t0:'உங்கள் கார்டை உருவாக்குவோம்',s0:'தொடங்க 2 விவரங்கள் போதும். ஒரு நிமிடம் தான்.',name:'கடை / தொழில் பெயர்',namePh:'எ.கா. ஸ்ரீ முருகன் ஸ்டோர்ஸ்',wa:'வாட்ஸ்அப் எண்',call:'இதே எண்ணில் வாடிக்கையாளர்கள் அழைக்கலாம்',link:'உங்கள் லிங்க்:',
  dfyT:'நேரமில்லையா?',dfyB:'விவரங்களை வாட்ஸ்அப்பில் அனுப்புங்கள். நாங்களே கார்டு செய்து தருகிறோம்.',
  t1:'நீங்கள் என்ன செய்கிறீர்கள்?',s1:'ஒன்றைத் தட்டுங்கள். சரியான பட்டன்களை நாங்களே அமைப்போம்.',
  cats:{cafe:'உணவகம் / கஃபே',bakery:'பேக்கரி',salon:'சலூன் / ஸ்பா',shop:'கடை / ஸ்டோர்',service:'சேவை',freelancer:'ஃப்ரீலான்சர்',creator:'கிரியேட்டர்',other:'மற்றவை'},
  oT:'நீங்கள் என்ன செய்கிறீர்கள்? ஒரு வரியில்',oPh:'எ.கா. திருமண புகைப்படக்காரர், டியூஷன் வகுப்புகள்',oErr:'நீங்கள் செய்வதை ஒரு வரியில் சொல்லுங்கள்.',prev:'முன்னோட்டம்',
  t2:'உங்கள் ஸ்டைல்',s2:'எல்லாம் விருப்பம் தான். இல்லாததை விட்டுவிடுங்கள்.',logo:'லோகோ சேர்க்க',logoChange:'லோகோ மாற்ற',logoH:'அதற்கு ஏற்ற நிறம் தானாக வரும்',
  loc:'என் கடை இருப்பிடம்',locDone:'இருப்பிடம் சேர்க்கப்பட்டது',locH:'கடையில் இருக்கும்போது தட்டவும்',locBusy:'இருப்பிடம் தேடுகிறது…',ig:'இன்ஸ்டாகிராம்',pub:'சேமித்து வெளியிடு',pubH:'கார்டைச் சேமிக்க உங்கள் மின்னஞ்சலுக்கு 6 இலக்கக் குறியீடு அனுப்புவோம்.',
  adv:'மேலும் வசதிகள் வேண்டுமா?',advB:'முழு பில்டரைத் திறக்க',more:'மேலும் லிங்குகள் சேர்க்க',moreH:'விருப்பம்',lt:'உங்கள் லிங்குகள்',yd:'உங்கள் விவரங்கள்',ltH:'சேர்க்க ஒரு கார்டைத் தட்டுங்கள்',tg:'டேக்லைன் சேர்க்க',tgOn:'டேக்லைன்',tgH:'உங்களைப் பற்றி ஒரு வரி. விருப்பம்.',tgPick:'அல்லது ஒன்றைத் தேர்வு செய்யுங்கள்',tgPh:'எ.கா. ஆர்டரின் பேரில் புதிய கேக்குகள்',lnS:{phone:'அழைப்பு',email:'மின்னஞ்சல்',upi:'UPI',website:'இணையதளம்',youtube:'யூடியூப்',instagram:'இன்ஸ்டா',other:'மற்றவை'},lbl:'பட்டன் பெயர்',lblH:'உங்கள் பக்கத்தில் வாடிக்கையாளர்கள் பார்ப்பது இது',lnk:'லிங்க்',othPh:'எ.கா. டேபிள் புக் செய்ய, எங்கள் கேட்டலாக்',add:'சேர்',save:'சேமி',rm:'நீக்கு',
  ln:{phone:'அழைப்பு எண்',email:'மின்னஞ்சல்',upi:'UPI ஐடி (பணம் பெற)',website:'இணையதளம்',youtube:'யூடியூப்'},
  menuL:{Menu:'மெனு லிங்க்',"Price list":'விலைப்பட்டியல் லிங்க்',Catalogue:'கேட்டலாக் லிங்க்',Services:'சேவைகள் லிங்க்',Portfolio:'போர்ட்ஃபோலியோ லிங்க்','Latest video':'சமீபத்திய வீடியோ லிங்க்'},
  errName:'கடை பெயரை உள்ளிடவும்.',errWa:'10 இலக்க வாட்ஸ்அப் எண்ணை உள்ளிடவும்.',locErr:'இருப்பிடம் கிடைக்கவில்லை. பின்னர் முழு பில்டரில் சேர்க்கலாம்.'}
};
const qL=()=>QL[S.lang==='ta'?'ta':'en'];
function rQuick(){
  const L=qL(),st=S.qstep||0,locOK=hasLoc(S);
  const head=`<header class="qkh"><a class="brand" href="./" aria-label="WallForBizz home">${MARK}<span>WallForBizz</span></a><div class="rt"><div class="seg lang" role="radiogroup" aria-label="Language"><button class="${S.lang!=='ta'?'on':''}" data-act="lang:en">EN</button><button class="${S.lang==='ta'?'on':''}" data-act="lang:ta">தமிழ்</button></div>${uiBtn()}</div></header>`;
  const dots=`<div class="qkdots" aria-label="${L.step} ${st+1} / 3">${st>0?`<button type="button" class="qkbk" data-act="qk:${st-1}" aria-label="${L.back}">${I('back')}</button>`:''}${[0,1,2].map(i=>`<i class="${i<=st?'on':''}"></i>`).join('')}<span>${L.step} ${st+1} / 3</span><button type="button" class="qkpvb" data-act="qkprev">${I('eye')}${L.prev}</button></div>`;
  const back=n=>`<button class="link qkback" data-act="qk:${n}">${I('back')} ${L.back}</button>`;
  let body='';
  if(st===0)body=`<h1>${L.t0}</h1><p class="hint">${L.s0}</p>
    <form id="qkForm0" class="qkf" novalidate>
      <label class="f">${L.name}<input id="q-name" data-k="biz.name" value="${esc(S.biz.name)}" placeholder="${esc(L.namePh)}" maxlength="40" autocomplete="organization"></label><div class="fe" id="fe-q-name"></div>
      <label class="f">${L.wa}${phoneField('q-wa','whatsapp',S.links.whatsapp,'98765 43210')}</label><div class="fe" id="fe-q-wa"></div>
      <label class="sw"><input type="checkbox" id="q-call" ${S.qcall!==false?'checked':''}><span></span>${L.call}</label>
      <p class="qklink">${L.link} <b id="qkUrl">${esc(url())}</b></p>
      <button class="btn wide qkbig" type="submit">${L.next} ${I('arrow')}</button>
    </form>
    <a class="qkdfy" href="https://wa.me/${esc(WFB.config.WHATSAPP_NUMBER||'916369252024')}?text=${encodeURIComponent('Hi WallForBizz, please make my digital card.\nShop name: '+(S.biz.name||'')+'\nWhatsApp: '+(S.links.whatsapp||'')+'\n(I will send my logo here)')}" target="_blank" rel="noopener"><span class="qti">${I('wa')}</span><span><b>${L.dfyT}</b> ${L.dfyB}</span></a>`;
  if(st===1)body=`<h1>${L.t1}</h1><p class="hint">${L.s1}</p>
    <div class="qktiles" role="radiogroup">${CATS.map(c=>`<button class="qktile${S.cat===c.id?' on':''}${c.id==='other'?' oth':''}" data-act="qkcat:${c.id}" role="radio" aria-checked="${S.cat===c.id}"><span class="qti">${I(c.i)}</span><b>${esc(L.cats[c.id]||c.n)}</b></button>`).join('')}</div>
    ${S.cat==='other'&&S.qother?`<form id="qkFormO" class="qkother" novalidate><label class="f">${L.oT}<input id="q-other" data-k="catOther" value="${esc(S.catOther||'')}" placeholder="${esc(L.oPh)}" maxlength="60" autocomplete="off"></label><div class="fe" id="fe-q-other"></div><button class="btn wide qkbig" type="submit">${L.next} ${I('arrow')}</button></form>`:''}`;
  if(st===2)body=`<h1>${L.t2}</h1><p class="hint">${L.s2}</p>
    <div class="qklt mobonly"><b>${L.yd||'Your details'}</b></div>
    <div class="qkopts">
      <label class="qkopt${S.logo?' done':''}" for="q-logo"><span class="qti">${S.logo?`<img src="${S.logo}" alt="">`:I('img')}</span><span><b>${S.logo?L.logoChange:L.logo}</b><small>${L.logoH}</small></span>${S.logo?I('check'):I('plus')}<input type="file" id="q-logo" accept="image/*" hidden></label>
      <button class="qkopt${has(S.biz.tagline)?' done':''}" data-act="qktag" id="qkTag"><span class="qti">${I('pen')}</span><span><b>${has(S.biz.tagline)?L.tgOn:L.tg}</b><small>${has(S.biz.tagline)?esc(S.biz.tagline):L.tgH}</small></span>${has(S.biz.tagline)?I('check'):I('plus')}</button>
      <button class="qkopt${locOK?' done':''}" data-act="qkloc" id="qkLoc"><span class="qti">${I('pin')}</span><span><b>${locOK?L.locDone:L.loc}</b><small>${locOK?esc(shortAddr(S.loc.address)||L.locDone):L.locH}</small></span>${locOK?I('check'):I('plus')}</button>
    </div>
    ${qkLinksHTML(L)}
    <button class="btn wide qkbig" data-act="qkpub">${L.pub} ${I('arrow')}</button>${has(S.user&&S.user.email)?'':`<p class="note qkpubh">${I('mail')}${L.pubH}</p>`}
    <p class="note qkadv">${L.adv} <button class="link" data-act="qkadv">${L.advB}</button></p>`;
  $('#qkBody').innerHTML=head+`<div class="qkgrid"><section class="qkform">${dots}${body}</section><aside class="qkprev${S.pv==='web'?' web':''}" aria-label="${L.live}"><p class="qkpl"><span class="qkdot"></span>${L.live}</p>${pvToggle()}${S.pv==='web'?`<div class="webwrap" id="qkWeb"></div>`:`<div class="phone" id="qkPhone"></div>`}</aside></div>`;
  qkPreview();
  if(st===0)setTimeout(()=>{const n=$('#q-name');if(n&&!n.value&&matchMedia('(min-width:900px)').matches)n.focus()},60);
}

function qkMoreKeys(){const c=cat();return c.links.filter(k=>!['whatsapp','instagram'].includes(k)&&!(k==='phone'&&S.qcall!==false))}
function qkMoreLabel(k,L){const c=cat();if(k==='menu')return (L.menuL&&L.menuL[c.menu])||c.menu;return (L.ln&&L.ln[k])||LINKS[k].n}
const qkLnKeys=()=>{const k=['instagram',...qkMoreKeys()];if(!k.includes('other'))k.push('other');return k};
const qkLnLabel=(k,L)=>k==='instagram'?L.ig:k==='whatsapp'?(L.wa||'WhatsApp'):k==='phone'?((L.lnS&&L.lnS.phone)||'Call'):qkMoreLabel(k,L).replace(/ (link|லிங்க்)$/,'');
const qkLnShortLabel=(k,L)=>(L.lnS&&L.lnS[k])||qkLnLabel(k,L);
function qkLnShort(k){const v=String(S.links[k]||'').trim();if(!v)return '';if(k==='instagram')return '@'+v.replace(/^@/,'').replace(/^https?:\/\/(www\.)?instagram\.com\//i,'').replace(/[/?#].*$/,'');if(LINKS[k].v==='mob')return mobDigits(v);return v.replace(/^https?:\/\//i,'').replace(/^www\./i,'')}
function qkLinksHTML(L){
  const ks=qkLnKeys();
  return `<div class="qklt"><b>${L.lt}</b><small>${L.ltH}</small></div><div class="qklinks">${ks.map((k,i)=>{const on=has(S.links[k]);return `<button type="button" class="qkln${on?' on':''}${i===ks.length-1&&ks.length%4===3?' w2':''}" data-act="qkln:${k}"><i>${I(LINKS[k].i)}</i><b>${esc(has(S.labels&&S.labels[k])?S.labels[k]:qkLnShortLabel(k,L))}</b>${on?`<span class="qkok" aria-label="Added">${I('check')}</span>`:''}</button>`}).join('')}</div>`;
}
function qkLnOpen(k){
  const L=qL(),D=LINKS[k],mob=D.v==='mob',orig=S.links[k]||'',on=has(orig),origL=S.labels?S.labels[k]:undefined;
  S.labels=S.labels||{};
  const lv=has(S.labels[k])?S.labels[k]:'',dl=defLabel(S,k);
  modal(`<form id="qkLnForm" class="qklnf" data-key="${k}" novalidate><div class="qklnh"><i>${I(D.i)}</i><h3>${esc(qkLnLabel(k,L))}</h3></div>
    <label class="f">${L.lnk}${mob?phoneField('q-l-'+k,k,orig,D.ph):`<input id="q-l-${k}" data-k="links.${k}" type="${D.v==='email'?'email':'text'}" ${D.v==='email'?'inputmode="email"':''} autocapitalize="off" autocomplete="off" value="${esc(orig)}" placeholder="${esc(k==='instagram'?'@yourshop':D.ph)}">`}</label>
    <div class="fe" id="fe-q-l-${k}"></div>
    <label class="f">${L.lbl} <span class="opt">${L.lblH}</span><input id="q-lb-${k}" data-k="labels.${k}" value="${esc(lv)}" placeholder="${esc(k==='other'?L.othPh:dl)}" maxlength="30" autocomplete="off"></label>
    <div class="qklnb">${on?`<button type="button" class="btn soft" data-act="qklnrm:${k}">${L.rm}</button>`:''}<button class="btn" type="submit">${L.save}</button></div></form>`,'qksheet');
  window.__onClose=()=>{const v=String(S.links[k]||'');if(has(v)&&VAL[D.v](v)){S.links[k]=orig;if(origL===undefined)delete S.labels[k];else S.labels[k]=origL}
    if(!has(S.labels[k])||S.labels[k].trim()===defLabel(S,k))delete S.labels[k];if(k==='whatsapp'&&S.qcall!==false&&S.screen==='quick')S.links.phone=S.links.whatsapp;save();if(S.screen==='quick')rQuick();else if(S.screen==='wizard'){rWizard();preview()}};
  setTimeout(()=>{const e=$('#q-l-'+k);if(e){e.focus();const n=e.value.length;try{e.setSelectionRange(n,n)}catch(_){}}},80);
}
function qkTagOpen(){
  const L=qL(),c=cat(),orig=S.biz.tagline||'';
  modal(`<form id="qkTagForm" class="qklnf" novalidate><div class="qklnh"><i>${I('pen')}</i><h3>${L.tgOn}</h3></div>
    <label class="f">${L.tgH}<input id="q-tag" data-k="biz.tagline" value="${esc(orig)}" placeholder="${esc(L.tgPh)}" maxlength="70" autocomplete="off"></label>
    ${c.ai&&c.ai.length?`<p class="qktgl">${L.tgPick}</p><div class="qktgs">${c.ai.slice(0,4).map(t=>`<button type="button" class="qktgc" data-act="qktagp">${esc(t)}</button>`).join('')}</div>`:''}
    <div class="qklnb">${has(orig)?`<button type="button" class="btn soft" data-act="qktagrm">${L.rm}</button>`:''}<button class="btn" type="submit">${L.save}</button></div></form>`,'qksheet');
  window.__onClose=()=>{S.qtagAuto=false;save();if(S.screen==='quick')rQuick()};
  setTimeout(()=>{const e=$('#q-tag');if(e)e.focus()},80);
}
function qkLnSave(f){const k=f.dataset.key,v=String(S.links[k]||'').trim(),msg=has(v)?VAL[LINKS[k].v](v):'';const e=$('#fe-q-l-'+k);if(msg){if(e)e.textContent=msg;$('#q-l-'+k).focus();return}S.links[k]=v;closeModal()}
function qkValidMore(){
  const bad=qkLnKeys().find(k=>has(S.links[k])&&VAL[LINKS[k].v](S.links[k]));
  if(bad){qkLnOpen(bad);setTimeout(()=>{const e=$('#fe-q-l-'+bad);if(e)e.textContent=VAL[LINKS[bad].v](S.links[bad])},90);return false}
  return true;
}
function fullPreview(st=S,intro){
  document.querySelector('.fpv')?.remove();
  const d=document.createElement('div');d.className='fpv';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Preview of your page');
  const run=()=>{const w=innerWidth,h=innerHeight;d.querySelector('.fpv-pg').innerHTML=renderPage(st,{edit:true,intro:intro??(premOn(st)&&st.prem.intro),fit:fitFor(st,w,h)})};
  d.innerHTML=`<div class="fpv-pg"></div><button type="button" class="fpv-x" data-act="fpvclose" aria-label="Close preview">${I('x')}</button>`;
  document.body.appendChild(d);document.documentElement.classList.add('fpv-on');run();
  d.querySelector('.fpv-x').focus({preventScroll:true});
}
/* Play intro on phones: show just the intro full screen, then close by itself (tap anywhere to close sooner) */
function introOnly(){fullPreview(S,true);const d=document.querySelector('.fpv');if(!d)return;d.classList.add('ionly');
  const end=()=>{clearTimeout(t);if(document.querySelector('.fpv')===d)fpvClose()};const t=setTimeout(end,idurOf(S)*1000+350);
  d.addEventListener('click',e=>{if(!e.target.closest('.fpv-x'))end()},{capture:true,once:true})}
const fpvClose=()=>{const d=document.querySelector('.fpv');if(d){d.classList.add('out');setTimeout(()=>d.remove(),180)}document.documentElement.classList.remove('fpv-on')};
function qkPreview(){const p=$('#qkPhone');if(p)p.innerHTML=phoneHTML(S,{edit:true});const w=$('#qkWeb');if(w){w.innerHTML=webHTML(S,{edit:true});fitWeb()}const u=$('#qkUrl');if(u)u.textContent=url()}
function qkInput(k){
  {const id=k==='catOther'?'q-other':k==='biz.name'?'q-name':k==='links.whatsapp'?'q-wa':k.startsWith('links.')?'q-l-'+k.slice(6):'';const e=id&&$('#fe-'+id);if(e)e.textContent=''}
  if(k==='catOther'&&(S.qtagAuto||!has(S.biz.tagline))){S.biz.tagline=String(S.catOther||'').trim();S.qtagAuto=true}
  if(k==='links.whatsapp'&&S.qcall!==false)S.links.phone=S.links.whatsapp;
  if(k==='biz.name'&&!S.slugTouched)S.biz.slug=slugify(S.biz.name);
  qkPreview();
}
function qkApplyCat(id){
  const c=CATS.find(x=>x.id===id)||CATS[0];S.cat=c.id;
  if(c.id==='other'&&has(S.catOther)){if(!has(S.biz.tagline)||S.qtagAuto)S.biz.tagline=S.catOther.trim(),S.qtagAuto=true;return}
  if(S.qtagAuto){S.biz.tagline='';S.qtagAuto=false}
}
async function qkNext0(f){
  const L=qL(),nm=S.biz.name.trim(),waBad=!has(S.links.whatsapp)||!!VAL.mob(S.links.whatsapp),intl=String(S.links.whatsapp||'').trim().startsWith('+');let bad=false;
  $('#fe-q-name').textContent=nm?'':L.errName;$('#fe-q-wa').textContent=waBad?(intl?VAL.mob(S.links.whatsapp):L.errWa):'';
  if(!nm){bad=true;$('#q-name').focus()}else if(waBad){bad=true;$('#q-wa').focus()}
  if(bad)return;
  S.qcall=$('#q-call').checked;S.links.phone=S.qcall?S.links.whatsapp:(S.links.phone===S.links.whatsapp?'':S.links.phone);
  const done=busy(f.querySelector('button[type=submit]'),'…');
  // pick a free link automatically: name, name2, name3…
  let base=slugify(nm)||'myshop';if(base.length<3)base=(base+'shop').slice(0,30);let sl=base;
  try{for(let i=2;i<12;i++){if(!TAKEN.includes(sl)&&await WFB.pages.slugFree(sl))break;sl=(base.slice(0,28)+i)}}catch(e){}
  done();S.biz.slug=sl;S.slugTouched=true;
  if(!S.cat)S.cat='shop';
  S.qstep=1;save();rQuick();scrollTo(0,0);
}
function qkLocate(btn){
  const L=qL();if(!navigator.geolocation){toast(L.locErr,'','pin');return}
  const b=btn.querySelector('b');if(b)b.textContent=L.locBusy;
  navigator.geolocation.getCurrentPosition(async p=>{
    const lat=+p.coords.latitude.toFixed(6),lng=+p.coords.longitude.toFixed(6);
    S.loc.mode='map';S.loc.lat=lat;S.loc.lng=lng;S.loc.link='';
    try{const r=await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=16`,{headers:{'Accept-Language':'en'}});const j=await r.json();const a=j.address||{};S.loc.address=[a.road||a.neighbourhood,a.suburb||a.village||a.town,a.city||a.county,a.state].filter(Boolean).slice(0,3).join(', ')||j.display_name||''}catch(e){S.loc.address=S.loc.address||''}
    if(!has(S.loc.address))S.loc.address=`${lat}, ${lng}`;
    save();rQuick();
  },()=>{toast(L.locErr,'','pin');rQuick()},{enableHighAccuracy:true,timeout:12000,maximumAge:60000});
}
async function qkPublish(el){
  if(!qkValidMore())return;
  let me=null;try{me=await WFB.auth.session()}catch(e){}
  S.order=[];S.size={};S.sizedOnce=false;S.sizeCustom=false;S.step=0;S.maxStep=5;
  if(!me){S.quickPending=true;S.authMode='signup';save();location.href=ROOT+'signup';return}
  S.uid=me.id;S.ownerId=me.id;if(!has(S.user.email))S.user.email=me.email;
  return publish(el);
}


/* ----- Dashboard → Design: background, intro animation, transitions, colours ----- */
/* ---------- phone dashboard (My card, Stats, Reviews, Share): simple red · white · black app style ---------- */
const isMob=()=>matchMedia('(max-width:720px)').matches;
document.addEventListener('toggle',e=>{if(e.target.classList&&e.target.classList.contains('macc')){S.mLookOpen=e.target.open}},true);
let MOBW=null;addEventListener('resize',()=>{const m=isMob();if(MOBW!==null&&m!==MOBW&&S.screen==='dash'&&$('#dash'))rDash();MOBW=m});
const mHero=(t,sub,inner='')=>`<section class="mh"><h1>${t}</h1>${sub?`<p class="mhs">${sub}</p>`:''}${inner}</section>`;
function mobTab(){const u=url();
  if(S.tab==='card'){
    const st0=S.step;S.step=4;const look=stepHTML();S.step=st0;
    const sw=[...new Set([...(S.palette||[]),...SWATCH])].slice(0,10),vk=visKeys(S),nb=vk.filter(k=>sizeOf(S,k,vk)==='big').length;
    const tiles=[['user','Details',hasLoc(S)?'Name, about, location':'Name and about',0,false],['img','Logo',S.logo?'✓ Uploaded':'Using initials',1,!!S.logo],['menu','Links',filled()+' links · hours '+(S.hours.on?'on':'off'),2,false],['sliders','Layout',nb+' big · '+(vk.length-nb)+' icons',3,false]];
    const lk=[((THEMES.find(t=>t[0]===S.look.theme)||[])[1]||'')+' theme',S.prem.intro?'intro on':'',S.prem.offer?'offer on':''].filter(Boolean).join(' · ');
    return `${mHero('My card','Change anything. Tap Save to make it live.',`<div class="mhcard"><div class="mkmini"><div class="mkscr" id="wzPhone">${phoneHTML(S,{edit:true})}</div></div>
      <div class="mhside"><span class="mklive"><i></i>Live at<b>${esc(u)}</b></span><button class="mbtn" data-act="preview">${I('eye')}Full preview</button>${S.prem.intro?`<button class="mbtn g" data-act="replay">${I('refresh')}Play intro</button>`:''}<button class="mbtn g" data-act="tab:share">${I('share')}Share card</button></div></div>`)}
      <div class="dsform mform">${banner()}<p class="msec">Edit</p><div class="mg2">${tiles.map(([i,t,sub,n,ok])=>`<button class="mtile" data-act="edit:${n}"><span class="mic">${I(i)}</span><b>${t}</b><small${ok?' class="ok"':''}>${esc(sub)}</small></button>`).join('')}</div>
      <p class="msec">Design</p>
      <div class="mbox"><h3>Main colour<small>${S.logo?'from your logo':'add a logo for matching colours'}</small></h3><div class="sws msw">${sw.map(h=>`<button class="swb${S.colors.accent===h?' on':''}" style="background:${h}" data-act="sw:${h}" aria-label="Colour ${h}"></button>`).join('')}<label class="swb swc" style="background:${S.colors.accent}" aria-label="Pick any colour"><input type="color" data-k="colors.accent" value="${esc(S.colors.accent)}"></label></div></div>
      <details class="mbox macc"${S.mLookOpen?' open':''}><summary class="mrow"><span class="mic">${I('palette')}</span><span class="tx"><b>Look, intro and offer</b><small>${esc(lk||'Theme, background, intro')}</small></span><span class="go">${I('down')}</span></summary><div class="maccb dslook">${look}</div></details>
      <div class="dsbar${S.designDirty?' on':''}" role="status"><span>${I('edit')}Unsaved changes</span><button class="btn sm ghost" data-act="ds-undo">Discard</button><button class="btn sm" data-act="ds-save">Save</button></div></div>`;
  }
  if(S.tab==='stats'){
    if(!hasStats())return mHero('Stats','Visits and taps, day by day.')+`<div class="mbox mempty"><span class="mic">${I('chart')}</span><b>No visits yet</b><small>Share your link and your numbers will show up here.</small><div class="macts"><button class="mbtn" data-act="copy">${I('copy')}Copy link</button><button class="mbtn g" data-act="insta">${I('ig')}Add to Instagram</button></div></div>`;
    const s=stats(),mx=Math.max(1,...s.arr.map(a=>a.v)),dl=['S','M','T','W','T','F','S'],today=new Date().getDay();
    const taps=[[label(S,'whatsapp'),s.wa],[label(S,'phone'),s.call],[label(S,'maps'),s.maps],[label(S,'instagram'),s.ig],[label(S,'upi'),s.upi]],tm=Math.max(1,...taps.map(t=>t[1]));
    return mHero('Stats','',`<span class="mchip k">Last 7 days</span><div class="mbig"><b>${s.tot}</b><span>visits</span></div><div class="mbars">${s.arr.map((a,i)=>`<div class="${i===6?'on':''}"><em>${a.v||''}</em><i style="height:${Math.max(4,Math.round(a.v/mx*70))}px"></i><small>${dl[(today-6+i+70)%7]}</small></div>`).join('')}</div>`)+
    `<div class="mg2">${[['wa',label(S,'whatsapp'),s.wa],['phone',label(S,'phone'),s.call],['pin',label(S,'maps'),s.maps],['ig',label(S,'instagram'),s.ig]].map(([i,l,n])=>`<div class="mtile st"><span class="mic">${I(i)}</span><span class="mnum">${n}</span><small>${esc(l)} taps</small></div>`).join('')}</div>
    <div class="mbox"><h3>What people tap<small>this week</small></h3>${taps.map(([n,v])=>`<div class="mtap"><div><span>${esc(n)}</span><b>${v}</b></div><s><i style="width:${v/tm*100}%"></i></s></div>`).join('')}</div>${realOn()?'':'<p class="note mnote">Demo: sample numbers. Real visits show once people open your link.</p>'}`;
  }
  if(S.tab==='reviews'){
    const all=S.reviews,pend=all.filter(r=>!r.ok&&!r.hidden),live=all.filter(r=>r.ok),hid=all.filter(r=>!r.ok&&r.hidden),rl=reviewLink().replace(/^https?:\/\//,'');
    const vis=all.filter(r=>!r.hidden),avg=vis.length?vis.reduce((a,r)=>a+r.stars,0)/vis.length:0,dist=[5,4,3,2,1].map(n=>[n,vis.filter(r=>r.stars===n).length]),dm=Math.max(1,...dist.map(d=>d[1]));
    let tab=S.rvTab||(pend.length?'wait':'live');const lists={wait:pend,live,hid};if(!lists[tab])tab='wait';
    const stars=n=>`<span class="mst">${'★'.repeat(n)}<span>${'★'.repeat(5-n)}</span></span>`;
    const card=r=>`<div class="mrv"><div class="hd"><span class="av">${esc((r.name||'?').trim().charAt(0).toUpperCase())}</span><b>${esc(r.name||'Customer')}</b>${stars(r.stars)}</div>${r.text?`<p>${esc(r.text)}</p>`:''}<div class="macts">${tab==='wait'?`<button class="mact ok" data-act="rev-ok:${r.id}">${I('check')}Show on card</button><button class="mact" data-act="rev-hidew:${r.id}">${I('eye')}Hide</button><button class="mact del" data-act="rev-del:${r.id}" aria-label="Delete review">${I('x')}</button>`:tab==='live'?`<button class="mact" data-act="rev-hide:${r.id}">${I('eye')}Hide from card</button>`:`<button class="mact" data-act="rev-unhide:${r.id}">${I('refresh')}Unhide</button><button class="mact del" data-act="rev-del:${r.id}" aria-label="Delete review">${I('x')}</button>`}</div></div>`;
    const wa='https://wa.me/?text='+encodeURIComponent('Loved our service? Please leave a quick review for '+(S.biz.name||'us')+': '+reviewLink());
    return mHero('Reviews','',vis.length?`<div class="mrate"><div><div class="big">${avg.toFixed(1)}</div>${stars(Math.round(avg))}<small>${vis.length} review${vis.length>1?'s':''}</small></div><div class="mdist">${dist.map(([n,c])=>`<div>${n}★<s><i style="width:${c/dm*100}%"></i></s>${c}</div>`).join('')}</div></div>`:`<p class="mhs">Reviews from real customers show here.</p>`)+
    (S.plan&&S.tier==='basic'?`<div class="mbox mnoteb">${I('crown')}<span>Reviews show on your card with <b>Premium</b>.</span><button class="mact" data-act="upgrade">Upgrade</button></div>`:'')+
    (all.length?`<div class="mseg">${[['wait','Waiting',pend.length],['live','On card',live.length],['hid','Hidden',hid.length]].map(([k,l,n])=>`<button class="${tab===k?'on':''}" data-act="rvtab:${k}">${l}<em>${n}</em></button>`).join('')}</div>${lists[tab].length?lists[tab].map(card).join(''):`<p class="mnone">${tab==='wait'?'No new reviews waiting.':tab==='live'?'No reviews on your card yet.':'Nothing hidden.'}</p>`}`:'')+
    `<div class="mbox"><h3>Get more reviews</h3><p class="msub">Send this link to happy customers. No sign-up needed.</p><div class="mlink"><span>${esc(rl)}</span><button data-act="copyrev">Copy</button></div><div class="macts"><a class="mact ok wide" href="${esc(wa)}" target="_blank" rel="noopener">${I('wa')}Send on WhatsApp</a></div><button class="link msee" data-act="revform">See what customers see</button></div>`;
  }
  if(S.tab==='share'){
    return mHero('Share','Put your card everywhere customers look.',`<div class="mqr"><b>${esc(S.biz.name)}</b><div class="q" data-qr>${qrSvg('https://'+u)}</div><small>${esc(u)}</small></div>`)+
    `<div class="mbox"><h3>Share to</h3><div class="mshare"><a href="https://wa.me/?text=${encodeURIComponent('Check out '+S.biz.name+': https://'+u)}" target="_blank" rel="noopener" data-wa-share><span>${I('wa')}</span>WhatsApp</a><button data-act="insta"><span>${I('ig')}</span>Instagram bio</button><button data-act="dshare"><span>${I('share')}</span>More apps</button><button data-act="copy" class="dk"><span>${I('copy')}</span>Copy link</button></div></div>
    <div class="mbox"><h3>Your link</h3><div class="mlink"><span data-live-text>${esc(u)}</span><button data-act="copy">Copy</button></div></div>
    <div class="mbox mlist"><p class="msec in">Print and download</p>
      <div class="mrow"><span class="mic">${I('qr')}</span><span class="tx"><b>QR code</b><small>PNG image</small></span><button class="mact" data-act="qrdl:png">${I('down')}Save</button></div>
      <div class="mrow"><span class="mic">${I('img')}</span><span class="tx"><b>A5 poster</b><small>PDF for your counter or table</small></span><button class="mact" data-act="qrdl:pdf">${I('down')}Save</button></div>
      <div class="mrow"><span class="mic">${I('print')}</span><span class="tx"><b>Print poster</b><small>Opens the print window</small></span><button class="mact" data-act="qrdl:print">Print</button></div></div>`;
  }
  return '';
}
function designHTML(){
  const st0=S.step;S.step=4;const look=stepHTML();S.step=st0;
  const sw=[...new Set([...(S.palette||[]),...SWATCH])].slice(0,10);
  const st=status(),vk=visKeys(S);
  const rows=[['user','Name, about and location',(S.biz.name||'')+(hasLoc(S)?' · '+(shortAddr(S.loc.address)||'pin on map'):''),0],['img','Logo',S.logo?'Logo uploaded':'Using initials',1],['menu','Links and hours',filled()+' links'+(S.hours.on?' · hours on':''),2],['sliders','Button layout',vk.filter(k=>sizeOf(S,k,vk)==='big').length+' big · '+vk.filter(k=>sizeOf(S,k,vk)!=='big').length+' icons',3]];
  return `${banner()}<div class="dsg mc"><div class="dshead"><h1>My card</h1><p class="hint">Edit your details, then pick colours, look and intro. Design changes show in the preview. Tap Save to make them live.</p></div><div class="dsform">
    <div class="box dsdet"><h2>Your details</h2><div class="rows">${rows.map(([i,t,sub,n])=>`<button data-act="edit:${n}"><span class="ri">${I(i)}</span><span><b>${t}</b><small>${esc(sub)}</small></span><span class="go">${I('arrow')}</span></button>`).join('')}</div></div>
    <div class="box"><h2>Main colour</h2><p class="hint" style="margin:6px 0 14px">${S.logo?'The first colours come from your logo.':'Add your logo in Your details to get matching colours.'}</p><div class="sws">${sw.map(h=>`<button class="swb${S.colors.accent===h?' on':''}" style="background:${h}" data-act="sw:${h}" aria-label="Colour ${h}"></button>`).join('')}<label class="swb swc" style="background:${S.colors.accent}" aria-label="Pick any colour"><input type="color" data-k="colors.accent" value="${esc(S.colors.accent)}"></label></div></div>
    <div class="box dslook">${look}</div>
    <div class="dsbar${S.designDirty?' on':''}" role="status"><span>${I('edit')}Unsaved design changes</span><button class="btn sm ghost" data-act="ds-undo">Discard</button><button class="btn sm" data-act="ds-save">${I('check')}Save changes</button></div>
  </div>
  <aside class="dsprev${S.pv==='web'&&innerWidth>=960?' web':''}"><button type="button" class="dsfull btn sm soft" data-act="preview">${I('eye')}Full preview</button>${pvToggle()}${S.pv==='web'&&innerWidth>=960?`<div class="webwrap" id="wzWeb">${webHTML(S,{edit:true})}</div>`:`<div class="phone" id="wzPhone">${phoneHTML(S,{edit:true})}</div>`}${S.prem.intro?`<button class="btn sm soft" data-act="replay">${I('refresh')}Play intro</button>`:''}</aside></div>`;
}
/* Unsaved Design changes: never publish them silently. Ask Save or Discard first. */
function askDesign(next,fromEdit){window.__dsNext=next;modal(`<h2>Save your design changes?</h2><p class="hint">You changed colours or the look in My card but didn’t save. ${fromEdit?'Choose before your other changes go live.':'Save them or discard them before you leave.'}</p><div class="acts" style="margin-top:16px"><button class="btn soft" data-act="dsq:discard">Discard design changes</button><button class="btn" data-act="dsq:save">Save design</button></div>`)}
async function dsRevert(){try{const pg=await WFB.pages.mine();if(pg&&pg.data){const t=JSON.parse(JSON.stringify(S));applyPage(t,pg.data);S.colors=t.colors;S.look=t.look;S.prem=t.prem;S.palette=t.palette||S.palette}}catch(e){}S.designDirty=false;save()}
function dsDirty(){S.designDirty=true;const b=$('.dsbar');if(b)b.classList.add('on');save()}
function designRefresh(){
  if(S.tab!=='card')return;const m=$('#dmain');if(!m)return;const y=scrollY;
  m.innerHTML=tabHTML();preview();dsDirty();scrollTo(0,y);
}
async function dsSave(el){
  const done=busy(el,'Saving…');
  try{const og=await makeOG(S).catch(()=>'');const pg=await WFB.pages.save(pageData(),{og,video:VIDEO_FILE});if(WFB.live&&pg.data)applyPage(S,pg.data);S.designDirty=false;save();done();const b=$('.dsbar');if(b)b.classList.remove('on');toast('Design saved','Your page is updated for everyone.','check')}
  catch(e){done();toast('Couldn’t save',errMsg(e),'x')}
}
async function dsUndo(){
  try{const pg=await WFB.pages.mine();if(pg)applyPage(S,pg.data)}catch(e){}
  S.designDirty=false;save();const m=$('#dmain');if(m){m.innerHTML=tabHTML();preview()}
  toast('Changes discarded','Your page is back to the saved version.','refresh');
}

/* ---------- boot ---------- */
async function start(){
  await WFB.ready;
  if(PAGE==='viewer'){return startViewer()}
  let base=null;try{base=JSON.parse(localStorage.getItem('wfb-v4')||'null')}catch(e){}
  if(base){const D=def();S=Object.assign(D,base);['user','biz','loc','colors','links','labels','size','hours','look','prem','check'].forEach(k=>S[k]=Object.assign(D[k],base[k]||{}));if(S.prem.video&&S.prem.video.startsWith('blob:'))S.prem.video='';S.touched={}}
  const qs=new URLSearchParams(location.search);if(PAGE==='signup')S.authMode=qs.get('mode')==='login'?'login':'signup';
  if(WFB.live){const db=$('#demoBtn');if(db)db.remove()}
  const PROTECTED=['welcome','wizard','live','dash'];
  let me=null;try{me=await WFB.auth.session()}catch(e){}
  if(me&&S.ownerId&&S.ownerId!==me.id){const ui=S.ui;S=def();S.ui=ui}
  if(PROTECTED.includes(PAGE)){
    if(!me){S.authMode='signup';save();location.replace(ROOT+'signup');return}
    S.uid=me.id;S.ownerId=me.id;if(!has(S.user.email))S.user.email=me.email;
    if(PAGE==='dash'||PAGE==='live'||(PAGE==='wizard'&&!S.biz.name)){
      try{const pg=await WFB.pages.mine();if(pg){applyPage(S,pg.data);S.pageId=pg.id;S.published=!!pg.published}}catch(e){}
    }
    await syncAccount();
  }
  if(PAGE==='signup'&&me){return afterLogin({user:me})}
  if(SCREENS.includes(PAGE)){
    if((PAGE==='live'||PAGE==='dash')&&!S.published){location.replace(ROOT+(S.biz.name?'builder':'welcome'));return}
    if(PAGE==='wizard'&&!S.cat)S.cat='shop';
    S.screen=PAGE;
  }else S.screen='static';
  show();
  if(S.flash){const f=S.flash;S.flash=null;save();setTimeout(()=>toast(f.t,f.b,f.i),350)}
  if(PAGE==='dash'&&S.remind){S.remind=false;save();setTimeout(reminder,400)}
}
document.fonts&&document.fonts.ready.then(()=>{if(S.screen==='wizard'){if(S.step===3)rWizard();else preview()}});
addEventListener('hashchange',()=>{if(PAGE==='viewer'&&location.hash.startsWith('#p='))location.reload();if(PAGE==='viewer'&&location.hash==='#review'&&VIEWROW)custReview()});
window.WFBUI={esc,I,MARK,toast,modal,closeModal,uiBtn,applyUI,fmtD,fmtDT,ROOT,get S(){return S}};
start();
}
