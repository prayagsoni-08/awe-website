'use strict';
const topics = {
 math:{title:'Bayes’ theorem', kind:'Equation', content:`<div class="sample-title">Bayes’ theorem</div><p class="sample-desc">Update the probability of a hypothesis after observing new evidence.</p><div class="formula" aria-label="P of A given B equals P of B given A times P of A divided by P of B"><span>P(A | B) =</span><span class="frac"><span>P(B | A) P(A)</span><span>P(B)</span></span></div><p class="sample-desc">Where P(B) is greater than zero.</p>`},
 code:{title:'Binary search',kind:'C++ code',content:`<div class="sample-title">Binary search</div><p class="sample-desc">An O(log n) search of a sorted array.</p><pre class="sample-code"><span class="kw">while</span> (low &lt;= high) {
    <span class="kw">int</span> mid = low + (high - low) / 2;
    <span class="kw">if</span> (a[mid] == target) <span class="kw">return</span> mid;
    <span class="kw">if</span> (a[mid] &lt; target) low = mid + 1;
    <span class="kw">else</span> high = mid - 1;
}</pre>`},
 web:{title:'The spacing effect',kind:'Explanation',content:`<div class="sample-title">The spacing effect</div><p class="sample-desc">Spread study sessions across multiple days, rather than reviewing everything in one sitting.</p><p class="sample-desc" style="margin-top:12px"><strong>Try it:</strong> revisit an idea tomorrow, then a few days later. Test what you remember before rereading your notes.</p>`}
};
let current='math',saved=[],query='';
const $=id=>document.getElementById(id);
const source=$('source-example'),save=$('save-example'),library=$('saved-content'),search=$('library-search'),status=$('demo-status');
function renderSource(){
 source.innerHTML=topics[current].content;
 document.querySelectorAll('.topic').forEach(b=>{const active=b.dataset.topic===current;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
 save.disabled=saved.includes(current);save.textContent=save.disabled?'✓ Saved to your demo library':'+ Save to awe';
}
function renderLibrary(){
 $('save-count').textContent=saved.length+' saved';
 const filtered=saved.filter(key=>[topics[key].title,topics[key].kind,topics[key].content.replace(/<[^>]*>/g,' ')].join(' ').toLowerCase().includes(query.toLowerCase()));
 if(!filtered.length){library.innerHTML='<div class="empty-library"><img src="assets/awe-icon.png" width="52" height="52" alt=""><strong>'+ (saved.length?'No matching examples':'Nothing lost. Nothing saved.') +'</strong><span>'+ (saved.length?'Try another search.':'Capture an example to see it here.') +'</span></div>';return;}
 library.innerHTML=filtered.map((key,i)=>`<details class="saved-item" ${i===0?'open':''}><summary>${topics[key].title}<span>${topics[key].kind} · Example capture</span></summary><div class="sample">${topics[key].content}</div></details>`).join('');
}
document.querySelectorAll('.topic').forEach(button=>button.addEventListener('click',()=>{current=button.dataset.topic;renderSource()}));
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
function animateCapture(from,ghost){
 const item=library.querySelector('.saved-item');
 if(!item)return;
 const target=item.querySelector('.sample') || item;
 const transfer=document.querySelector('.transfer');
 const count=$('save-count');
 // Keep the actual library state synchronous, even if motion is skipped or interrupted.
 transfer.classList.remove('is-saving');count.classList.remove('tick');
 if(reduceMotion.matches)return;
 void transfer.offsetWidth;transfer.classList.add('is-saving');count.classList.add('tick');item.classList.add('just-saved');
 const to=target.getBoundingClientRect();
 const within=r=>r.bottom>88 && r.top<window.innerHeight && r.width>0 && r.height>0;
 if(!within(from)||!within(to)||!ghost.animate)return;
 ghost.classList.add('fly-card');ghost.removeAttribute('id');ghost.setAttribute('aria-hidden','true');ghost.setAttribute('inert','');
 Object.assign(ghost.style,{left:from.left+'px',top:from.top+'px',width:from.width+'px',height:from.height+'px',margin:0,opacity:1});
 document.body.appendChild(ghost);
 const dx=to.left-from.left,dy=to.top-from.top,sx=to.width/from.width,sy=to.height/from.height;
 const animation=ghost.animate([{transform:'translate3d(0,0,0) scale(1)',opacity:.96},{offset:.4,transform:`translate3d(${dx*.45}px,${dy*.45-28}px,0) scale(.88)`,opacity:.9},{transform:`translate3d(${dx}px,${dy}px,0) scale(${sx},${sy})`,opacity:0}],{duration:620,easing:'cubic-bezier(.25,.7,.25,1)',fill:'forwards'});
 animation.onfinish=animation.oncancel=()=>ghost.remove();
}
save.addEventListener('click',()=>{
 if(saved.includes(current))return;
 const from=source.getBoundingClientRect(),ghost=source.cloneNode(true);
 saved.unshift(current);query='';search.value='';renderSource();renderLibrary();
 status.textContent=topics[current].title+' saved in the demo. Choose another example or search your saved content.';
 animateCapture(from,ghost);
});
search.addEventListener('input',()=>{query=search.value.trim();renderLibrary()});
$('reset-demo').addEventListener('click',()=>{document.querySelectorAll('.fly-card').forEach(card=>card.remove());document.querySelector('.transfer').classList.remove('is-saving');$('save-count').classList.remove('tick');saved=[];current='math';query='';search.value='';renderSource();renderLibrary();status.textContent='Demo reset. Your real awe library is not affected.'});
renderSource();renderLibrary();
const guide={
 edge:`<ol class="browser-guide-list"><li>Install and launch the awe desktop app.</li><li>Get the extension from <strong>Microsoft Edge Add-ons</strong>.</li><li>In awe, open Settings → Extension and copy the connection token. Paste it into the extension popup and select <strong>Connect</strong>.</li></ol><a class="button browser-install" href="https://microsoftedge.microsoft.com/addons/detail/ifahpkibbegfaffpjpdnnlffjlkmkdma" target="_blank" rel="noopener">Get the Edge extension</a>`,
 chrome:`<ol class="browser-guide-list"><li>Launch the desktop app and copy the extension folder path in Settings → Extension.</li><li>Open <strong>chrome://extensions</strong>, enable Developer mode and select Load unpacked. Choose the copied folder.</li><li>Copy the connection token from awe Settings → Extension, paste it into the popup, and select <strong>Connect</strong>.</li></ol><a class="button browser-install" href="https://github.com/prayagsoni-08/awe#google-chrome-manual-installation" target="_blank" rel="noopener">Chrome installation guide</a>`
};
function showBrowser(browser){$('browser-guide').innerHTML=guide[browser];document.querySelectorAll('.browser-tab').forEach(b=>{let active=b.dataset.browser===browser;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))})}
document.querySelectorAll('.browser-tab').forEach(b=>b.addEventListener('click',()=>showBrowser(b.dataset.browser)));showBrowser('edge');
document.querySelectorAll('.copy-command').forEach(b=>b.addEventListener('click',async()=>{const value=$(b.dataset.copy).textContent;try{await navigator.clipboard.writeText(value);b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1600)}catch{const sel=window.getSelection(),range=document.createRange();range.selectNodeContents($(b.dataset.copy));sel.removeAllRanges();sel.addRange(range);b.textContent='Selected';setTimeout(()=>b.textContent='Copy',1600)}}));
const dialog=$('image-dialog');let opener=null;document.querySelectorAll('.screenshot-button').forEach(b=>b.addEventListener('click',()=>{opener=b;$('dialog-image').src=b.dataset.image;$('dialog-image').alt=b.dataset.caption;$('dialog-caption').textContent=b.dataset.caption;dialog.showModal()}));$('close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>opener?.focus());
const menu=document.querySelector('.menu-toggle'),nav=$('navigation');function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});

