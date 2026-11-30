const taskPrefix = 'taiwan-task:';
const taskLimit = 100;
const limits = { todo: 140, details: 400, poc: 80, paymentBy: 80, amount: 80, comments: 500 };

const firstTasks = [
  ['outbound-check-in', 'Check in for the outbound STARLUX flight', 'Use the check-in time on the itinerary.'],
  ['travel-tax', 'Register and pay Philippine travel tax', 'Complete your travel registration and confirm payment.'],
  ['taiwan-arrival-card', 'Submit the Taiwan Arrival Card', 'Use the official arrival card link on the itinerary.'],
  ['travel-insurance', 'Arrange travel insurance', 'Confirm coverage for the trip dates.'],
  ['return-check-in', 'Check in for the return STARLUX flight', 'Use the return check-in time on the itinerary.']
].map(([id, todo, details], created) => ({
  id, todo, details, poc: '', paymentBy: '', amount: '', comments: '', dueDate: '', done: false, revision: 0, created
}));

function doGet() {
  try {
    const items = readTasks(PropertiesService.getScriptProperties());
    return output({ items: [...items.values()].sort((a, b) => a.created - b.created) });
  } catch {
    return output({ error: 'The checklist is unavailable. Try again.' });
  }
}

function doPost(event) {
  let change;
  try {
    const body = event?.postData?.contents;
    if (typeof body !== 'string' || body.length > 10000) return output({ error: 'Invalid checklist change.' });
    change = JSON.parse(body);
  } catch {
    return output({ error: 'Invalid checklist change.' });
  }

  const normalized = validateChange(change);
  if (!normalized) return output({ error: 'Check the task name, due date and field lengths.' });

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return output({ error: 'The checklist is busy. Try saving again.' });
  try {
    const store = PropertiesService.getScriptProperties();
    const items = readTasks(store);
    const current = items.get(change.id);
    if (current && Object.keys(normalized).every(field => current[field] === normalized[field])) {
      return output({ item: current });
    }
    if (current && change.revision !== current.revision) {
      return output({ item: current, error: 'This task changed since you opened it. Reopen it to try again.' });
    }
    if (!current && change.revision !== null) return output({ error: 'This task could not be found.' });
    if (!current && items.size >= taskLimit) return output({ error: 'This checklist has reached 100 tasks.' });
    const item = {
      dueDate: '',
      ...current,
      ...normalized,
      id: change.id,
      revision: current ? current.revision + 1 : 1,
      created: current?.created ?? Date.now()
    };
    store.setProperty(taskPrefix + item.id, JSON.stringify(item));
    return output({ item });
  } catch {
    return output({ error: 'The checklist could not save your change. Try again.' });
  } finally {
    lock.releaseLock();
  }
}

function validateChange(change) {
  if (!/^[a-z0-9-]{1,64}$/.test(change?.id ?? '') || typeof change.id !== 'string' ||
      (change.revision !== null && (!Number.isSafeInteger(change.revision) || change.revision < 0))) return null;

  const fields = change.fields;
  if (!fields || typeof fields !== 'object' || Array.isArray(fields)) return null;
  const keys = Object.keys(fields);
  if (!keys.length || (change.revision === null &&
      (typeof fields.done !== 'boolean' ||
       !Object.keys(limits).every(key => typeof fields[key] === 'string')))) return null;

  const normalized = {};
  for (const key of keys) {
    const value = fields[key];
    if (key === 'done' && typeof value === 'boolean') normalized.done = value;
    else if (key === 'dueDate' && validDueDate(value)) normalized.dueDate = value;
    else if (Object.prototype.hasOwnProperty.call(limits, key) &&
      typeof value === 'string' && value.length <= limits[key] && (key !== 'todo' || value.trim())) {
      normalized[key] = value.trim();
    } else return null;
  }
  return normalized;
}

function validDueDate(value) {
  if (value === '') return true;
  if (typeof value !== 'string' || !/^(?!0000)\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function readTasks(store) {
  const items = new Map(firstTasks.map(task => [task.id, task]));
  for (const [key, value] of Object.entries(store.getProperties())) {
    if (key.startsWith(taskPrefix)) items.set(key.slice(taskPrefix.length), { dueDate: '', ...JSON.parse(value) });
  }
  return items;
}

function output(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}
