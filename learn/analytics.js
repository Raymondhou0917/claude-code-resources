// Measurement must never be required for reading, playback or form submission.
(() => {
  const key = 'cc.recent.v1';
  const ttl = 30 * 60 * 1000;
  const localGuide = location.pathname.match(/^\/learn\/([a-z0-9-]+)\/$/)?.[1];
  const empty = {surface:'home', article:'-', video:'-'};
  let recent;
  try { recent = JSON.parse(sessionStorage.getItem(key)); } catch {}
  function last() {
    if (recent && Date.now() - recent.at < ttl && /^(guide|post|page|video|feature)$/.test(recent.surface)
        && /^[a-z0-9-]{1,64}$/.test(recent.article) && /^(-|[\w-]{11})$/.test(recent.video)) return recent;
    return empty;
  }
  function remember(ctx) {
    recent = {...ctx, at:Date.now()};
    try { sessionStorage.setItem(key, JSON.stringify(recent)); } catch {}
    return recent;
  }
  function code(ctx) {
    return [ctx.surface, ctx.article, ctx.video].join(':');
  }
  function send(name, ctx, action, params={}) {
    try {
      window.gtag?.('event', name, {
        // Existing event-scoped GA4 custom definition. No visitor IDs or form values.
        cta_location: action + ':' + code(ctx),
        content_group: ctx.surface + ':' + ctx.article,
        ...(ctx.video !== '-' ? {video_url:'https://www.youtube.com/watch?v=' + ctx.video, video_provider:'youtube'} : {}),
        ...params
      });
    } catch {}
  }

  function article(surface, slug, signal) {
    if (!/^[a-z0-9-]{1,64}$/.test(slug)) return;
    const ctx = remember({surface,article:slug,video:'-'});
    send('cc_article_view',ctx,'open');
    // Count visible time, including the time spent with an embedded video.
    let left=10000, started, timer;
    function stop() {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', tick);
      window.removeEventListener('pagehide', stop);
    }
    function tick() {
      if (started != null) left -= performance.now() - started;
      started = null;
      clearTimeout(timer);
      if (document.hidden) return;
      started = performance.now();
      timer = setTimeout(() => { stop(); send('cc_article_10s',ctx,'visible'); }, left);
    }
    signal?.addEventListener('abort',stop,{once:true});
    document.addEventListener('visibilitychange',tick);
    window.addEventListener('pagehide',stop,{once:true});
    tick();
  }

  let ytReady;
  function youtube() {
    if (window.YT?.Player) return Promise.resolve(window.YT);
    if (!ytReady) ytReady = new Promise((resolve,reject) => {
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        resolve(window.YT);
        previous?.();
      };
      const script=document.createElement('script');
      script.src='https://www.youtube.com/iframe_api';
      script.onerror=reject;
      document.head.appendChild(script);
    });
    return ytReady;
  }
  function watch(frame, id, surface, signal) {
    if (!/^[\w-]{11}$/.test(id)) return;
    const src=new URL(frame.src);
    src.searchParams.set('enablejsapi','1');
    src.searchParams.set('origin',location.origin);
    frame.src=src.href;
    const ctx = surface ? {surface,article:'-',video:'-'} : {...last(),video:'-'};
    const video = {...ctx,video:id};
    const fields = {video_title:frame.title.slice(0,100)};
    send('cc_video_open',video,'open',fields);
    // Prepare the iframe immediately. The player still works if the API is blocked.
    queueMicrotask(async () => {
      let player, retry, started=false, ended=false;
      function observe(event) {
        if (!frame.isConnected || signal?.aborted) return;
        const state = event.target.getPlayerState();
        if (state === 1 && !started) {
          started=true;
          retry?.remove();
          remember(video);
          send('cc_video_start',video,'play',fields);
        }
        if (state === 0 && started && !ended) {
          ended=true;
          send('cc_video_end',video,'end',fields);
        }
      }
      try {
        const api=await youtube();
        if (signal?.aborted || !frame.isConnected) return;
        player = new api.Player(frame,{events:{onReady:observe,onStateChange:observe}});
        // Seeking straight to a chapter sometimes leaves the embed unstarted.
        // Let the viewer choose playback from the beginning without leaving the page.
        if (Number(src.searchParams.get('start')) > 0) setTimeout(() => {
          if (started || !frame.isConnected || signal?.aborted || !player.seekTo) return;
          retry = document.createElement('button');
          retry.type = 'button';
          retry.className = 'cc-retry-video';
          retry.textContent = '影片沒播放？從頭開始看';
          retry.onclick = () => { player.seekTo(0,true); player.playVideo(); };
          frame.after(retry);
        }, 5000);
        signal?.addEventListener('abort', () => { try { player.destroy(); } catch {} }, {once:true});
      } catch { /* An open is not evidence of playback. */ }
    });
  }

  const destinations = new Map([
    ['lifehacker.tw/courses/24hr-claude-code-tutorial','mini'],
    ['ai.lifehacker.tw/course','bootcamp'],
    ['shifu.tw/course/trial/ai-agent-bootcamp','trial'],
    ['shifuclass.com/w49Bo','advisor']
  ]);
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    const action = destinations.get(link.hostname + link.pathname.replace(/\/$/,''));
    if (action) send('cc_course_click',last(),action,{link_id:link.dataset.trackCta || 'footer'});
  },true);

  function newsletter(utm) {
    const ctx = last();
    const marker='cc1:' + code(ctx);
    // Preserve an incoming campaign and keep the CC marker on the Kit form.
    if (!utm.get('utm_content')) utm.set('utm_content',marker);
    else if (!utm.get('utm_term')) utm.set('utm_term',marker);
    else utm.set('utm_content',utm.get('utm_content')+'|'+marker);
    send('newsletter_submit',ctx,'submit',{form_location:'resources'});
    return status => send('cc_newsletter_'+status,ctx,status);
  }
  window.ccAnalytics = {article,watch,newsletter};
  if (localGuide) article('page',localGuide);
})();
