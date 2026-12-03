type Meta = { id: string; name: string; emoji: string; from: number; to: number };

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
  const slider = $<HTMLInputElement>('#day')!;
  const out = $<HTMLOutputElement>('#day-out')!;
  const live = $('#phase-live')!;
  const marker = $<SVGGElement>('#ring-marker')!;
  let currentPhase = '';

  const setDay = (day: number, announce = true) => {
    const p = phases.find((x) => day >= x.from && day <= x.to) ?? phases[0];
    slider.value = String(day);
    out.textContent = `Tag ${day}`;
    $('[data-phase-name]')!.textContent = p.name;
    $('[data-phase-emoji]')!.textContent = p.emoji;
    $('[data-phase-days]')!.textContent = `Tag ${day} von ${len}`;
    marker.style.transform = `rotate(${((day - 0.5) / len) * 360}deg)`;
    document.querySelectorAll<SVGElement>('[data-arc]').forEach((a) =>
      (a.style.opacity = a.dataset.arc === p.id ? '1' : '0.35'));
    if (p.id !== currentPhase) {
      document.querySelectorAll<HTMLElement>('[data-phase-panel]').forEach((el) =>
        (el.hidden = el.dataset.phasePanel !== p.id));
      currentPhase = p.id;
      if (announce) live.textContent = `Aktuelle Phase: ${p.name}`;
      document.querySelectorAll<HTMLElement>('[data-carousel]').forEach(updateButtons);
    }
    localStorage.setItem('pt-day', String(day));
  };
  slider.addEventListener('input', () => setDay(Number(slider.value)));
  setDay(Number(localStorage.getItem('pt-day') ?? 3), false);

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

  // --- Karussell: Buttons, Drag mit Maus, Merken
  function updateButtons(root: HTMLElement) {
    const track = root.querySelector<HTMLElement>('[data-track]')!;
    const prev = root.querySelector<HTMLButtonElement>('[data-prev]')!;
    const next = root.querySelector<HTMLButtonElement>('[data-next]')!;
    prev.disabled = track.scrollLeft <= 4;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  }

  document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((root) => {
    const track = root.querySelector<HTMLElement>('[data-track]')!;
    const step = () => (track.querySelector('li')?.clientWidth ?? 280) + 20;
    root.querySelector('[data-prev]')!.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    root.querySelector('[data-next]')!.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
    track.addEventListener('scroll', () => updateButtons(root), { passive: true });
    updateButtons(root);

    // Drag-to-swipe mit der Maus (Touch scrollt nativ)
    let startX = 0, startLeft = 0, dragging = false, moved = false;
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || (e.target as HTMLElement).closest('button')) return;
      dragging = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
      track.style.scrollSnapType = 'none';
      track.classList.add('cursor-grabbing');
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
      track.classList.remove('cursor-grabbing');
    });
    track.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  });

  document.querySelectorAll<HTMLButtonElement>('[data-fav]').forEach((b) =>
    b.addEventListener('click', () => b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'))));
}
