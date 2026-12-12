(() => {
  const sheet = document.querySelector('.homepage-artboard');
  if (!sheet) return;

  function fitDesktopArtboard() {
    sheet.style.setProperty('--home-scale', document.documentElement.clientWidth / 1672);
  }
  fitDesktopArtboard();
  new ResizeObserver(() => requestAnimationFrame(fitDesktopArtboard)).observe(document.documentElement);

  const mode = new URLSearchParams(location.search).get('motion');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  if (mode === 'off' || preference.matches) return;

  const viewedKey = 'star-jar-opening-v2-viewed';
  let viewed = false;
  try {
    viewed = sessionStorage.getItem(viewedKey) === '1';
    sessionStorage.setItem(viewedKey, '1');
  } catch {
    // Local files may not have a writable session.
  }
  if (mode === 'ambient' || (viewed && mode !== 'replay')) {
    sheet.dataset.ambient = '';
    return;
  }

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    sheet.dataset.ambient = '';
    return;
  }
  const width = canvas.width = sheet.clientWidth;
  const height = canvas.height = width < 1672 ? Math.min(window.innerHeight, sheet.clientHeight) : 941;
  canvas.className = 'home-opening';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.height = `${height}px`;
  const scaleX = width / 1672;
  const scaleY = height / 941;
  const markScale = Math.max(.56, Math.min(scaleX, scaleY));

  const skip = document.createElement('button');
  skip.className = 'home-opening-skip';
  skip.type = 'button';
  skip.textContent = ui('跳过入场');
  sheet.dataset.opening = '';

  const background = sheet.querySelector('.background-fill');
  const paperColor = getComputedStyle(background).backgroundColor;
  const fibres = new Image();
  fibres.src = '素材/纸纤维.webp';
  const star = new Image();
  star.src = '素材/首页分层/入场飞星.png';
  let paperGrain;
  fibres.decode().then(() => {
    paperGrain = ctx.createPattern(fibres, 'repeat');
  }).catch(() => {});
  ctx.fillStyle = paperColor;
  ctx.fillRect(0, 0, width, height);
  sheet.prepend(skip, canvas);

  const duration = Number(sheet.dataset.openingDuration);
  const cancel = new AbortController();
  let frame;
  let start;

  function ease(value) {
    const t = Math.min(1, Math.max(0, value));
    return t * t * (3 - 2 * t);
  }

  function point(t) {
    const s = 1 - t;
    return {
      x: (83 * s ** 3 + 3 * 388 * s ** 2 * t + 3 * 1035 * s * t ** 2 + 1420 * t ** 3) * scaleX,
      y: (856 * s ** 3 + 3 * 817 * s ** 2 * t + 3 * 137 * s * t ** 2 + 82 * t ** 3) * scaleY,
    };
  }

  function paintPaper(head, progress) {
    ctx.save();
    ctx.fillStyle = paperColor;
    ctx.fillRect(0, 0, width, height);
    if (paperGrain) {
      ctx.globalAlpha = .15;
      ctx.fillStyle = paperGrain;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 1;
    }

    // Pull a curved paper edge along the same path as the star.
    const departure = width * .39 * ease((progress - .83) / .17);
    const leadIn = width * .24 * (1 - ease(progress / .22));
    const overscan = 64;
    ctx.beginPath();
    ctx.moveTo(-overscan, -overscan);
    for (let y = -overscan; y <= height + overscan + 8; y += 8) {
      const distance = (y - head.y) / height;
      const bow = -.17 * (1 - Math.cos(Math.PI * distance)) / 2;
      const grain = (1.8 * Math.sin(y * .19) + 2.5 * Math.sin(y * .069)) * markScale;
      ctx.lineTo(head.x + width * (.56 * distance + bow) + departure - leadIn + grain, y);
    }
    ctx.lineTo(-overscan, height + overscan + 8);
    ctx.closePath();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = '#000';
    if ('filter' in ctx) {
      ctx.filter = `blur(${10 * markScale}px)`;
    } else {
      ctx.shadowColor = '#000';
      ctx.shadowBlur = 20 * markScale;
    }
    ctx.fill();
    ctx.restore();
  }

  const strokes = [
    { color: '#dcb36e', weight: 7, spread: 0 },
    { color: '#ab9bd1', weight: 4, spread: 13 },
    { color: '#a7bde7', weight: 3, spread: -11 },
  ];
  function drawTail(progress, opacity) {
    const tailStart = Math.max(0, progress - .31);
    const segments = 32;
    for (const { color, weight, spread } of strokes) {
      const upper = [], lower = [];
      for (let i = 0; i <= segments; i++) {
        const fraction = i / segments;
        const { x, y } = point(tailStart + (progress - tailStart) * fraction);
        const centre = y + spread * markScale * Math.sin(Math.PI * fraction);
        const radius = weight * markScale * Math.sin(Math.PI * fraction) ** .85 * (.84 + .16 * Math.sin(i * 2.8));
        upper.push([x, centre - radius]);
        lower.push([x, centre + radius]);
      }
      ctx.beginPath();
      ctx.moveTo(...upper[0]);
      for (const edge of upper.slice(1)) ctx.lineTo(...edge);
      for (const edge of lower.reverse()) ctx.lineTo(...edge);
      ctx.closePath();
      ctx.globalAlpha = opacity * .86;
      ctx.fillStyle = color;
      ctx.fill();
    }
  }

  function drawStar({ x, y }, size, opacity) {
    if (!star.complete || !star.naturalWidth) return;
    ctx.globalAlpha = opacity;
    const scaled = size * markScale;
    ctx.drawImage(star, x - scaled / 2, y - scaled / 2, scaled, scaled);
  }

  function finish(focusHome = false) {
    const restoreFocus = focusHome || document.activeElement === skip;
    cancelAnimationFrame(frame);
    cancel.abort();
    canvas.remove();
    skip.remove();
    delete sheet.dataset.opening;
    if (!preference.matches) sheet.dataset.ambient = '';
    if (restoreFocus) {
      const heading = sheet.querySelector('.home-intro h1');
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }

  function render(now) {
    start ??= now;
    const time = Math.min(1, (now - start) / duration);
    const progress = ease((time - .09) / .70);
    const head = point(progress);
    const starOpacity = ease(time / .11) * (1 - ease((time - .76) / .13));
    const trailOpacity = ease((time - .14) / .19) * (1 - ease((time - .68) / .27));
    ctx.clearRect(0, 0, width, height);
    paintPaper(head, progress);
    drawTail(progress, trailOpacity);
    for (const [lag, size, opacity] of [[.09, 16, .62], [.19, 11, .44], [.27, 8, .32]]) {
      if (progress > lag) drawStar(point(progress - lag), size, opacity * trailOpacity);
    }
    drawStar(head, 24 + 50 * ease(time / .31) - 24 * ease((time - .63) / .19), starOpacity);
    ctx.globalAlpha = 1;
    if (time < 1) frame = requestAnimationFrame(render);
    else finish();
  }

  skip.addEventListener('click', () => finish(true), { signal: cancel.signal });
  document.addEventListener('focusin', event => {
    if (event.target !== skip) finish();
  }, { signal: cancel.signal });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      finish(true);
    }
  }, { signal: cancel.signal });
  preference.addEventListener('change', event => { if (event.matches) finish(); }, { signal: cancel.signal });
  frame = requestAnimationFrame(render);
})();