// Hero tour: actual product screenshots edited into a short clip. No imitation of live capture.
const video=$('product-tour'),playButton=$('tour-toggle'),playIcon=$('tour-toggle-icon'),playText=$('tour-toggle-label');
let wantsPlayback=!reduceMotion.matches,inView=true;
function syncTourButton(){
 const playing=!video.paused&&!video.ended;
 playButton.setAttribute('aria-label',playing?'Pause product tour':'Play product tour');
 playText.textContent=playing?'Pause':'Play';
 playIcon.className=playing?'pause-icon':'play-icon';
}
function refreshPlayback(){
 if(wantsPlayback&&inView&&!document.hidden)video.play().catch(syncTourButton);
 else video.pause();
}
playButton.addEventListener('click',()=>{wantsPlayback=video.paused;if(wantsPlayback){inView=true;video.play().catch(syncTourButton)}else video.pause()});
video.addEventListener('play',syncTourButton);video.addEventListener('pause',syncTourButton);
video.addEventListener('timeupdate',()=>{
 const duration=video.duration||10;
 $('tour-progress').style.width=Math.min(100,video.currentTime/duration*100)+'%';
 $('tour-scene').textContent=video.currentTime<5?'Read a saved explanation':'Organize notes into groups';
});
video.addEventListener('error',()=>{playButton.disabled=true;playText.textContent='Unavailable'});
document.addEventListener('visibilitychange',refreshPlayback);
reduceMotion.addEventListener('change',()=>{if(reduceMotion.matches){wantsPlayback=false;video.pause()}});
if('IntersectionObserver' in window){
 const playbackObserver=new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;refreshPlayback()},{threshold:.2});
 playbackObserver.observe(video);
}else refreshPlayback();
syncTourButton();
// One open FAQ at a time, including browsers where the native details name group is unsupported.
const questions=[...document.querySelectorAll('.faq-list details')];
questions.forEach(q=>q.addEventListener('toggle',()=>{if(q.open)questions.forEach(other=>{if(other!==q)other.open=false})}));
// Gentle, one-time scroll reveal. No content is hidden when scripting or motion is disabled.
if('IntersectionObserver' in window){
 const revealObserver=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('shown');revealObserver.unobserve(entry.target)}
 },{threshold:.1,rootMargin:'0px 0px -18px 0px'});
 const elements=document.querySelectorAll('.section-heading>div,.section-heading>p,.demo,.workflow-caption>div,.feature-intro,.feature-copy,.feature-figure,.shortcut-sheet,.privacy-inner>div,.install-panel,.platform-roadmap,.faq-inner>div,.closing-inner>div');
 elements.forEach(el=>{
   el.classList.add('reveal-unit');
   if(el.querySelector('.headline-line'))el.classList.add('line-group');
   const rect=el.getBoundingClientRect();
   if(rect.top<window.innerHeight&&rect.bottom>0)el.classList.add('shown');else revealObserver.observe(el);
 });
 document.documentElement.classList.add('reveal-ready');
}
let scrollPending=false;
const cropImages=[...document.querySelectorAll('.feature-crop img')];
function updateParallax(){
 scrollPending=false;
 for(const image of cropImages){
  const r=image.parentElement.getBoundingClientRect();
  if(reduceMotion.matches){image.style.setProperty('--image-shift','0px');continue}
  if(r.bottom<0||r.top>window.innerHeight)continue;
  const shift=Math.max(-7,Math.min(7,(window.innerHeight/2-r.top-r.height/2)*.018));
  image.style.setProperty('--image-shift',shift.toFixed(2)+'px');
 }
}
addEventListener('scroll',()=>{if(!scrollPending){scrollPending=true;requestAnimationFrame(updateParallax)}},{passive:true});
addEventListener('resize',updateParallax,{passive:true});reduceMotion.addEventListener('change',updateParallax);updateParallax();
