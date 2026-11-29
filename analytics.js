(() => {
  // Public Yandex Metrica counter ID.
  const counterId = 114730021;

  // Do not send development traffic to the production counter.
  if (!counterId || window.location.protocol === 'file:' ||
      ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname)) {
    return;
  }

  window.ym = window.ym || function () {
    (window.ym.a = window.ym.a || []).push(arguments);
  };
  window.ym.l = Date.now();

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://mc.yandex.ru/metrika/tag.js';
  document.head.appendChild(tag);

  window.ym(counterId, 'init', {
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: false,
  });

  const trackDownload = (event) => {
    if (event.type === 'auxclick' && event.button !== 1) return;

    const link = event.target.closest('a[data-download]');
    if (!link) return;

    // data-download="apk" is the Android file and the goal download_apk;
    // data-download="mac" is the Mac disk image and the goal download_mac;
    // "windows" and "linux" are those archives, goals download_windows and
    // download_linux.
    const kind = link.dataset.download;
    const platforms = { apk: 'android', mac: 'macos' };
    if (!platforms[kind]) return;

    const url = new URL(link.href);
    const release = url.pathname.match(/\/releases\/download\/([^/]+)\//);
    window.ym(counterId, 'reachGoal', `download_${kind}`, {
      language: document.documentElement.lang,
      version: release ? release[1].replace(/^v/, '') : 'unknown',
      platform: platforms[kind],
      file_name: url.pathname.split('/').pop(),
    });
  };

  // Keep the native link behavior, including keyboard and middle-click activation.
  document.addEventListener('click', trackDownload);
  document.addEventListener('auxclick', trackDownload);
})();
