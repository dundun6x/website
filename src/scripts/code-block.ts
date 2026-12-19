function enhanceCodeBlocks() {
  for (const pre of document.querySelectorAll<HTMLPreElement>('article pre')) {
    if (pre.parentElement?.classList.contains('code-block')) continue;

    const label = pre.dataset.language;
    if (!label || label === 'plaintext') continue;

    const wrapper = document.createElement('div');
    wrapper.className = 'code-block';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'code-lang';
    button.title = 'copy';
    button.textContent = label;

    let timer: ReturnType<typeof setTimeout> | undefined;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(pre.textContent ?? '');
        button.textContent = 'copied';
        button.classList.add('copied');
        clearTimeout(timer);
        timer = setTimeout(() => {
          button.textContent = label;
          button.classList.remove('copied');
        }, 1500);
      } catch {
        button.textContent = 'failed';
      }
    });

    pre.replaceWith(wrapper);
    wrapper.append(pre, button);
  }
}

document.addEventListener('astro:page-load', enhanceCodeBlocks);
