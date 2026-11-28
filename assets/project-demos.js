const arrangements = {
  'Neo-soul': 'Rhodes, bass melodis, dan drum dengan groove pelan',
  'Indie pop': 'Gitar bersih, bass ringan, dan drum akustik',
  'Lo-fi': 'Piano lembut, drum pelan, dan tekstur rekaman hangat',
};

function buildBrief(data) {
  const genre = data.get('genre');
  const mood = data.get('mood');
  return [
    'Ide: ' + data.get('idea').trim(),
    'Genre: ' + genre + ' · Suasana: ' + mood,
    'Aransemen: ' + arrangements[genre] + '.',
    'Struktur: intro pendek → bait → reff → outro.',
  ].join('\n');
}

function buildStoryboard(data) {
  const topic = data.get('idea').trim();
  const tutorial = data.get('format') === 'tutorial';
  return [
    '00–03 dtk: Buka dengan pertanyaan tentang ' + topic + '.',
    tutorial
      ? '03–22 dtk: Tunjukkan tiga langkah inti. Beri teks singkat di setiap langkah.'
      : '03–22 dtk: Tunjukkan objek, satu kelebihan, dan satu hal yang perlu dipertimbangkan.',
    '22–30 dtk: Tampilkan kesimpulan dan ajak penonton berbagi pendapat.',
    'Draf caption: ' + topic + ' dalam 30 detik. Bagian mana yang ingin kamu lihat lebih detail?',
  ].join('\n');
}

const creative = document.querySelector('[data-creative-demo]');
if (creative) {
  const form = creative.querySelector('form');
  const output = creative.querySelector('output');
  creative.hidden = false;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    if (!data.get('idea').trim()) {
      output.textContent = 'Masukkan ide atau topik terlebih dahulu.';
      return;
    }
    const build = creative.dataset.creativeDemo === 'music' ? buildBrief : buildStoryboard;
    output.textContent = build(data);
  });
}

const menu = document.querySelector('[data-tasting]');
if (menu) {
  const choices = menu.querySelector('.tasting-tabs');
  const buttons = [...choices.querySelectorAll('button')];
  const drinks = [...menu.querySelectorAll('.drink')];
  const stage = menu.querySelector('.tasting-stage');
  const order = menu.querySelector('.order');
  const form = menu.querySelector('.order-form');
  const status = menu.querySelector('.order-status');
  const list = menu.querySelector('.order-items');
  const clear = menu.querySelector('.order-clear');
  const basket = new Map();
  let active;

  function select(id) {
    active = drinks.find(drink => drink.id === id);
    stage.dataset.drinkTheme = id;
    for (const drink of drinks) drink.hidden = drink !== active;
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.drink === id));
  }

  function renderOrder() {
    const rows = [...basket].map(([name, count]) => {
      const row = document.createElement('li');
      row.textContent = name + ' × ' + count;
      return row;
    });
    list.replaceChildren(...rows);
    const count = [...basket.values()].reduce((total, value) => total + value, 0);
    status.textContent = count ? count + ' minuman di pesanan simulasi.' : 'Belum ada minuman dipilih.';
    clear.hidden = !count;
  }

  for (const button of buttons) button.addEventListener('click', () => select(button.dataset.drink));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = active.querySelector('h3').textContent;
    basket.set(name, (basket.get(name) ?? 0) + 1);
    renderOrder();
  });
  clear.addEventListener('click', () => {
    basket.clear();
    renderOrder();
    form.querySelector('button').focus();
  });
  select(buttons[0].dataset.drink);
  choices.hidden = false;
  order.hidden = false;
  form.hidden = false;
}
