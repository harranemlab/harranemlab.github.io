(() => {
  'use strict';

  // Keep all links visible when scripting is unavailable.
  const menu = document.querySelector('#site-menu');
  const toggle = document.querySelector('[data-menu]');
  const header = toggle.closest('header');
  const compact = window.matchMedia('(max-width: 960px)');
  function showMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  }

  toggle.addEventListener('click', () => showMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) showMenu(false);
  });
  document.addEventListener('click', event => {
    if (menu.classList.contains('open') && !toggle.contains(event.target)) showMenu(false);
  });
  header.addEventListener('focusout', event => {
    if (!header.contains(event.relatedTarget)) showMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      showMenu(false);
      toggle.focus();
    }
  });
  compact.addEventListener('change', () => showMenu(false));
  toggle.hidden = false;
  header.classList.add('enhanced');

  // On the homepage, highlight the section beneath the sticky navigation.
  const sections = [...menu.querySelectorAll('a[href^="#"]')].map(link => ({
    link,
    section: document.getElementById(link.hash.slice(1))
  })).filter(item => item.section);

  if (sections.length) {
    let pending = false;
    function updateSection() {
      pending = false;
      const y = 90 + Math.min(innerHeight * 0.12, 100);
      let current = sections[0];
      for (const item of sections) {
        if (item.section.getBoundingClientRect().top <= y) current = item;
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 3) {
        current = sections[sections.length - 1];
      }
      for (const item of sections) {
        if (item === current) item.link.setAttribute('aria-current', 'location');
        else item.link.removeAttribute('aria-current');
      }
    }
    function scheduleUpdate() {
      if (!pending) requestAnimationFrame(updateSection);
      pending = true;
    }
    window.addEventListener('scroll', scheduleUpdate, {passive:true});
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('pageshow', scheduleUpdate);
    updateSection();
  }

  const dialog = document.querySelector('#vision-dialog');
  if (dialog?.showModal) {
    document.querySelector('[data-expand]').addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      dialog.showModal();
      dialog.scrollTo(0, 0);
    });
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  }

  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // The profile uses the constant-arc-length geometry from the Google Sites page.
  const mesh = document.querySelector('.mesh');
  if (!mesh) return;
  const q = selector => mesh.querySelector(selector);
  const bend=q('#ux-bend'),plot=q('#ux-surface');
  function shape(){
   const ang=+bend.value*Math.PI/180;
   let all='';
   const P=(x,y)=>{
    const a=ang?Math.sin(ang*x)/ang:x;
    const z=ang?(1-Math.cos(ang*x))/ang:0;
    return [(205+286*a+108*y).toFixed(2),(116-56*a+103*y-244*z+47*(1-Math.cos(ang/2))/(ang||1)).toFixed(2)].join(',');
   };
   const draw=(points,stroke,w=1,fill='none',extra='')=>{all+='<path d="M'+points.join(' L')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" '+extra+'/>';};
   const line=(y,left=-.5,right=.5)=>Array.from({length:45},(_,i)=>P(left+(right-left)*i/44,y));
   draw([P(-.5,-.5),P(.5,-.5),P(.5,.5),P(-.5,.5),P(-.5,-.5)],'#7897a9',1.1,'none','stroke-dasharray="4 5"');
   draw([...line(-.5),...line(.5).reverse(),P(-.5,-.5)],'#023e5f',1.7,'#f3f8fb');
   for(let i=1;i<22;i++)draw([P(i/22-.5,-.5),P(i/22-.5,.5)],'#6490a8',.75);
   for(let i=1;i<12;i++)draw(line(i/12-.5),'#6490a8',.75);
   for(let i=0;i<22;i++)for(let j=0;j<12;j++)draw([P(i/22-.5,j/12-.5),P((i+1)/22-.5,(j+1)/12-.5)],'#8fabbc',.46);
   draw([...line(-.037),...line(.037).reverse(),P(-.5,-.037)],'#a84608',.65,'#e66a19');
   draw(line(.5),'#023e5f',2.2);
   for(const x of [-.5,.5]){const [cx,cy]=P(x,0).split(',');all+='<circle cx="'+cx+'" cy="'+cy+'" r="4.5" fill="white" stroke="#a94308" stroke-width="2"/>'}
   plot.innerHTML=all;
   q('#ux-theta').textContent=bend.value+'°';
   bend.setAttribute('aria-valuetext',bend.value+'°');
  }
  bend.addEventListener('input',shape);shape();

  mesh.hidden = false;
})();
