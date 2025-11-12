const listEl = document.getElementById('list');
const addBtn = document.getElementById('addBtn');
const saveBtn = document.getElementById('saveBtn');

function liToTitle(li) {
  return li.querySelector('input.todo-input')?.value?.trim() ?? '';
}

function liToId(li) {
  const v = li.dataset.id;
  return v ? Number(v) : null;
}

async function saveItemToDb(id, title) {
  const url = new URL('entries/add/', window.location.origin);
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify({ "id": id,"title": title })
  });
  if (!res.ok) throw new Error(`saveItem HTTP ${res.status}`);
  return res.json();
}

async function deleteItemFromDb(id, title) {
  const url = new URL(`entries/delete/${id}/`, window.location.origin);
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify({ "title": title })
  });
  if (!res.ok) throw new Error(`deleteItem HTTP ${res.status}`);
  return res.json();
}

async function getItemsFromDb() {
  const url = new URL('entries/getEntries/', window.location.origin);
  const res = await fetch(url, { credentials: 'same-origin' });
  if (!res.ok) throw new Error(`getItems HTTP ${res.status}`);
  const data = await res.json();
  return data.payload; 
}

function createItem(id=null, text = '') {
  const li = document.createElement('li');
  li.className = 'todo-item';
  li.dataset.id = id;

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
  del.textContent = 'x';

  del.addEventListener('click', async () => {
    const title = liToTitle(li);
    if (title) await deleteItemFromDb(liToId(li), title);
    li.remove();
  });

  li.append(input, del);
  return { li, input };
}

function addItem(id=null, initialText = '') {
  const { li, input } = createItem(initialText);
  listEl.appendChild(li); 
  input.focus(); 
}

addBtn.addEventListener('click', () => addItem());

saveBtn.addEventListener('click', () => {
  children = listEl.childNodes;
  for (child of children) {
    saveItemToDb(liToId(child), liToTitle(child));
  }
  console.log("Saved all items!");
});

document.addEventListener('keydown', (e) => {
  const isSaveCombo = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's';
  const isDeleteCombo = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd';
  const isNewCombo = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'l';

  if (isSaveCombo || isDeleteCombo || isNewCombo) {
    e.preventDefault();
  }

  if (isSaveCombo) {
    children = listEl.children;
    for (child of children) {
      saveItemToDb(liToId(child), liToTitle(child));
    }
    console.log("Saved all items!");
  } 
  
  if (isDeleteCombo) {
    lastChild = listEl.lastElementChild
    deleteItemFromDb(liToId(lastChild), liToTitle(lastChild));
    lastChild.remove();
    console.log("Deleted item!");
  }

  if (isNewCombo) {
    addItem();
  }
});

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const items = await getItemsFromDb(); 
    items.forEach(row => addItem(row.id, row.title));
  } catch (err) {
    console.error('Failed to load items:', err);
  }
});

