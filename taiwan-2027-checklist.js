(() => {
  const panel = document.querySelector('#panel-checklist');
  const serviceUrl = panel.dataset.serviceUrl;
  const itemsBody = panel.querySelector('#checklist-items');
  const frame = panel.querySelector('.checklist-frame');
  const count = panel.querySelector('#checklist-count');
  const status = panel.querySelector('#checklist-status');
  const add = panel.querySelector('#checklist-add');
  const refresh = panel.querySelector('#checklist-refresh');
  const sortBy = panel.querySelector('#checklist-sort-by');
  const sortOrder = panel.querySelector('#checklist-sort-order');
  const dialog = panel.querySelector('#checklist-editor');
  const title = panel.querySelector('#checklist-editor-title');
  const form = panel.querySelector('#checklist-form');
  const formStatus = panel.querySelector('#checklist-form-status');
  const cancel = panel.querySelector('#checklist-cancel');
  const save = form.querySelector('button[type="submit"]');
  const fields = [...panel.querySelectorAll('th[data-field]')].map(header => ({
    name: header.dataset.field, label: header.textContent, header
  }));
  const sortHeaders = new Map([
    ['done', panel.querySelector('th.checklist-done')],
    ...fields.map(({ name, header }) => [name, header])
  ]);
  for (const [name, header] of sortHeaders) sortBy.add(new Option(header.textContent, name));

  const dateFormat = new Intl.DateTimeFormat('en-PH', { dateStyle: 'medium', timeZone: 'UTC' });
  const textOrder = new Intl.Collator('en-PH', { numeric: true, sensitivity: 'base' });
  const currencyCodes = { '₱': 'PHP', 'NT$': 'TWD', NTD: 'TWD' };

  let items = null;
  let busy = false;
  let draft;

  function node(tag, className, value = '') {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = value;
    return element;
  }

  function syncControls() {
    refresh.disabled = busy || !serviceUrl;
    add.disabled = busy || items === null;
    sortBy.disabled = busy || items === null;
    sortOrder.disabled = sortBy.disabled || !sortBy.value;
    cancel.disabled = busy;
    save.disabled = busy;
    for (const input of itemsBody.querySelectorAll('input, button')) input.disabled = busy;
  }

  function price(value) {
    const parts = /^(?:(₱|NT\$|PHP|TWD|NTD)\s*)?(-?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?)(?:\s*(PHP|TWD|NTD))?$/i.exec(value);
    if (!parts || (parts[1] && parts[3])) return null;
    const currency = (parts[1] || parts[3] || '').toUpperCase();
    return { currency: currencyCodes[currency] ?? currency, value: Number(parts[2].replaceAll(',', '')) };
  }

  function comparePrices(left, right, direction) {
    const a = price(left);
    const b = price(right);
    if (!a || !b) {
      if (a || b) return a ? -1 : 1;
      return direction * textOrder.compare(left, right);
    }
    return direction * (textOrder.compare(a.currency, b.currency) || a.value - b.value);
  }

  function sortedItems(field, direction) {
    if (!field) return items;
    const sign = direction === 'descending' ? -1 : 1;
    return [...items].sort((left, right) => {
      if (field === 'done') return sign * (Number(left.done) - Number(right.done));
      const a = left[field] ?? '';
      const b = right[field] ?? '';
      if (!a || !b) return Number(!a) - Number(!b);
      return field === 'amount' ? comparePrices(a, b, sign) : sign * textOrder.compare(a, b);
    });
  }

  function showItems() {
    frame.hidden = items.length === 0;
    count.textContent = items.filter(item => item.done).length + ' of ' + items.length + ' done';
    for (const [name, header] of sortHeaders) {
      if (name === sortBy.value) header.setAttribute('aria-sort', sortOrder.value);
      else header.removeAttribute('aria-sort');
    }
    itemsBody.replaceChildren(...sortedItems(sortBy.value, sortOrder.value).map(item => {
      const row = node('tr', '');
      row.setAttribute('role', 'row');
      row.dataset.done = item.done;
      row.dataset.id = item.id;
      const done = node('td', 'checklist-done');
      done.setAttribute('role', 'cell');
      const toggle = node('label', 'checklist-toggle');
      const checkbox = node('input', '');
      checkbox.type = 'checkbox';
      checkbox.checked = item.done;
      checkbox.setAttribute('aria-label', 'Done: ' + item.todo);
      checkbox.addEventListener('change', () => changeDone(item, checkbox.checked));
      toggle.append(checkbox);
      done.append(toggle);
      row.append(done);
      for (const { name, label } of fields) {
        const text = item[name] || '';
        const isTitle = name === 'todo';
        const cell = node(isTitle ? 'th' : 'td', '');
        cell.setAttribute('role', isTitle ? 'rowheader' : 'cell');
        if (isTitle) cell.scope = 'row';
        else {
          const field = node('span', 'checklist-field-name', label);
          field.setAttribute('aria-hidden', 'true');
          cell.append(field);
        }
        if (name === 'dueDate' && text) {
          const date = node('time', '', dateFormat.format(new Date(text + 'T00:00:00Z')));
          date.dateTime = text;
          cell.append(date);
        } else {
          cell.append(node('span', '', text));
        }
        row.append(cell);
      }
      const action = node('td', 'checklist-edit');
      action.setAttribute('role', 'cell');
      const edit = node('button', '', 'Edit');
      edit.type = 'button';
      edit.setAttribute('aria-label', 'Edit ' + item.todo);
      edit.addEventListener('click', () => showEditor(item));
      action.append(edit);
      row.append(action);
      return row;
    }));
    syncControls();
  }

  function busyState(value) {
    busy = value;
    panel.setAttribute('aria-busy', String(value));
    syncControls();
  }

  async function request(change) {
    const options = { credentials: 'omit', cache: 'no-store', signal: AbortSignal.timeout(20000) };
    if (change) {
      options.method = 'POST';
      // A plain-text body keeps this an ordinary cross-origin form request.
      options.body = JSON.stringify(change);
    }
    const response = await fetch(serviceUrl, options);
    if (!response.ok) throw new Error('The checklist service is unavailable. Try again.');
    return response.json();
  }

  async function load() {
    if (busy) return;
    if (!serviceUrl) {
      status.textContent = 'The shared checklist is unavailable.';
      return;
    }
    busyState(true);
    status.textContent = 'Loading checklist…';
    try {
      const result = await request();
      if (!Array.isArray(result.items)) throw new Error(result.error || 'The checklist could not load.');
      items = result.items;
      showItems();
      status.textContent = items.length ? '' : 'Add a task to start the checklist.';
    } catch {
      status.textContent = 'Could not load the checklist. Select Refresh to try again.';
    } finally {
      busyState(false);
    }
  }

  function showEditor(item) {
    form.reset();
    draft = { id: item?.id ?? crypto.randomUUID(), revision: item?.revision ?? null };
    title.textContent = item ? 'Edit task' : 'Add task';
    for (const { name } of fields) form.elements.namedItem(name).value = item?.[name] ?? '';
    formStatus.textContent = '';
    dialog.showModal();
  }

  async function persist(change) {
    let result;
    try {
      result = await request(change);
    } catch {
      throw new Error('Could not save the task. Try again.');
    }
    if (result.item) {
      const existing = items.findIndex(item => item.id === result.item.id);
      if (existing === -1) items.push(result.item);
      else items[existing] = result.item;
      showItems();
    }
    if (!result.item || result.error) throw new Error(result.error || 'Could not save the task. Try again.');
  }

  async function changeDone(item, done) {
    busyState(true);
    status.textContent = 'Saving…';
    try {
      await persist({ id: item.id, revision: item.revision, fields: { done } });
      status.textContent = done ? 'Task marked done.' : 'Task reopened.';
    } catch (error) {
      showItems();
      status.textContent = error.message;
    } finally {
      busyState(false);
      [...itemsBody.rows].find(row => row.dataset.id === item.id)?.querySelector('input').focus();
    }
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy) return;
    const values = Object.fromEntries(fields.map(({ name }) => [name, form.elements.namedItem(name).value.trim()]));
    if (draft.revision === null) values.done = false;
    busyState(true);
    formStatus.textContent = 'Saving…';
    try {
      await persist({ ...draft, fields: values });
      dialog.close();
      status.textContent = 'Task saved.';
    } catch (error) {
      formStatus.textContent = error.message;
    } finally {
      busyState(false);
      if (!dialog.open) [...itemsBody.rows].find(row => row.dataset.id === draft.id)?.querySelector('button').focus();
    }
  });

  cancel.addEventListener('click', () => dialog.close());
  dialog.addEventListener('cancel', event => { if (busy) event.preventDefault(); });
  add.addEventListener('click', () => showEditor());
  refresh.addEventListener('click', load);
  sortBy.addEventListener('change', showItems);
  sortOrder.addEventListener('change', showItems);
  panel.addEventListener('checklist-open', load);
  syncControls();
  if (!panel.hidden) load();
})();
