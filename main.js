const en={photoEyebrow:'Ankush & Akanksha',photoTitle:'A few moments together',galleryHint:'Tap a photo to see it full size.',photoDialog:'Couple photograph',photoClose:'Close',photoPrevious:'Previous',photoNext:'Next',openingCard:'Wedding Invitation',flipInvitation:'Flip the invitation',invitation:'A wedding invitation',ankush:'Ankush',and:'&',akanksha:'Akanksha',opening:'Two families, one new beginning. Come share this day with us.',scroll:'Scroll to open',parentsIntro:'Together with our families',inviteCopy:'We invite you and your family to our wedding. We would be delighted to have your presence and blessings.',groomRelation:'Their eldest son',groomParents:'Smt. Mangal & Shri Balasaheb Sajan Kasar',groomTown:'Shevge Darna',brideRelation:'Their eldest daughter',brideParents:'Smt. Vaishali & Shri Sanjay Namdev Holkar',brideTown:'Lasalgaon',blessing:'With the blessings of our elders and our loved ones by our side.',eventNote:'A new chapter, with our loved ones beside us.',remember:'Save the date',save:'The wedding date',hint:'Scratch the heart to see the date.',weekday:'Thursday',day:'10',month:'December 2026',reveal:'Reveal the date',calendar:'Add to calendar',days:'Days',hours:'Hours',minutes:'Minutes',seconds:'Seconds',withLove:'With love',programme:'Wedding festivities',dateLong:'Thursday, 10 December 2026',mehndiTag:'Patterns in henna',mehndi:'Mehndi ceremony',mehndiVenue:'Saubhgyanage House, Casablanca, Ashtapad Phase 5, Lam Road, Deolali Camp',haldiTag:'A touch of turmeric',haldi:'Haldi ceremony',haldiDate:'Wednesday, 9 December 2026',haldiTime:'7:00 PM',wedding:'Wedding ceremony',weddingTime:'12:36 PM',welcome:'We look forward to celebrating with you',from:'The Kasar family',venue:'Venue',venueName:'Upasana Lawns',venueAddress:'Chhatrapati Sambhajinagar–Nashik Highway, Pimpalas (Ramache), Niphad taluka.',rsvp:'RSVP',mapCta:'Open in Google Maps',rsvpThanks:'Thank you! We look forward to celebrating with you.',patrikaCaption:'With your blessings, our new chapter begins.',top:'Back to top'};
const $=s=>document.querySelector(s), root=document.documentElement, strings=[...document.querySelectorAll('[data-t]')], original=strings.map(n=>n.innerHTML);
const hint=$('#hint'), card=$('#heart'), date=$('#date'), foil=$('#foil'), ctx=foil.getContext('2d'), reveal=$('#reveal'), countdown=$('#count'), calendar=$('#calendar'), music=$('#music');
const track=$('#wedding-track');
let language='mr', exposed=false, pointer=null, scratched=0;
const heartPath=new Path2D('M160 64C124 14 43 28 34 83 24 140 68 185 160 240 252 185 296 140 286 83 277 28 196 14 160 64Z');
function paintFoil(){
 if(exposed||!ctx)return;
 ctx.clearRect(0,0,320,275);ctx.save();ctx.clip(heartPath);const g=ctx.createLinearGradient(26,22,290,220);
 g.addColorStop(0,'#b78643');g.addColorStop(.42,'#f2d88f');g.addColorStop(.65,'#e9bd68');g.addColorStop(1,'#b67b3d');ctx.fillStyle=g;ctx.fillRect(0,0,320,275);
 ctx.strokeStyle='#fff4bf6b';ctx.lineWidth=1;
 for(let i=-90;i<330;i+=4){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i+124,275);ctx.stroke();}
 ctx.fillStyle='#63391d';ctx.textAlign='center';ctx.font=language==='mr'?'18px "Noto Sans Devanagari",sans-serif':'20px Poppins,sans-serif';ctx.fillText(language==='mr'?'शुभविवाह':'Save the date',160,133);ctx.fillText('✦',160,159);ctx.restore();scratched=0;
}
function openDate(){
 if(exposed)return;exposed=true;throwPetals();card.classList.add('is-revealed');foil.hidden=true;date.removeAttribute('aria-hidden');countdown.removeAttribute('aria-hidden');calendar.hidden=false;reveal.setAttribute('aria-expanded','true');showRevealed();tick();
}
function throwPetals(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const layer=card.querySelector('.petals'), space=card.clientWidth;
 const colors=['#f0a630','#efbc4c','#b44560','#dc7256','#f4c886','#a93452'];
 const flowers=document.createDocumentFragment();
 for(let i=0;i<28;i++){
  const side=i%2===0?-1:1, spread=(.12+Math.random()*.43)*space;
  const petal=document.createElement('i');
  petal.style.cssText=`--x:${side*spread}px;--lift:${-95-Math.random()*98}px;--fall:${Math.random()*120+12}px;--spin:${side*(95+Math.random()*370)}deg;--wait:${Math.round(Math.random()*180)}ms;--life:${1050+Math.round(Math.random()*610)}ms;--petal:${colors[i%colors.length]};--size:${8+Math.random()*8}px`;
  flowers.append(petal);
 }
 layer.append(flowers);
 window.setTimeout(()=>layer.replaceChildren(),1950);
}
function showRevealed(){
 if(exposed){hint.textContent=language==='mr'?'गुरुवार, १० डिसेंबर २०२६':'Thursday, 10 December 2026';reveal.textContent=language==='mr'?'तारीख उघडली':'Date revealed';}
}
function scratch(e){
 if(!ctx||exposed)return;
 const b=foil.getBoundingClientRect();const x=(e.clientX-b.left)*320/b.width,y=(e.clientY-b.top)*275/b.height;
 if(!ctx.isPointInPath(heartPath,x,y)){pointer=null;return;}
 ctx.save();ctx.globalCompositeOperation='destination-out';ctx.lineJoin='round';ctx.lineCap='round';ctx.lineWidth=32;ctx.beginPath();ctx.moveTo(pointer?.x??x-.1,pointer?.y??y);ctx.lineTo(x,y);ctx.stroke();ctx.restore();
 scratched+=pointer?Math.min(55,Math.hypot(x-pointer.x,y-pointer.y)):2;pointer={x,y};if(scratched>360)openDate();
}
foil.addEventListener('pointerdown',e=>{if(e.button!==0)return;foil.setPointerCapture(e.pointerId);pointer=null;scratch(e);});
foil.addEventListener('pointermove',e=>{if(foil.hasPointerCapture(e.pointerId))scratch(e);});
['pointerup','pointercancel','lostpointercapture'].forEach(k=>foil.addEventListener(k,()=>{pointer=null;}));
reveal.addEventListener('click',openDate);
function tick(){
 const diff=Math.floor((Date.parse('2026-12-10T12:36:00+05:30')-Date.now())/1000);
 countdown.hidden=diff<=0;
 const n=Math.max(0,diff), values=[Math.floor(n/86400),Math.floor(n/3600)%24,Math.floor(n/60)%60,n%60], formatter=new Intl.NumberFormat(language==='mr'?'mr-IN-u-nu-deva':'en-IN',{minimumIntegerDigits:2,useGrouping:false});
 ['#cd','#ch','#cm','#cs'].forEach((x,i)=>{$(x).textContent=formatter.format(values[i]);});
}
function choose(lang){
 language=lang;root.lang=lang;document.title=lang==='mr'?'अंकुश आणि आकांक्षा · शुभविवाह':'Ankush & Akanksha · Wedding Invitation';
 strings.forEach((n,i)=>{if(lang==='en')n.textContent=en[n.dataset.t]??n.textContent;else n.innerHTML=original[i];});
 document.querySelectorAll('[data-lang]').forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.lang===lang))); translatePhotoAlt(lang);
 setMusicLabel();if(!exposed)paintFoil();showRevealed();tick();
}
document.querySelectorAll('[data-lang]').forEach(n=>n.addEventListener('click',()=>choose(n.dataset.lang)));
let startOnGesture=true;
function setMusicLabel(){
 const playing=!track.paused&&!track.ended;
 music.setAttribute('aria-pressed',String(playing));
 music.setAttribute('aria-label',language==='mr'?(playing?'संगीत बंद करा':'संगीत सुरू करा'):(playing?'Turn music off':'Turn music on'));
}
function playWeddingTrack(){
 if(track.ended)track.currentTime=0;
 void track.play().then(()=>{startOnGesture=false;setMusicLabel();},()=>{setMusicLabel();});
}
for(const event of ['play','pause','ended','error'])track.addEventListener(event,setMusicLabel);
music.addEventListener('click',()=>{
 startOnGesture=false;
 if(track.paused||track.ended)playWeddingTrack();
 else track.pause();
});
document.addEventListener('click',event=>{
 if(startOnGesture&&!music.contains(event.target))playWeddingTrack();
},true);
playWeddingTrack();
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const settle=new IntersectionObserver((entries,obs)=>{
  for(const entry of entries)if(entry.isIntersecting){
   entry.target.classList.add('settled');obs.unobserve(entry.target);
  }
 },{threshold:.16});
 document.querySelectorAll('.wada,.event').forEach(section=>settle.observe(section));
}


