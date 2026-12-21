const Board = {
  parse(text) {
    const data = JSON.parse(text);
    if (
      !Array.isArray(data) ||
      data.length !== 3 ||
      !data.every(Array.isArray) ||
      data.flat().length > 300 ||
      !data.flat().every((v) => typeof v === 'string' && v.trim() && v.length <= 240)
    )
      throw Error('Ожидается резервная копия доски с тремя колонками и не более 300 задачами');
    return data;
  },
};
const key = 'tandem.board.v1',
  historyStack = [],
  stacks = [];
let data = [
  ['Подготовить макеты', 'Обновить документацию'],
  ['Проверить мобильную версию'],
  ['Согласовать план'],
];
try {
  const saved = localStorage.getItem(key);
  if (saved) data = Board.parse(saved);
} catch (e) {
  message('Не удалось прочитать сохранённую доску. Используйте резервную копию.');
}
function commit(next, remember = true) {
  if (remember) {
    historyStack.push(data);
    if (historyStack.length > 30) historyStack.shift();
  }
  data = next;
  message('');
  try {
    localStorage.setItem(key, JSON.stringify(data));
    $('status').textContent = 'Сохранено локально';
  } catch (e) {
    $('status').textContent = 'Память недоступна. Скачайте JSON.';
  }
  draw();
}
['План', 'В работе', 'Готово'].forEach((label, i) => {
  const lane = document.createElement('section'),
    stack = document.createElement('div'),
    head = document.createElement('h2');
  head.append(label + ' ', Object.assign(document.createElement('span'), { className: 'pill' }));
  stack.className = 'stack';
  stacks.push(stack);
  lane.append(head, stack);
  $('lanes').append(lane);
  Sortable.create(stack, {
    group: 'tandem',
    animation: 160,
    ghostClass: 'ghost',
    filter: 'button',
    preventOnFilter: false,
    onEnd() {
      const next = stacks.map((s) => Array.from(s.children, (c) => c.firstChild.textContent));
      if (JSON.stringify(next) !== JSON.stringify(data)) commit(next);
    },
  });
});
function draw() {
  $('undo').disabled = !historyStack.length;
  stacks.forEach((stack, i) => {
    stack.replaceChildren();
    stack.previousSibling.lastChild.textContent = data[i].length;
    data[i].forEach((title, j) => {
      const card = document.createElement('article'),
        tools = document.createElement('div');
      card.append(Object.assign(document.createElement('span'), { textContent: title }), tools);
      for (const [symbol, label, col, pos] of [
        ['←', 'Влево', i - 1, 0],
        ['→', 'Вправо', i + 1, 0],
        ['↑', 'Выше', i, j - 1],
        ['↓', 'Ниже', i, j + 1],
        ['×', 'Удалить', null, 0],
      ]) {
        if (col !== null && (!data[col] || (col === i && (pos < 0 || pos >= data[i].length))))
          continue;
        const b = document.createElement('button');
        b.className = 'light';
        b.textContent = symbol;
        b.setAttribute('aria-label', label + ' — ' + title);
        b.onclick = () => {
          const next = data.map((l) => l.slice());
          next[i].splice(j, 1);
          if (col !== null) next[col].splice(pos, 0, title);
          commit(next);
          if (col !== null) stacks[col].children[pos].querySelector('button').focus();
          else $('undo').focus();
        };
        tools.append(b);
      }
      stack.append(card);
    });
  });
}
$('add').onsubmit = (e) => {
  e.preventDefault();
  const title = $('title').value.trim();
  if (!title || data.flat().length >= 300)
    return message('Введите название и проверьте лимит в 300 задач');
  commit([[title, ...data[0]], data[1], data[2]]);
  $('title').value = '';
  $('title').focus();
};
$('undo').onclick = () => {
  if (historyStack.length) commit(historyStack.pop(), false);
};
$('save').onclick = () =>
  download(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }), 'board.json');
$('open').onchange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    if (file.size > 500000) throw Error('Слишком большой файл');
    commit(Board.parse(await file.text()));
  } catch (err) {
    message(err.message);
  }
  e.target.value = '';
};
draw();
