(() => {
 const root=document.documentElement;
 if(!root.classList.contains('has-ganesh-opening'))return;
 const cover=document.getElementById('ganesh-opening');
 const flip=document.getElementById('flip-invitation');
 const invitation=document.getElementById('invitation');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 invitation.inert=true;
 window.scrollTo({top:0,behavior:'instant'});
 let start=null, opened=false, done=false;
 function finish(){
  if(done)return;
  done=true;
  root.classList.remove('has-ganesh-opening','is-flipping');
  invitation.inert=false;
  if('scrollRestoration' in history)history.scrollRestoration='auto';
  document.getElementById('portraitNames').focus({preventScroll:true});
 }
 function open(){
  if(opened)return;
  opened=true;
  flip.disabled=true;
  if(motion.matches){finish();return;}
  root.classList.add('is-flipping');
  cover.addEventListener('animationend',e=>{
   if(e.target===cover&&e.animationName==='ganesh-dissolve')finish();
  });
  window.setTimeout(finish,5950);
 }
 flip.addEventListener('click',open);
 cover.addEventListener('touchstart',e=>{start=[e.touches[0].clientX,e.touches[0].clientY];},{passive:true});
 cover.addEventListener('touchend',e=>{
  if(!start)return;
  const p=e.changedTouches[0],dx=Math.abs(p.clientX-start[0]),dy=p.clientY-start[1];
  start=null;
  if(dy<-52||(dx>50&&dx>Math.abs(dy)))open();
 },{passive:true});
})();
