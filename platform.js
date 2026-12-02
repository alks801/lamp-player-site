// On a phone the download block shows the card for that phone first and
// folds the other platforms away. Android and iPhone are told apart by the
// browser's own description of itself; anything else (a computer, a tablet
// that calls itself a Mac, a browser that says nothing) sees every card.
(() => {
  const ua = navigator.userAgent || '';
  const mine = /Android/i.test(ua) ? 'apk' : /iPhone|iPod/i.test(ua) ? 'ios' : null;
  if (!mine) return;

  const block = document.querySelector('.downloads');
  if (!block) return;
  const cards = [...block.querySelectorAll('.dl')];
  const own = cards.find((card) => card.querySelector(`[data-download="${mine}"]`));
  if (!own) return;

  const others = document.createElement('details');
  others.className = 'others';
  const summary = document.createElement('summary');
  summary.textContent = block.dataset.others || 'Other platforms';
  const rest = document.createElement('div');
  rest.className = 'downloads';
  for (const card of cards) if (card !== own) rest.appendChild(card);
  others.append(summary, rest);
  block.classList.add('single');
  block.after(others);
})();
