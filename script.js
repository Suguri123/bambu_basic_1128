// 이미지 크게 보기
const box = document.querySelector('.lightbox');
const boxImg = box.querySelector('img');
const boxCap = box.querySelector('p');

document.querySelectorAll('main img').forEach((img) => {
  if (img.closest('.slots')) return;
  img.tabIndex = 0;
  img.setAttribute('role', 'button');
  const open = () => {
    boxImg.src = img.currentSrc || img.src;
    boxImg.alt = img.alt;
    boxCap.textContent = img.alt;
    box.showModal();
  };
  img.addEventListener('click', open);
  img.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
  });
});
box.addEventListener('click', () => box.close());

// 현재 보고 있는 섹션을 메뉴에 표시
const nav = document.querySelector('.nav');
const links = [...nav.querySelectorAll('a')];
const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((a) => a.classList.remove('on'));
    const link = byId.get(entry.target.id);
    link.classList.add('on');
    nav.scrollLeft = link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
  });
}, { rootMargin: '-45% 0px -50% 0px' });
byId.forEach((_, id) => spy.observe(document.getElementById(id)));

// 맨 위로 버튼
const toTop = document.querySelector('.to-top');
addEventListener('scroll', () => toTop.classList.toggle('show', scrollY > 600), { passive: true });
