const menu = document.querySelector('.menu');
menu?.addEventListener('click', () => {
  const nav = document.querySelector('nav');
  const opened = nav.style.display === 'flex';
  nav.style.display = opened ? 'none' : 'flex';
  if (!opened) {
    Object.assign(nav.style, {position:'absolute',top:'70px',left:'0',right:'0',padding:'24px',background:'#10091a',flexDirection:'column',gap:'22px'});
  }
});
const reveal = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'translateY(0)'}],{duration:700,easing:'cubic-bezier(.2,.8,.2,1)',fill:'forwards'});
      reveal.unobserve(entry.target);
    }
  });
},{threshold:.12});
document.querySelectorAll('.product-card,.about,.contact').forEach(el => {el.style.opacity=0; reveal.observe(el);});
