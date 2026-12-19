const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function scrollToTop(signal: AbortSignal): Promise<void> {
  if (scrollY <= 1 || reducedMotion()) return Promise.resolve();
  return new Promise((resolve) => {
    const ac = new AbortController();
    const done = () => {
      ac.abort();
      resolve();
    };
    addEventListener('scrollend', done, { once: true, signal: ac.signal });
    addEventListener('scroll', () => scrollY <= 1 && done(), { passive: true, signal: ac.signal });
    signal.addEventListener('abort', done, { once: true, signal: ac.signal });
    setTimeout(done, 600);
    scrollTo({ top: 0, behavior: 'smooth' });
  });
}

let pendingHash: string | null = null;
let observer: MutationObserver | null = null;

document.addEventListener('astro:before-preparation', (e) => {
  observer?.disconnect();
  pendingHash = null;
  if (e.from.pathname === e.to.pathname || e.navigationType === 'traverse') return;

  if (e.to.hash) {
    pendingHash = e.to.hash;
  } else if (scrollY > 1 && !reducedMotion()) {
    const load = e.loader;
    e.loader = () => Promise.all([load(), scrollToTop(e.signal)]).then(() => {});
  }
});

document.addEventListener('astro:after-swap', () => {
  if (!pendingHash) return;
  const id = decodeURIComponent(pendingHash.slice(1));
  pendingHash = null;

  scrollTo({ left: 0, top: 0, behavior: 'instant' });
  const go = () => document.getElementById(id)?.scrollIntoView({
    behavior: reducedMotion() ? 'auto' : 'smooth',
  });

  const root = document.documentElement;
  if (!root.hasAttribute('data-astro-transition')) return void requestAnimationFrame(go);

  observer = new MutationObserver(() => {
    if (!root.hasAttribute('data-astro-transition')) {
      observer?.disconnect();
      requestAnimationFrame(go);
    }
  });
  observer.observe(root, { attributes: true, attributeFilter: ['data-astro-transition'] });
});
