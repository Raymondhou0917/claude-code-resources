(() => {
  const dialog = document.querySelector('#quick-reader');
  if (!dialog.showModal) return;
  const { guides, articles } = JSON.parse(document.querySelector('#reader-index').textContent);
  const pane = dialog.querySelector('#reader-scroll');
  const label = dialog.querySelector('#reader-label');
  const close = dialog.querySelector('#reader-close');
  const share = dialog.querySelector('#reader-share');
  const manual = dialog.querySelector('#reader-manual');
  const field = manual.querySelector('input');
  let shareTimer;
  function shareArticle(url) {
    clearTimeout(shareTimer);
    manual.hidden = true;
    field.value = url || '';
    share.hidden = !url;
    share.textContent = '複製文章連結';
  }
  share.addEventListener('click', async () => {
    const url = field.value;
    const signal = request.signal;
    if (!url || signal.aborted) return;
    clearTimeout(shareTimer);
    share.textContent = '複製文章連結';
    try {
      await navigator.clipboard.writeText(url);
      if (signal.aborted) return;
      manual.hidden = true;
      share.textContent = '連結已複製';
      clearTimeout(shareTimer);
      shareTimer = setTimeout(() => { share.textContent = '複製文章連結'; }, 2000);
    } catch {
      if (signal.aborted) return;
      manual.hidden = false;
      field.focus();
      field.select();
    }
  });
  const legacy = { '#lesson-1': '/learn/ai-agent-basics/', '#lesson-2': '/learn/mac-setup/' };
  let origin, savedY, request;

  function node(tag, text, cls) {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    return el;
  }
  function link(url, text) {
    const a = node('a', text);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
  }
  function reset(title, source, articleUrl) {
    shareArticle(articleUrl);
    request?.abort();
    request = new AbortController();
    if (!dialog.open) {
      origin = source;
      savedY = scrollY;
      if (!legacy[location.hash] && !history.state?.ccReader) history.pushState({ccReader:true}, '', location.href);
      document.documentElement.classList.add('reading-guide');
      dialog.showModal();
    }
    label.textContent = title;
    pane.replaceChildren();
    pane.scrollTop = 0;
    close.focus({preventScroll:true});
    return request.signal;
  }
  function dismiss() {
    if (history.state?.ccReader) history.back();
    else dialog.close();
  }
  window.addEventListener('popstate', () => {
    if (dialog.open) dialog.close();
    else if (history.state?.ccReader && origin?.isConnected) origin.click();
  });
  dialog.addEventListener('cancel', e => { e.preventDefault(); dismiss(); });
  close.onclick = dismiss;
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dismiss();
  });
  dialog.addEventListener('close', () => {
    request?.abort();
    shareArticle();
    pane.replaceChildren();
    document.documentElement.classList.remove('reading-guide');
    if (legacy[location.hash]) history.replaceState(history.state, '', location.pathname + location.search + '#path');
    origin?.focus({preventScroll:true});
    window.scrollTo({top:savedY, behavior:'instant'});
  });

  function player(id, title, start=0, surface) {
    const iframe = node('iframe');
    iframe.title = title;
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&start=' + start;
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    window.ccAnalytics?.watch(iframe,id,surface,request.signal);
    return iframe;
  }
  function offer() {
    return document.getElementById('reader-offer').content.cloneNode(true);
  }
  function movie(guide) {
    const wrap = node('div', '', 'reader-movie');
    const {id, title, start, tip} = guide;
    const button = node('button');
    button.type = 'button';
    const thumb = node('img');
    thumb.alt = '';
    thumb.src = 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg';
    const time = String(Math.floor(start/60)).padStart(2,'0') + ':' + String(start%60).padStart(2,'0');
    button.append(thumb, node('span', '▶　雷小蒙說 AI　' + time + ' 起'));
    const play = () => {
      button.replaceWith(player(id,title,start));
      wrap.classList.add('watching');
    };
    const copy = node('div');
    copy.append(node('p',tip),link('https://www.youtube.com/watch?v='+id+'&t='+start+'s','在 YouTube 看完整影片 ↗'));
    wrap.append(button,copy);
    button.onclick = play;
    return wrap;
  }

  async function guideView(url, a, auto) {
    const guide = guides[url.pathname];
    const signal = reset(guide.short, a, location.origin + url.pathname + url.hash);
    const media = movie(guide);
    const play = media.querySelector("button");
    play.disabled = true;
    const body = node('div','正在讀取教學…','reader-lesson practice');
    pane.append(media,body);
    try {
      const res = await fetch(url.pathname,{signal,redirect:'error'});
      if (!res.ok) throw Error();
      const doc = new DOMParser().parseFromString(await res.text(),'text/html');
      const article = doc.querySelector('article.guide-article');
      if (!article || signal.aborted) throw Error();
      article.querySelectorAll('script,iframe,.film,.intro-movie,.kicker,.guide-footer').forEach(el=>el.remove());
      for (const el of article.querySelectorAll('[href],[src]')) {
        const attr = el.hasAttribute('href') ? 'href' : 'src';
        const absolute = new URL(el.getAttribute(attr),url);
        el.setAttribute(attr,absolute.href);
        if (attr === 'href' && absolute.origin !== location.origin) {
          el.target = '_blank';
          el.rel = 'noopener';
        }
      }
      body.replaceChildren(article);
      bindPractice(body);
      window.ccAnalytics?.article('guide',url.pathname.split('/')[2],signal);
      play.disabled = false;
      if (auto) play.click();
      const section = url.hash && article.querySelector('[id="'+CSS.escape(url.hash.slice(1))+'"]');
      if (section) pane.scrollTop = section.getBoundingClientRect().top - pane.getBoundingClientRect().top - 12;
    } catch {
      if (!signal.aborted) {
        play.remove();
        const fallback = node('a','開啟獨立文章 →');
        fallback.href = url.href;
        fallback.dataset.fullPage = 'true';
        body.replaceChildren(node('p','暫時無法顯示文章。'), fallback);
      }
    }
  }
  const partners = {
    'ai-agent-team':'MzqJ2tm_25c','notion-n8n-ai-agent-comparison':'d_bq31eyXZ0',
    'claude-code-codex-migration':'pBAIoPsgxU0','ai-agent-7-layer-architecture':'r0PvmEYrXtk',
    'zeabur-migration-guide':'ND_nstAJeT4'
  };
  function postView(a, slug) {
    reset('雷蒙三十　／　文章速覽', a, a.href);
    const el = node('article','','reader-post');
    const image = a.querySelector('img');
    if (image) el.append(image.cloneNode());
    el.append(node('h2',a.querySelector('.res-card-title').textContent),node('p',a.querySelector('.res-card-desc').textContent));
    const list = node('ol');
    for (const title of articles[slug]) list.append(node('li',title));
    el.append(list,link(a.href,'到雷蒙三十閱讀全文 ↗'));
    pane.append(el);
    window.ccAnalytics?.article('post',slug,request.signal);
    if (partners[slug]) pane.append(movie({id:partners[slug],title:'雷小蒙說 AI',tip:'搭配這篇文章的延伸影片',start:0}));
  }
  function openLegacy() {
    const path = legacy[location.hash];
    if (path) guideView(new URL(path,location.origin),document.querySelector('a[href="'+path+'"]'),false);
  }
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    // Comparison videos stay inside the reader, including the next action.
    const video = e.target.closest('button[data-inline-video]');
    if (video) {
      const title = video.textContent.replace('▶', '').trim();
      reset('影片速覽', video);
      const el = node('div', '', 'reader-post');
      const back = node('button', '回到比較表', 'vs-return');
      back.onclick = dismiss;
      el.append(player(video.dataset.inlineVideo, title, 0, 'video'), node('h2', title), back);
      pane.append(el);
      return;
    }
    const a = e.target.closest('a[href]');
    if (!a || a.hasAttribute('download') || a.dataset.fullPage) return;
    const url = new URL(a.href);
    if (url.origin === location.origin && guides[url.pathname]) {
      e.preventDefault();
      guideView(url,a,a.hasAttribute('data-play-guide'));
    } else if (dialog.contains(a)) {
      if (url.origin === location.origin && url.pathname === '/') {
        e.preventDefault();
        dialog.addEventListener('close',()=>{if (url.hash) {
          if (url.hash !== location.hash) location.hash = url.hash;
          else document.getElementById(url.hash.slice(1))?.scrollIntoView({block:'start'});
        }},{once:true});
        dismiss();
      }
    } else if (url.hostname === 'raymondhouch.com' && a.matches('.res-card') && articles[url.pathname.split('/').at(-2)]) {
      e.preventDefault();
      postView(a,url.pathname.split('/').at(-2));
    } else if (['www.youtube.com','youtube.com','youtu.be'].includes(url.hostname)) {
      const id = url.hostname === 'youtu.be' ? url.pathname.slice(1) : url.searchParams.get('v');
      if (!/^[\w-]{11}$/.test(id || '')) return;
      e.preventDefault();
      const title = (a.querySelector('.res-bookmark-title,.res-card-title') || a).textContent.trim();
      reset('影片速覽',a);
      const el = node('div','','reader-post');
      el.append(player(id,title,parseInt(url.searchParams.get('t'),10)||0,'video'),node('h2',title),link(a.href,'在 YouTube 開啟 ↗'));
      pane.append(el,offer());
    }
  });
  window.addEventListener('hashchange',openLegacy);
  openLegacy();
})();
