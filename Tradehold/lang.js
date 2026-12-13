{const q=new URLSearchParams(location.search).get('lang');const nav=(navigator.language||'en').toLowerCase();const pick=q==='tr'||q==='en'?q:(nav.startsWith('tr')?'tr':'en');
const set=l=>{document.documentElement.lang=l;for(const b of document.querySelectorAll('.lang button'))b.setAttribute('aria-pressed',b.dataset.set===l);const u=new URL(location.href);u.searchParams.set('lang',l);history.replaceState(null,'',u)};
for(const b of document.querySelectorAll('.lang button'))b.addEventListener('click',()=>set(b.dataset.set));set(pick)}
