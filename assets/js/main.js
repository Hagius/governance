
(function(){
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('#nav-menu');
  if (navToggle && navMenu){
    navToggle.addEventListener('click', ()=>{
      const open = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Simple cookie banner without tracking
  const banner = document.getElementById('cookie-banner');
  const btn = document.getElementById('accept-cookies');
  if(banner && btn){
    if(!localStorage.getItem('cookiesAccepted')){
      banner.style.display = 'block';
    }
    btn.addEventListener('click', ()=>{
      localStorage.setItem('cookiesAccepted','yes');
      banner.style.display = 'none';
    });
  }

  // Accessibility: focus styles
  document.body.addEventListener('keydown', function(e){
    if(e.key === 'Tab'){ document.documentElement.classList.add('show-focus'); }
  });
})();
