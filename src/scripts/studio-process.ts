// Progressive enhancement: all stages remain readable without JavaScript.
const processList = document.querySelector<HTMLOListElement>('[data-process]');
if (processList) {
  const steps = Array.from(processList.querySelectorAll<HTMLElement>('[data-process-step]'));
  const sheet = document.querySelector<HTMLElement>('.process-sheet');
  const output = document.querySelector<HTMLElement>('[data-process-deliverable]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let animation: Animation | undefined;
  function select(index: number, animate = true) {
    steps.forEach((step, current) => {
      const active = current === index;
      step.classList.toggle('is-current', active);
      step.querySelector('button')?.setAttribute('aria-expanded', String(active));
      const detail = step.querySelector('p');
      if (detail) detail.hidden = !active;
    });
    sheet?.style.setProperty('--process-position', String(index / Math.max(1, steps.length - 1)));
    animation?.cancel();
    if (output) {
      output.textContent = steps[index].dataset.deliverable ?? '';
      if (animate && !reduced.matches) animation = output.animate([
        { opacity: 0, transform: 'translateY(10px) rotate(-1deg)' },
        { opacity: 1, transform: 'translateY(0) rotate(0)' },
      ], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
  }
  steps.forEach((step, index) => {
    const button = step.querySelector('button');
    if (!button) return;
    button.disabled = false;
    button.addEventListener('click', () => select(index));
    button.addEventListener('keydown', event => {
      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? steps.length - 1
        : (index + (event.key === 'ArrowDown' ? 1 : -1) + steps.length) % steps.length;
      select(next);
      steps[next].querySelector('button')?.focus();
    });
  });
  reduced.addEventListener('change', () => { if (reduced.matches) animation?.cancel(); });
  select(0, false);
}
export {};
