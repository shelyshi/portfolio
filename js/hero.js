(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 打字特效 ---------- */
  const lines = document.querySelectorAll('.hero-title span[data-type]');

  function typeLine(el, delay) {
    const text = el.getAttribute('data-type');
    if (reduceMotion) {
      el.innerHTML = text;
      return;
    }
    el.textContent = '';
    el.classList.add('type-caret');
    const chars = Array.from(text);
    let i = 0;
    setTimeout(function step() {
      if (i <= chars.length) {
        el.textContent = chars.slice(0, i).join('');
        i++;
        // 中文字符稍慢，标点稍停顿
        const ch = chars[i - 1] || '';
        const pause = /[，。、！？]/.test(ch) ? 170 : (44 + Math.random() * 36);
        setTimeout(step, pause);
      } else {
        setTimeout(function () { el.classList.remove('type-caret'); }, 900);
      }
    }, delay);
  }

  if (lines.length) {
    // 第一行先打，第二行稍后接续
    typeLine(lines[0], 500);
    const firstLen = lines[0].getAttribute('data-type').length;
    typeLine(lines[1], 500 + firstLen * 80 + 320);
  }

  /* ---------- 视差效果 ---------- */
  if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    const layers = document.querySelectorAll('[data-parallax]');
    const hero = document.getElementById('hero');
    let raf = null;

    hero.addEventListener('mousemove', function (e) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        const rect = hero.getBoundingClientRect();
        const dx = (e.clientX - rect.left) / rect.width - 0.5;
        const dy = (e.clientY - rect.top) / rect.height - 0.5;

        layers.forEach(function (layer) {
          const depth = parseFloat(layer.getAttribute('data-parallax'));
          const x = -dx * depth * 200;
          const y = -dy * depth * 200;
          if (layer.classList.contains('hero-sphere')) {
            layer.style.transform = 'translate(calc(-50% + ' + x + 'px), calc(-50% + ' + y + 'px))';
          } else {
            layer.style.transform = 'translate(' + x + 'px,' + y + 'px)';
          }
        });
        raf = null;
      });
    });

    hero.addEventListener('mouseleave', function () {
      layers.forEach(function (layer) {
        layer.style.transform = layer.classList.contains('hero-sphere')
          ? 'translate(-50%, -50%)'
          : 'translate(0,0)';
      });
    });
  }
})();
