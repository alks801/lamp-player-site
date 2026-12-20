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

  // What a click on [link] counts as: the name of a Metrica goal and what is
  // sent with it, or null for a link that is not counted.
  //
  // Goals (each has to exist in Metrica as a "JavaScript event" goal with
  // this identifier):
  //   download_apk, download_mac, download_windows, download_linux
  //       a file of the app; links carry data-download="apk" and so on.
  //       Sent with it: the version, the file's name, the page's language,
  //       and where the link is: "home" for the buttons of the home page,
  //       "history" for the links to past versions.
  //   download_ios     the App Store page of the iPhone version
  //       (data-download="ios"); sent with it: the page's language and
  //       where the link is, as above.
  //   download_play    the Google Play page of the Android version
  //       (data-download="play"); sent with it the same as download_ios.
  //   thanks_click     the link to the thanks page
  //   thanks_pay       a payment key of the thanks page; sent with it: the
  //       way ("tbank" or "yoomoney" for transfers in Russia, "world"
  //       for the rest)
  //       and the page's language
  //   contact_email    the author's address
  const goalFor = (link) => {
    const language = document.documentElement.lang;
    const kind = link.dataset.download;
    const stores = { ios: 'ios', play: 'android' };
    if (stores[kind]) {
      return [`download_${kind}`, {
        language,
        platform: stores[kind],
        place: link.closest('.files') ? 'history' : 'home',
      }];
    }
    const platforms = { apk: 'android', mac: 'macos', windows: 'windows', linux: 'linux' };
    if (platforms[kind]) {
      const url = new URL(link.href);
      const release = url.pathname.match(/\/releases\/download\/([^/]+)\//);
      return [`download_${kind}`, {
        language,
        version: release ? release[1].replace(/^v/, '') : 'unknown',
        platform: platforms[kind],
        file_name: url.pathname.split('/').pop(),
        place: link.closest('.files') ? 'history' : 'home',
      }];
    }
    if (link.dataset.pay) return ['thanks_pay', { language, method: link.dataset.pay }];
    const href = link.getAttribute('href') || '';
    const page = href.split('?')[0];
    if (page === 'thanks.html' || page === 'thanks-ru.html') return ['thanks_click', { language }];
    if (href.startsWith('mailto:')) return ['contact_email', { language }];
    return null;
  };

  const track = (event) => {
    if (event.type === 'auxclick' && event.button !== 1) return;

    const link = event.target.closest('a');
    const goal = link && goalFor(link);
    if (goal) window.ym(counterId, 'reachGoal', goal[0], goal[1]);
  };

  // Keep the native link behavior, including keyboard and middle-click activation.
  document.addEventListener('click', track);
  document.addEventListener('auxclick', track);
})();
