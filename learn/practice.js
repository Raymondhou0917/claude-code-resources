function bindPractice(root) {
  for (const group of root.querySelectorAll('.answers')) {
    group.addEventListener('click', event => {
      const answer = event.target.closest('button');
      if (!answer) return;
      for (const item of group.children) item.setAttribute('aria-pressed', String(item === answer));
      group.nextElementSibling.textContent = answer.dataset.feedback;
    });
  }
  for (const copy of root.querySelectorAll('.copy')) {
    copy.addEventListener('click', async () => {
      const code = copy.closest('.prompt').querySelector('code');
      try {
        await navigator.clipboard.writeText(code.textContent);
        copy.textContent = '已複製';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        window.getSelection().removeAllRanges();
        window.getSelection().addRange(range);
        copy.textContent = '已選取，請複製';
      }
      setTimeout(() => { copy.textContent = '複製指令'; }, 2200);
    });
  }
  for (const play of root.querySelectorAll('.film button')) play.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.title = play.getAttribute('aria-label');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + play.dataset.video + '?autoplay=1&start=' + play.dataset.start;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    play.parentElement.classList.add('playing');
    window.ccAnalytics?.watch(frame,play.dataset.video);
    play.replaceWith(frame);
    frame.focus();
  });
}
bindPractice(document);
