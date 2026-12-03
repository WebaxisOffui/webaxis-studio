(() => {
  const stage = document.querySelector('#stage');
  if (stage) {
    const card = document.querySelector('#plastic');
    let yaw = -19, pitch = 11, pointer = null;
    const render = () => {card.style.transform = 'rotateX('+pitch+'deg) rotateY('+yaw+'deg) rotateZ(-7deg)';};
    stage.addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0) return;
      pointer = {id:e.pointerId, x:e.clientX, y:e.clientY, yaw, pitch};
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener('pointermove', e => {
      if (!pointer || pointer.id !== e.pointerId) return;
      yaw = pointer.yaw + (e.clientX-pointer.x)*.8;
      pitch = Math.max(-36,Math.min(36,pointer.pitch-(e.clientY-pointer.y)*.24)); render();
    });
    stage.addEventListener('lostpointercapture', () => {pointer=null;});
    document.querySelector('#flip').addEventListener('click', () => {
      const from=yaw, to=180*Math.round(yaw/180)+161;
      if(matchMedia('(prefers-reduced-motion: reduce)').matches){yaw=to;render();return;}
      card.animate([{transform:'rotateX('+pitch+'deg) rotateY('+from+'deg) rotateZ(-7deg)'},{transform:'rotateX('+pitch+'deg) rotateY('+to+'deg) rotateZ(-7deg)'}],{duration:430,easing:'ease-out'});
      yaw=to;render();
    });
  }
  const play = document.querySelector('#demo-play');
  if (play) {
    const scene=document.querySelector('.phone-scene'), copy=document.querySelector('#demo-copy'), phone=document.querySelector('#phone-copy');
    const states=[['Ready to tap','A customer holds their NFC-enabled phone near the card.'],['Link detected','The phone detects the card and offers to open its link.'],['Google review form','The customer opens the link to the business’s Google review form.'],['Choose a rating','The customer selects their own rating, writes feedback and decides whether to submit.']];
    let timers=[];
    const step=i=>{scene.dataset.step=String(i);phone.textContent=states[i][0];copy.textContent=states[i][1];};
    play.addEventListener('click',()=>{
      timers.forEach(clearTimeout);timers=[];
      if(matchMedia('(prefers-reduced-motion: reduce)').matches){let i=Number(scene.dataset.step)%3+1;step(i);play.textContent=i===3?'Replay the demo':'Next step';return;}
      step(1);play.textContent='Restart demo';
      timers=[setTimeout(()=>step(2),1700),setTimeout(()=>{step(3);play.textContent='Replay the demo';},3700)];
    });
  }
})();
