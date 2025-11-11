const listEl = document.getElementById('list');
const addBtn = document.getElementById('addBtn');

function createItem(text = '') {
  const li = document.createElement('li');
  li.className = 'todo-item';

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'todo-input';
  input.value = text;
  input.placeholder = 'New item…';

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addItem();
    }
  });

  const del = document.createElement('button');
  del.className = 'delete-btn';
  del.setAttribute('aria-label', 'Delete item');
  del.title = 'Delete';
  del.textContent = '×';

  del.addEventListener('click', () => {
    li.remove();
  });

  li.append(input, del);
  return { li, input };
}

function addItem(initialText = '') {
  const { li, input } = createItem(initialText);
  listEl.appendChild(li); 
  input.focus(); 
}

addBtn.addEventListener('click', () => addItem());

addItem();
