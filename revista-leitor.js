(() => {
  const img=document.getElementById('mag-image'), frame=document.getElementById('mag-spread'), page=document.getElementById('mag-page');
  const prev=document.getElementById('mag-prev'),next=document.getElementById('mag-next'),zoom=document.getElementById('mag-zoom'),status=document.getElementById('mag-count');
  const texts=['Capa: O Natal à nossa mesa','A nossa história','Especial de Natal 2026','Doces e cheesecakes','Salgados e pratos principais','Sushi do Manel','Jantares privados'];
  let current=1,enlarged=false,start;
  function show(n){
    if(n<1||n>texts.length||current===n)return;
    const url='assets/revista-natal-2026/pagina-'+n+'.webp';
    current=n; page.value=String(n);
    img.alt='Página '+n+' da revista: '+texts[n-1]+'.';
    img.src=url; frame.scrollTop=0;frame.scrollLeft=0;
    img.classList.remove('mag-turn');requestAnimationFrame(()=>img.classList.add('mag-turn'));
    prev.disabled=n===1;next.disabled=n===texts.length;status.textContent='Página '+n+' de '+texts.length+' · '+texts[n-1];
  }
  prev.addEventListener('click',()=>show(current-1));next.addEventListener('click',()=>show(current+1));
  page.addEventListener('change',()=>show(Number(page.value)));
  zoom.addEventListener('click',()=>{
    enlarged=!enlarged;frame.classList.toggle('mag-enlarged',enlarged);zoom.setAttribute('aria-pressed',String(enlarged));
    zoom.textContent=enlarged?'Reduzir':'Ampliar';if(!enlarged){frame.scrollTop=0;frame.scrollLeft=0}
  });
  frame.addEventListener('keydown',e=>{if(enlarged||!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();show(current+(e.key==='ArrowRight'?1:-1))});
  frame.addEventListener('touchstart',e=>{if(!enlarged&&e.touches.length===1){const t=e.touches[0];start=[t.clientX,t.clientY]}else start=null},{passive:true});
  frame.addEventListener('touchend',e=>{if(!start||enlarged)return;const t=e.changedTouches[0];const [dx,dy]=[t.clientX-start[0],t.clientY-start[1]];start=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)show(current+(dx<0?1:-1))},{passive:true});
})();
