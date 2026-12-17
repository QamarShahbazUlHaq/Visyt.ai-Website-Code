'use strict';
// Opened straight from disk (file://), folders don't open their index.html,
// so point folder links at it. On the live website nothing changes.
(function () {
  if (location.protocol !== 'file:') return;
  document.querySelectorAll('a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (/^(https?:|mailto:|tel:|#)/.test(href)) return;
    const i = href.indexOf('#');
    const path = i < 0 ? href : href.slice(0, i);
    const hash = i < 0 ? '' : href.slice(i);
    if (path === '' || !(path.endsWith('/') || path === '.' || path === '..')) return;
    a.setAttribute('href', path.replace(/\/?$/, '/') + 'index.html' + hash);
  });
})();

// Every Hour: the animated "missed pay" example. Each finding appears in turn
// and the total counts up. With reduced motion, the final state shows at once.
(function () {
  const demos = document.querySelectorAll('[data-eh-demo]');
  if (!demos.length) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });

  demos.forEach(demo => {
    const finds = [...demo.querySelectorAll('.eh-find')];
    const value = demo.querySelector('.eh-total-value');
    const year = demo.querySelector('.eh-total-year');
    const meter = demo.querySelector('.eh-meter i');
    const replay = demo.querySelector('.eh-replay');
    const live = demo.querySelector('[aria-live]');
    const amounts = finds.map(f => Number(f.dataset.amount));
    const total = amounts.reduce((a, b) => a + b, 0);
    let timers = [];
    let frame = 0;

    const show = n => {
      const shown = amounts.slice(0, n).reduce((a, b) => a + b, 0);
      finds.forEach((f, i) => f.classList.toggle('is-shown', i < n));
      return shown;
    };
    const setTotal = v => {
      value.textContent = money.format(v);
      meter.style.width = (total ? (v / total) * 100 : 0) + '%';
    };
    const finish = () => {
      show(finds.length);
      setTotal(total);
      year.textContent = 'About ' + money.format(Math.round(total * 12)).replace('.00', '') + ' a year if it happens every month';
      if (live) live.textContent = 'Example total: ' + money.format(total) + ' of missed pay found in one month.';
    };
    const countTo = (from, to, ms) => {
      cancelAnimationFrame(frame);
      const start = performance.now();
      const step = now => {
        const t = Math.min(1, (now - start) / ms);
        const eased = 1 - Math.pow(1 - t, 3);
        setTotal(from + (to - from) * eased);
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };
    const run = () => {
      demo.classList.add('is-armed');
      timers.forEach(clearTimeout); timers = [];
      cancelAnimationFrame(frame);
      if (reduce) { finish(); return; }
      show(0); setTotal(0); year.textContent = ' ';
      let running = 0;
      finds.forEach((f, i) => {
        timers.push(setTimeout(() => {
          f.classList.add('is-shown');
          const from = running; running += amounts[i];
          countTo(from, running, 700);
          if (i === finds.length - 1) timers.push(setTimeout(finish, 750));
        }, 500 + i * 1100));
      });
    };

    if (replay) replay.addEventListener('click', run);
    if ('IntersectionObserver' in window && !reduce) {
      demo.classList.add('is-armed');
      show(0);
      setTotal(0);
      const seen = new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting)) { seen.disconnect(); run(); }
      }, { threshold: 0.35 });
      seen.observe(demo);
    } else {
      finish();
    }
  });
})();