const altEnglish={
 revealAlt:'Ankush and Akanksha beside a lake',
 patrikaAlt:'Ankush and Akanksha walking down a garden path',
 closeAlt:'Ankush and Akanksha sharing a close embrace',
 walkAlt:'Ankush and Akanksha walking together',
 greenAlt:'Ankush and Akanksha in a garden',
 celebrateAlt:'Ankush and Akanksha beneath falling petals'
};
const photoAlts=[...document.querySelectorAll('[data-alt]')].map(img=>[img,img.alt]);
function translatePhotoAlt(lang){
 for(const [img,originalAlt] of photoAlts)img.alt=lang==='en'?altEnglish[img.dataset.alt]:originalAlt;
}
const photoLinks=[...document.querySelectorAll('.photo-grid a')], viewer=$('#photo-viewer'), largePhoto=$('#photo-full');
let photoIndex=0, photoTrigger=null;
function showPhoto(index){
 photoIndex=(index+photoLinks.length)%photoLinks.length;
 const link=photoLinks[photoIndex];
 largePhoto.src=link.getAttribute('href');
 largePhoto.alt=link.querySelector('img').alt;
 const fmt=new Intl.NumberFormat(language==='mr'?'mr-IN-u-nu-deva':'en-IN');
 $('#photo-count').textContent=fmt.format(photoIndex+1)+' / '+fmt.format(photoLinks.length);
}
if(typeof viewer.showModal==='function'){
 photoLinks.forEach((link,index)=>link.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
  event.preventDefault();photoTrigger=link;showPhoto(index);viewer.showModal();$('#photo-close').focus();
 }));
 $('#photo-close').addEventListener('click',()=>viewer.close());
 $('#photo-prev').addEventListener('click',()=>showPhoto(photoIndex-1));
 $('#photo-next').addEventListener('click',()=>showPhoto(photoIndex+1));
 viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();showPhoto(photoIndex+(e.key==='ArrowRight'?1:-1));}});
 viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close();});
 viewer.addEventListener('close',()=>{if(photoTrigger)photoTrigger.focus({preventScroll:true});});
}
choose(language);
document.fonts?.ready.then(()=>{if(!exposed&&!scratched)paintFoil();});
setInterval(tick,1000);

window.addEventListener('pageshow',event=>{if(event.persisted)choose('mr');});

if (document.fonts) Promise.all([document.fonts.load('18px "Noto Sans Devanagari"','शुभविवाह'),document.fonts.load('20px Poppins','Save the date')]).then(()=>{if(!pointer&&!scratched)paintFoil();}).catch(()=>{});
