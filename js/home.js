(function () {
  const data = window.PORTFOLIO;
  const grid = document.getElementById('projectGrid');
  const filters = document.getElementById('filters');
  let active = '全部';

  function renderFilters() {
    filters.innerHTML = '';
    data.categories.forEach(function (cat) {
      const btn = document.createElement('button');
      btn.className = 'filter-btn' + (cat === active ? ' active' : '');
      btn.textContent = cat;
      btn.setAttribute('aria-pressed', String(cat === active));
      btn.addEventListener('click', function () {
        active = cat;
        renderFilters();
        renderCards();
      });
      filters.appendChild(btn);
    });
  }

  function renderCards() {
    grid.innerHTML = '';
    const list = active === '全部'
      ? data.projects
      : data.projects.filter(function (p) { return p.tags.indexOf(active) !== -1; });

    if (!list.length) {
      const empty = document.createElement('p');
      empty.className = 'grid-empty';
      empty.textContent = '该分类下暂无项目';
      grid.appendChild(empty);
      return;
    }

    list.forEach(function (p, i) {
      const card = document.createElement('article');
      card.className = 'project-card reveal' + (p.coverBreakout ? ' card-breakout' : '');
      card.style.setProperty('--delay', (i * 70) + 'ms');

      const media = document.createElement('div');
      media.className = 'card-media' + (p.cover ? '' : ' is-placeholder') + (p.coverBreakout ? ' is-breakout' : '');
      media.style.background = p.cover ? '' : p.gradient;
      if (p.cover) {
        const img = document.createElement('img');
        img.src = p.cover;
        img.alt = p.title;
        img.loading = 'lazy';
        img.width = 800;
        img.height = 450;
        media.appendChild(img);
      } else {
        const ph = document.createElement('span');
        ph.className = 'card-placeholder-text';
        ph.textContent = p.title;
        media.appendChild(ph);
      }

      const body = document.createElement('div');
      body.className = 'card-body';
      const title = document.createElement('h3');
      title.textContent = p.title;
      const sub = document.createElement('p');
      sub.className = 'card-sub';
      sub.textContent = p.subtitle;
      const tags = document.createElement('div');
      tags.className = 'card-tags';
      (p.labels || p.tags).forEach(function (t) {
        const tag = document.createElement('span');
        tag.textContent = t;
        tags.appendChild(tag);
      });

      const info = document.createElement('div');
      info.className = 'card-info';
      info.appendChild(title);
      info.appendChild(sub);
      info.appendChild(tags);
      body.appendChild(info);

      const hasCase = (p.chapters && p.chapters.length > 0) || !!p.externalUrl;
      if (hasCase) {
        // 按钮独占一行，放在外层链接内部，用 span 避免嵌套 a 标签
        const btnRow = document.createElement('div');
        btnRow.className = 'card-btn-row';
        const btn = document.createElement('span');
        btn.className = 'card-detail-btn';
        const btnText = document.createElement('span');
        btnText.textContent = '一探究竟';
        const arrow = document.createElement('span');
        arrow.className = 'arrow';
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = '→';
        btn.appendChild(btnText);
        btn.appendChild(arrow);
        btnRow.appendChild(btn);
        body.appendChild(btnRow);
      }

      if (hasCase) {
        const link = document.createElement('a');
        link.className = 'card-link';
        if (p.externalUrl) {
          link.href = p.externalUrl;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        } else {
          link.href = 'case.html?id=' + encodeURIComponent(p.id);
        }
        link.setAttribute('aria-label', '查看 ' + p.title + ' 案例');
        link.appendChild(media);
        link.appendChild(body);
        card.appendChild(link);
      } else {
        const badge = document.createElement('span');
        badge.className = 'card-soon';
        badge.textContent = '案例整理中';
        media.appendChild(badge);
        card.appendChild(media);
        card.appendChild(body);
      }

      grid.appendChild(card);
    });

    observeReveals();
    balanceCardHeights();
  }

  // 统一各卡片高度与文字区高度：标题/副标题/标签同一水平线，按钮单独一行贴底对齐
  function balanceCardHeights() {
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(function (card) {
      card.style.aspectRatio = '';
      const body = card.querySelector('.card-body');
      if (body) body.style.height = '';
    });
    if (!cards.length) return;
    void document.body.offsetHeight; // 触发重排后再测量

    const bodies = Array.prototype.map.call(cards, function (card) { return card.querySelector('.card-body'); });
    const maxBody = Math.max.apply(null, bodies.map(function (b) {
      return b ? b.getBoundingClientRect().height : 0;
    }));
    // 所有文字区统一到最高值 → 信息区起始对齐、按钮贴底对齐
    bodies.forEach(function (b) { if (b) b.style.height = maxBody + 'px'; });

    cards.forEach(function (card) {
      const cardW = card.getBoundingClientRect().width;
      const needed = Math.max(maxBody * 2 + 8, cardW / 0.72);
      card.style.aspectRatio = String(cardW / needed);
    });
  }

  // 滚动渐显
  let io;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    }
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  }

  function fillContact() {
    const email = document.getElementById('contactEmail');
    const phone = document.getElementById('contactPhone');
    email.querySelector('strong').textContent = data.profile.email;
    email.href = 'mailto:' + data.profile.email;
    const phoneNumber = data.profile.phone.replace(/\s/g, '');
    phone.querySelector('strong').textContent = data.profile.phone;
    phone.href = 'tel:' + phoneNumber;
    document.getElementById('year').textContent = new Date().getFullYear();

    // 复制电话号码
    const copyBtn = document.getElementById('copyPhone');
    let copyTimer;
    copyBtn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      const done = function () {
        copyBtn.classList.add('copied');
        copyBtn.setAttribute('aria-label', '已复制电话号码');
        clearTimeout(copyTimer);
        copyTimer = setTimeout(function () {
          copyBtn.classList.remove('copied');
          copyBtn.setAttribute('aria-label', '复制电话号码');
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(phoneNumber).then(done).catch(function () { fallbackCopy(phoneNumber, done); });
      } else {
        fallbackCopy(phoneNumber, done);
      }
    });
  }

  function fallbackCopy(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) {}
    document.body.removeChild(ta);
  }

  renderFilters();
  renderCards();
  fillContact();
  observeReveals();

  let resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(balanceCardHeights, 150);
  });
})();
