(() => {
  const menu=$('#menu-sheet'),body=$('#sheet-content'),back=$('#sheet-back'),close=$('#sheet-close');
  const label={home:'Menu',ementas:'Ementas',loja:'Escolher produtos',eventos:'Bolos para eventos',historia:'A nossa história',experiencias:'Experiências',sushi:'Sushi do Manel',chef:'Chef privado',revista:'Revista',contactos:'Contactos'};
  let opener=null, view='home', previous='home';
  function openView(name,source){
    if(!label[name])return;
    const wasOpen=menu.open;
    if(!wasOpen){opener=source||document.activeElement;view='home';previous='home'}
    if(name!==view && source!==back)previous=view==='ementas'?'ementas':'home';
    if(source===back)previous='home';
    menu.dataset.activeView=name;
    if(!wasOpen)menu.showModal();
    back.disabled=name==='home';
    back.dataset.view=(name==='loja'||name==='eventos')?previous:'home';
    back.setAttribute('aria-label',back.dataset.view==='ementas'?'Voltar às ementas':'Voltar ao menu');
    back.querySelector('span').textContent=back.dataset.view==='ementas'?'Ementas':'Menu';
    $('#sheet-title').textContent=label[name];
    all('[data-panel]').forEach(p=>{p.hidden=p.dataset.panel!==name;p.classList.remove('enter')});
    const focused=$('[data-panel="'+name+'"]');
    focused.classList.add('enter');
    body.scrollTop=0; view=name;
    const heading=focused.querySelector('h2');
    if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
  }
  all('[data-view]').forEach(trigger=>trigger.addEventListener('click',e=>{e.preventDefault();openView(trigger.dataset.view,trigger)}));
  all('[data-category]:not(.filter)').forEach(trigger=>trigger.addEventListener('click',()=>{
    cat=trigger.dataset.category;query='';input.value='';render();openView('loja',trigger);
  }));
  close.addEventListener('click',()=>menu.close());
  menu.addEventListener('click',e=>{if(e.target===menu){const b=menu.getBoundingClientRect();if(e.clientX<b.left||e.clientY<b.top||e.clientX>b.right||e.clientY>b.bottom)menu.close()}});
  menu.addEventListener('close',()=>{if(opener&&opener.isConnected)opener.focus({preventScroll:true});view='home'});

})();
