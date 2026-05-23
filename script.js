window.addEventListener('load',()=> {
  const items = document.querySelectorAll('.intro,.visual-section,.services,.lookbook,.info-strip,.contact');
  items.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('show'); });
  },{threshold:.12});
  items.forEach(el=>io.observe(el));
});