const socialIcons = {
  mail: ['#ff7777','<path d="M3 6h18v12H3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="m3 7 9 7 9-7" fill="none" stroke="currentColor" stroke-width="2"/>'],
  wa: ['#38d778','<path d="M20.5 11.5a8.5 8.5 0 0 1-12.8 7.3L3 20l1.3-4.4A8.5 8.5 0 1 1 20.5 11.5Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m8 7 2 3-1 1.3c1 2 2.2 3.1 4.2 4l1.4-1.5 2.8 1.5c-.5 2-2 2.5-3.5 2-4-1.4-7-4.2-7.8-7.8C5.8 8 6.7 7 8 7Z" fill="currentColor"/>'],
  linkedin: ['#6eb8ff','<path d="M5 9h3v11H5zM5 4h3v3H5zM11 9h3v1.5c1-1.4 2.2-1.9 3.8-1.9 3 0 4.2 1.9 4.2 5V20h-3v-5.8c0-1.7-.4-2.8-2-2.8s-3 1.2-3 3V20h-3z" fill="currentColor"/>'],
  github: ['#eceef5','<path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.1-1.46-1.1-1.46-.9-.61.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.88 1.52 2.32 1.08 2.89.82.09-.64.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.6 9.6 0 0 1 12 7c.85 0 1.7.11 2.5.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.56c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/>'],
  x: ['#e8eaf2','<path d="M4 3h4l12 18h-4zM20 3 4 21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'],
  instagram: ['#f68cbd','<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.7" r="1.2" fill="currentColor"/>'],
  telegram: ['#59c9ff','<path d="m2 11 19-8-4 18-6-6-4 3 1-6 10-7-12 7z" fill="currentColor" stroke="currentColor" stroke-linejoin="round"/>']
};
const iconTypes=['mail','wa','linkedin','github','x','instagram','telegram'];
document.querySelectorAll('.contact-grid a').forEach((link,index)=>{
  const icon=socialIcons[iconTypes[index]];
  if(!icon)return;
  const badge=document.createElement('span');
  badge.className='social-icon';
  badge.style.setProperty('--icon-color',icon[0]);
  badge.setAttribute('aria-hidden','true');
  badge.innerHTML='<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">'+icon[1]+'</svg>';
  link.prepend(badge);
});

// Footer year and mobile navigation
document.getElementById('year').textContent = new Date().getFullYear();
const menuButton = document.querySelector('.menu');
const navigation = document.querySelector('.links');

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

// Animated role text
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reducedMotion) {
  const roles = ['a creative thinker', 'a project enthusiast', 'always learning'];
  const typingText = document.getElementById('typing');
  let roleIndex = 0;
  let characterCount = roles[0].length;
  let deleting = true;

  function typeRole() {
    characterCount += deleting ? -1 : 1;
    typingText.textContent = roles[roleIndex].slice(0, characterCount);
    if (characterCount === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
    if (!deleting && characterCount === roles[roleIndex].length) {
      deleting = true;
      setTimeout(typeRole, 1800);
    } else {
      setTimeout(typeRole, deleting ? 55 : 95);
    }
  }
  setTimeout(typeRole, 1800);
}

// Project links currently point to the GitHub profile.
document.querySelectorAll('#projects article.card').forEach(card => {
  const link = document.createElement('a');
  link.className = 'code-link';
  link.href = 'https://github.com/harshitpandey195';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = 'Code';
  card.append(link);
});

// Reveal sections as they enter the viewport.
if ('IntersectionObserver' in window && !reducedMotion) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  const targets = document.querySelectorAll(
    '.section .eyebrow, .section h2, .section .muted, .section .card, .about-copy, .contact-email, .contact-note'
  );
  targets.forEach(element => {
    element.classList.add('scroll-reveal');
    observer.observe(element);
  });
}
const cardGlyphs={
 bulb:'<path d="M9 18h6m-5 3h4M8 14c-4-5-1-11 4-11s8 6 4 11l-2 2h-4z"/>',
 rocket:'<path d="M14 4c3-2 6-2 7-2 0 5-2 10-7 13l-5-5c1-2 3-4 5-6zM9 10l-5 1-2 4 7-1m5 1-1 6 4-2 1-6M7 17l-4 4"/>',
 book:'<path d="M3 5c4-1 7 0 9 2 2-2 5-3 9-2v14c-4-1-7 0-9 2-2-2-5-3-9-2zM12 7v14"/>',
 calc:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8v4H8zM8 14h2m4 0h2m-8 4h2m4 0h2"/>',
 globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
 code:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/>',
 terminal:'<path d="m3 6 7 6-7 6m10 0h8"/>',
 file:'<path d="M6 2h9l5 5v15H6zM15 2v6h5M9 12h8m-8 4h8"/>',
 git:'<path d="m12 2 10 10-10 10L2 12zM8 8l8 8M12 12v5"/><circle cx="8" cy="8" r="1.5"/><circle cx="16" cy="16" r="1.5"/>'
};
const cardIcons=['bulb','file','rocket','terminal','terminal','code','file','file','git','code','book','calc','globe'];
document.querySelectorAll('.symbol').forEach((el,i)=>{
 const glyph=cardGlyphs[cardIcons[i]];
 if(glyph)el.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+glyph+'</svg>';
});
document.querySelectorAll('.code-link').forEach(el=>{
 el.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+socialIcons.github[1]+'</svg> Code';
});

