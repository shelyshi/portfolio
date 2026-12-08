(function () {
  const data = window.PORTFOLIO;
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const project = data.projects.find(function (p) { return p.id === id; });

  if (!project || !project.chapters || !project.chapters.length) {
    document.getElementById('caseHero').innerHTML =
      '<div class="case-empty"><h1>案例整理中</h1><p>该项目的案例内容正在整理，敬请期待。</p><a href="index.html#works">返回作品列表</a></div>';
    document.getElementById('sidebar').style.display = 'none';
    return;
  }

  document.title = project.title + ' · 案例详情';

  // 顶部项目封面：图片铺满，无旁白（单个项目可配置隐藏）
  if (!project.hideHero) {
    const hero = document.getElementById('caseHero');
    const heroEl = document.createElement('section');
    heroEl.className = 'case-hero';
    heroEl.innerHTML =
      '<figure class="case-figure case-hero-figure" data-src="' + project.hero + '">' +
        '<img src="' + project.hero + '" alt="' + project.title + ' 项目封面">' +
        '<span class="zoom-hint">点击放大</span>' +
      '</figure>';
    hero.appendChild(heroEl);
  }

  // 浮层目录：点击图标切换展开（触屏也可用，桌面靠悬浮）
  const sidebar = document.getElementById('sidebar');
  const trigger = document.getElementById('sidebarTrigger');
  trigger.addEventListener('click', function () { sidebar.classList.toggle('open'); });
  trigger.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sidebar.classList.toggle('open'); }
  });

  // 章节
  const body = document.getElementById('caseBody');
  const nav = document.getElementById('chapterNav');

  project.chapters.forEach(function (ch, i) {
    const link = document.createElement('a');
    link.href = '#' + ch.id;
    link.textContent = String(i + 1).padStart(2, '0') + '  ' + ch.title;
    link.className = 'chapter-link' + (i === 0 ? ' active' : '');
    nav.appendChild(link);

    const section = document.createElement('section');
    section.className = 'case-section reveal';
    section.id = ch.id;
    section.innerHTML =
      '<figure class="case-figure" data-src="' + ch.image + '">' +
        '<img src="' + ch.image + '" alt="' + ch.title + '" loading="lazy">' +
        '<span class="zoom-hint">点击放大</span>' +
      '</figure>';
    body.appendChild(section);
  });

  // 补充图集
  if (project.gallery && project.gallery.length) {
    const gallerySection = document.createElement('section');
    gallerySection.className = 'case-section reveal';
    gallerySection.id = 'gallery';
    gallerySection.innerHTML = '';
    project.gallery.forEach(function (g) {
      gallerySection.innerHTML +=
        '<figure class="case-figure" data-src="' + g.src + '">' +
          '<img src="' + g.src + '" alt="' + g.note + '" loading="lazy">' +
          '<span class="zoom-hint">点击放大</span>' +
        '</figure>';
    });
    body.appendChild(gallerySection);

    const galleryLink = document.createElement('a');
    galleryLink.href = '#gallery';
    galleryLink.textContent = String(project.chapters.length + 1).padStart(2, '0') + '  更多页面';
    galleryLink.className = 'chapter-link';
    nav.appendChild(galleryLink);
  }

  // 结语（单个项目可配置隐藏封底图）
  document.getElementById('caseEnd').innerHTML =
    '<div class="case-end">' +
      (project.hideEndImage ? '' : '<img src="assets/images/iot-end.webp" alt="感谢观看">') +
      '<a class="hero-cta" href="index.html#contact">联系我 →</a>' +
    '</div>';

  // 目录高亮 + 平滑滚动
  const links = Array.prototype.slice.call(nav.querySelectorAll('a'));
  const sections = links.map(function (l) { return document.querySelector(l.getAttribute('href')); }).filter(Boolean);

  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (l) {
            l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    sections.forEach(function (s) { spy.observe(s); });

    const revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -30px 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { revealIO.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
  }

  // 图片放大
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  document.querySelectorAll('.case-figure').forEach(function (fig) {
    fig.addEventListener('click', function () {
      lbImg.src = fig.getAttribute('data-src');
      lbImg.alt = fig.querySelector('img').alt;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lbImg.src = '';
  }
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLightbox(); });
})();
