type Meta = { id: string; name: string; from: number; to: number };

declare global {
  interface Window { __phases: Meta[]; __cycleLength: number }
}

export function initDashboard() {
  const phases = window.__phases;
  const len = window.__cycleLength;
  const $ = <T extends Element>(s: string) => document.querySelector<T>(s);

  // --- Name aus (gemocktem) Login
  const name = localStorage.getItem('pt-user');
  if (name) document.querySelectorAll('[data-username]').forEach((el) => (el.textContent = name));

  // --- Zyklustag / Phase
  const live = $('#phase-live')!;
  const marker = $<SVGGElement>('#ring-marker')!;
  const ring = $<SVGSVGElement>('#ring')!;
  const jumps = [...document.querySelectorAll<HTMLButtonElement>('[data-jump]')];
  let currentPhase = '';
  let currentDay = 3;

  const setDay = (day: number, announce = true) => {
    day = Math.max(1, Math.min(len, Math.round(day)));
    currentDay = day;
    const p = phases.find((x) => day >= x.from && day <= x.to) ?? phases[0];
    marker.setAttribute('aria-valuenow', String(day));
    marker.setAttribute('aria-valuetext', `Tag ${day}, ${p.name}`);
    jumps.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.jumpPhase === p.id)));
    $('[data-phase-name]')!.textContent = p.name;
    $('[data-phase-days]')!.textContent = `Tag ${day} von ${len}`;
    marker.style.transform = `rotate(${((day - 0.5) / len) * 360}deg)`;
    document.querySelectorAll<SVGElement>('[data-arc]').forEach((a) =>
      (a.style.opacity = a.dataset.arc === p.id ? '1' : '0.3'));
    if (p.id !== currentPhase) {
      document.querySelectorAll<HTMLElement>('[data-phase-panel]').forEach((el) =>
        (el.hidden = el.dataset.phasePanel !== p.id));
      currentPhase = p.id;
      if (announce) live.textContent = `Aktuelle Phase: ${p.name}`;
      document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((c) => carousels.get(c)?.());
    }
    localStorage.setItem('pt-day', String(day));
  };

  // Phase per Button wählen (Alternative zum Ziehen, WCAG 2.5.7)
  jumps.forEach((b) => b.addEventListener('click', () => setDay(Number(b.dataset.jump))));

  // Marker am Ring ziehen oder auf den Ring klicken
  const dayFromPointer = (e: PointerEvent) => {
    const r = ring.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    let deg = (Math.atan2(dy, dx) * 180) / Math.PI + 90; // 0° = oben
    if (deg < 0) deg += 360;
    return Math.floor((deg / 360) * len) + 1;
  };
  const onRing = (e: PointerEvent) => {
    const r = ring.getBoundingClientRect();
    const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)) / (r.width / 280);
    return d > 85 && d < 145; // Ring-Radius 120 im viewBox-Maß
  };
  let dragging = false;
  ring.addEventListener('pointerdown', (e) => {
    if (!onRing(e) && !(e.target as Element).closest('#ring-marker')) return;
    dragging = true;
    ring.setPointerCapture(e.pointerId);
    marker.classList.add('dragging');
    setDay(dayFromPointer(e));
  });
  ring.addEventListener('pointermove', (e) => { if (dragging) setDay(dayFromPointer(e)); });
  const stop = () => { dragging = false; marker.classList.remove('dragging'); };
  ring.addEventListener('pointerup', stop);
  ring.addEventListener('pointercancel', stop);

  // Tastatur: Pfeile ±1 Tag, Bild auf/ab = nächste Phase, Pos1/Ende
  marker.addEventListener('keydown', (e) => {
    const idx = phases.findIndex((x) => currentDay >= x.from && currentDay <= x.to);
    const map: Record<string, number> = {
      ArrowRight: currentDay + 1, ArrowUp: currentDay + 1, ArrowLeft: currentDay - 1, ArrowDown: currentDay - 1,
      PageUp: phases[(idx + 1) % phases.length].from, PageDown: phases[(idx - 1 + phases.length) % phases.length].from,
      Home: 1, End: len,
    };
    if (e.key in map) { e.preventDefault(); setDay(map[e.key]); }
  });

  // --- Animation pausieren (WCAG 2.2.2) + reduced motion
  const toggle = $<HTMLButtonElement>('#motion-toggle')!;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let paused = reduce || localStorage.getItem('pt-motion') === 'off';
  const applyMotion = () => {
    document.body.classList.toggle('motion-paused', paused);
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.textContent = paused ? '▶ Animation starten' : '⏸ Animation pausieren';
    if (paused) document.querySelectorAll<HTMLElement>('.bubble').forEach((b) => (b.style.transform = ''));
  };
  toggle.addEventListener('click', () => {
    paused = !paused;
    localStorage.setItem('pt-motion', paused ? 'off' : 'on');
    applyMotion();
  });
  applyMotion();

  // --- Parallax: Kugeln folgen sanft der Maus
  let raf = 0;
  window.addEventListener('pointermove', (e) => {
    if (paused || e.pointerType !== 'mouse') return;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const nx = e.clientX / innerWidth - 0.5;
      const ny = e.clientY / innerHeight - 0.5;
      document.querySelectorAll<HTMLElement>('.bubble').forEach((b) => {
        const d = Number(b.dataset.depth || 10);
        b.style.transform = `translate(${-nx * d}px, ${-ny * d}px)`;
      });
    });
  });

  // --- Karussell: zentrierte aktive Karte, Punkte, Pfeile, Maus-Drag
  const carousels = new Map<HTMLElement, () => void>();
  document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((root) => {
    const track = root.querySelector<HTMLElement>('[data-track]')!;
    const slides = [...track.querySelectorAll<HTMLElement>('[data-slide]')];
    const dots = [...root.querySelectorAll<HTMLButtonElement>('[data-dot]')];
    const prev = root.querySelector<HTMLButtonElement>('[data-prev]')!;
    const next = root.querySelector<HTMLButtonElement>('[data-next]')!;
    let active = 0;

    const goTo = (i: number) => {
      const s = slides[Math.max(0, Math.min(slides.length - 1, i))];
      track.scrollTo({ left: s.offsetLeft - (track.clientWidth - s.clientWidth) / 2, behavior: paused ? 'auto' : 'smooth' });
    };
    const update = () => {
      const center = track.scrollLeft + track.clientWidth / 2;
      let best = 0, bestD = Infinity;
      slides.forEach((s, i) => {
        const d = Math.abs(s.offsetLeft + s.clientWidth / 2 - center);
        const t = Math.min(1, d / (s.clientWidth + 20));
        s.style.transform = `scale(${1 - 0.12 * t})`;
        if (d < bestD) { bestD = d; best = i; }
      });
      active = best;
      dots.forEach((d, i) => d.setAttribute('aria-current', String(i === active)));
      prev.disabled = active === 0;
      next.disabled = active === slides.length - 1;
    };
    carousels.set(root, update);

    prev.addEventListener('click', () => goTo(active - 1));
    next.addEventListener('click', () => goTo(active + 1));
    dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));
    track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(active + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(active - 1); }
    });
    window.addEventListener('resize', update);
    update();

    // Drag-to-swipe mit der Maus (Touch scrollt nativ)
    let startX = 0, startLeft = 0, dragging = false, moved = false;
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || (e.target as HTMLElement).closest('button')) return;
      dragging = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
      track.style.scrollSnapType = 'none';
    });
    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 3) moved = true;
      track.scrollLeft = startLeft - dx;
    });
    window.addEventListener('pointerup', () => {
      if (!dragging) return;
      dragging = false;
      track.style.scrollSnapType = '';
      if (moved) goTo(active);
    });
    track.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  });

  setDay(Number(localStorage.getItem('pt-day') ?? 3), false);

  // --- Merken & Wochenplan (gemockt)
  document.querySelectorAll<HTMLButtonElement>('[data-fav]').forEach((b) =>
    b.addEventListener('click', () => b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'))));
  document.querySelectorAll<HTMLButtonElement>('[data-plan]').forEach((b) =>
    b.addEventListener('click', () => {
      const on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', String(on));
      b.querySelector('[data-plan-label]')!.textContent = on ? 'Im Wochenplan ✓' : 'Zum Wochenplan';
      b.querySelector('[data-plan-icon]')!.innerHTML = on ? '<path d="M5 12l5 5 9-10"/>' : '<path d="M12 5v14M5 12h14"/>';
    }));
}
