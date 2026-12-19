const original = 'xxxxxx';
let timer: ReturnType<typeof setInterval> | undefined;

function startSwitching() {
  if (timer) {
    clearInterval(timer);
    timer = undefined;
  }

  const els = document.querySelectorAll('.switching-name');
  if (els.length === 0) return;

  let reverse = false;
  function animate() {
    const target = reverse ? original : 'dundun';
    reverse = !reverse;
    [...target].forEach((char, i) => {
      setTimeout(() => {
        els.forEach((el) => {
          const curr = el.textContent ?? '';
          el.textContent = curr.slice(0, i) + char + curr.slice(i + 1);
        });
      }, i * 100);
    });
  }

  timer = setInterval(animate, 3200);
}

document.addEventListener('astro:page-load', startSwitching);
