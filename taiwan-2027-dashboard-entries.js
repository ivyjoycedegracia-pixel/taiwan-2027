const budgetEntries = (() => {
  const repository = 'ivyjoycedegracia-pixel/taiwan-2027';
  const ownerLogin = repository.split('/')[0];
  const ownerId = 289357925;
  const label = 'dashboard-entry';
  const marker = '<!-- taiwan-budget-entry:v1 -->';
  const dashboardUrl = 'https://ivyjoycedegracia-pixel.github.io/taiwan-2027/taiwan-2027-dashboard.html';
  const adminUrl = dashboardUrl.replace('.html', '-admin.html');
  const groups = new Set(['five', 'regular', 'senior']);

  function textField(value, limit) {
    return value === null || typeof value === 'string' && value.trim().length > 0 && value.length <= limit;
  }

  function amount(value) {
    return typeof value === 'number' && Number.isFinite(value) &&
      value >= 0 && value <= Number.MAX_SAFE_INTEGER / 100;
  }

  function twdCents(value) {
    const match = typeof value === 'string' &&
      /^(?:NT\$\s*|NTD\s+)(\d+|\d{1,3}(?:,\d{3})+)(?:\.(\d{1,2}))?$/i.exec(value.trim());
    if (!match) return null;
    const cents = Number(match[1].replaceAll(',', '') + (match[2] ?? '').padEnd(2, '0'));
    return Number.isSafeInteger(cents) && cents > 0 ? cents : null;
  }

  // Editable fields: Item, Details, Total / offer, Where to buy, Per person, Paid by, Actual payment.
  // Records written before Paid by and Actual payment existed carry only the first five.
  const fieldChecks = [
    value => textField(value, 100),
    value => textField(value, 400),
    value => amount(value) || textField(value, 100),
    value => textField(value, 70),
    value => value === null || amount(value),
    value => textField(value, 80),
    value => value === null || amount(value)
  ];
  const legacyFieldCount = 5;

  // Table rows keep the workbook note at index 5, so Paid by and Actual payment sit at 6 and 7.
  function fields(row) {
    return [...row.slice(0, 5), row[6] ?? null, row[7] ?? null];
  }

  function toRow(values, note = null) {
    return [...values.slice(0, 5), note ?? null, values[5] ?? null, values[6] ?? null];
  }

  function completeFields(values, current) {
    return values.length === fieldChecks.length ? values.slice() : [...values, ...(current ?? fields([])).slice(legacyFieldCount)];
  }

  function validSnapshot(snapshot) {
    if (!snapshot || !Array.isArray(snapshot.values) ||
        ![legacyFieldCount, fieldChecks.length].includes(snapshot.values.length) ||
        !Array.isArray(snapshot.groups) || snapshot.groups.length === 0 ||
        snapshot.groups.length > groups.size || !snapshot.groups.every(group => groups.has(group))) return false;

    return snapshot.values.every((value, index) => fieldChecks[index](value));
  }

  function validBatch(change) {
    const { columns, values, targets, name, membership } = change;
    if (!Array.isArray(columns) || (!columns.length && !membership) || new Set(columns).size !== columns.length ||
        !columns.every(index => Number.isInteger(index) && index >= 0 && index < fieldChecks.length)) return false;

    const validFields = fields => Array.isArray(fields) && fields.length === columns.length &&
      fields.every((value, index) => fieldChecks[columns[index]](value));
    if (!validFields(values) || typeof name !== 'string' || !textField(name, 400) ||
        !Array.isArray(targets) || !targets.length ||
        !targets.every(target => target && groups.has(target.group) &&
          typeof target.id === 'string' && target.id.length <= 550 && validFields(target.before))) return false;

    const scope = targets.map(target => target.group);
    if (!validGroups(scope)) return false;
    if (change.action === 'edit-all') return scope.length === groups.size && membership === undefined;
    if (membership === undefined) return true;
    return membership && validGroups(membership.before) && validGroups(membership.after) &&
      sameGroups(scope, membership.before) && !sameGroups(membership.before, membership.after);
  }

  function validGroups(values) {
    return Array.isArray(values) && values.length > 0 && new Set(values).size === values.length &&
      values.every(group => groups.has(group));
  }

  function sameGroups(a, b) {
    return a.length === b.length && a.every(group => b.includes(group));
  }

  function valid(change) {
    if (change?.action === 'edit-all' || change?.action === 'edit-scope') return validBatch(change);
    if (!validSnapshot(change)) return false;
    const [item, details] = change.values;
    if (change.action === 'add') return Boolean(item);
    // The admin no longer writes single "edit" records; payments are recorded with edit-scope.
    // Accept only their original five-field form so payments always change through a tab-aware record.
    return change.action === 'edit' && (item || details) &&
      change.values.length === legacyFieldCount &&
      typeof change.target === 'string' && change.target.length <= 550 &&
      (change.before === undefined || validSnapshot(change.before) && change.before.values.length === legacyFieldCount);
  }

  function decode(issue) {
    if (issue.user?.id !== ownerId || !['open', 'closed'].includes(issue.state) || issue.pull_request ||
        !issue.labels?.some(tag => tag.name === label) ||
        !Number.isSafeInteger(issue.number) || typeof issue.body !== 'string') return null;

    const [first, blank, fence, payload, close] = issue.body.split(/\r?\n/, 5);
    if (first !== marker || blank !== '' || fence !== '```json' || close !== '```' || payload.length > 7500) return null;
    try {
      const change = JSON.parse(payload);
      if (!valid(change)) return null;
      return {
        ...change,
        number: issue.number,
        state: issue.state,
        author: issue.user.login || ownerLogin,
        date: issue.created_at,
        url: 'https://github.com/' + repository + '/issues/' + issue.number
      };
    } catch {
      return null;
    }
  }

  async function load({ includeClosed = false } = {}) {
    const endpoint = new URL('https://api.github.com/repos/' + repository + '/issues');
    endpoint.search = new URLSearchParams({
      state: includeClosed ? 'all' : 'open', labels: label, creator: ownerLogin,
      per_page: '100', sort: 'created', direction: 'asc'
    });
    const changes = [];
    const signal = AbortSignal.timeout(12000);
    for (let page = 1; ; page++) {
      endpoint.searchParams.set('page', page);
      const response = await fetch(endpoint, { credentials: 'omit', signal });
      if (!response.ok) throw new Error('Shared entries returned HTTP ' + response.status);
      const issues = await response.json();
      for (const issue of issues) {
        if (!includeClosed && issue.state !== 'open') continue;
        const change = decode(issue);
        if (change) changes.push(change);
      }
      if (!response.headers.get('link')?.includes('rel="next"')) return changes;
    }
  }

  function compose(change, name) {
    const count = change.targets?.length ?? 0;
    const suffix = count > 1 ? ' (' + count + ' tabs)' : '';
    const title = 'Budget ' + (change.action === 'add' ? 'entry: ' : 'edit: ') + name + suffix;
    const body = [
      marker, '', '```json', JSON.stringify(change), '```', '',
      '[Return to the dashboard admin page](' + adminUrl + ')'
    ].join('\n');
    const url = new URL('https://github.com/' + repository + '/issues/new');
    url.search = new URLSearchParams({ title, body, labels: label });
    return url;
  }

  function workbookId(group, values) {
    return 'workbook:' + JSON.stringify([group, ...values.slice(0, 2)]);
  }

  function matchingWorkbookRows(directory, record) {
    if (!record?.original) return [];
    const [item] = record.original;
    if (item) {
      const sameItem = [...directory.values()].filter(row => row.original?.[0] === item);
      const byGroup = [...groups].map(group => sameItem.filter(row => row.groups[0] === group));
      if (byGroup.every(rows => rows.length <= 1)) return byGroup.flat();
    }
    return [...groups].map(group => directory.get(workbookId(group, record.original))).filter(Boolean);
  }

  function groupValues(record, group) {
    return record.groupValues?.get(group) ?? record.values;
  }

  // Payments belong to a tab. Keep a removed tab's payment so it returns if the tab is added back.
  function rememberPayment(record, group) {
    record.removedPayments ??= new Map();
    record.removedPayments.set(group, fields(groupValues(record, group)).slice(legacyFieldCount));
  }

  // A tab keeps its own payment. A tab joining an entry gets back the payment it had before
  // it was removed, or starts unpaid; it never copies another tab's payment.
  function priorPayment(record, group) {
    return record.groups.includes(group)
      ? fields(groupValues(record, group)).slice(legacyFieldCount)
      : record.removedPayments?.get(group) ?? [null, null];
  }

  function withPayment(values, paid) {
    return [...values.slice(0, legacyFieldCount), ...paid];
  }

  function entryScopes(directory, record) {
    if (!record) return [];
    if (record.original) {
      return matchingWorkbookRows(directory, record).map(row => ({
        id: row.id, group: row.groups[0], record: row, values: row.values
      }));
    }
    return [...groups].filter(group => record.groups.includes(group)).map(group => ({
      id: record.id, group, record, values: groupValues(record, group)
    }));
  }

  function applyBatch(change, directory, trail) {
    const first = directory.get(change.targets[0].id);
    const scopes = new Map(entryScopes(directory, first).map(scope => [scope.group, scope.id]));
    const { membership } = change;
    const rows = change.targets.map(target => {
      const record = directory.get(target.id);
      const after = record ? fields(groupValues(record, target.group)) : Array(fieldChecks.length).fill(null);
      const before = after.slice();
      change.columns.forEach((column, index) => {
        before[column] = target.before[index];
        after[column] = change.values[index];
      });
      return { target, record, before, after };
    });
    const canApply = (change.action !== 'edit-all' || first?.original) &&
      (!membership || first && !first.original && sameGroups(first.groups, membership.before)) &&
      rows.every(({ target, record, after }) => scopes.get(target.group) === target.id &&
      (after[0] || after[1]) && !(record.sharedFare && change.columns.includes(4)));

    let status = 'Not applied';
    if (change.state === 'closed') status = 'Withdrawn';
    else if (canApply) status = 'Published';
    for (const { target, record, before, after } of rows) {
      if (trail && change.columns.length) {
        const rowGroups = [target.group];
        trail.push({
          id: target.id, name: after[0] || after[1] || change.name, change, status,
          before: { values: before, groups: rowGroups },
          after: { values: after, groups: rowGroups }
        });
      }
      if (status === 'Published') {
        if (record.original) record.values = toRow(after, record.original[5]);
        else record.groupValues.set(target.group, toRow(after));
      }
    }
    if (membership) {
      const values = rows[0].after;
      if (trail) trail.push({
        id: change.targets[0].id, name: values[0] || values[1] || change.name, change, status,
        before: { values, groups: membership.before },
        after: { values, groups: membership.after }
      });
      if (status === 'Published') {
        for (const group of membership.after) {
          if (first.groups.includes(group)) continue;
          const joined = withPayment(values, priorPayment(first, group));
          // Payment fields changed in this same edit apply to the joining tab too.
          change.columns.forEach((column, index) => {
            if (column >= legacyFieldCount) joined[column] = change.values[index];
          });
          first.groupValues.set(group, toRow(joined));
        }
        for (const group of first.groups) {
          if (membership.after.includes(group)) continue;
          rememberPayment(first, group);
          first.groupValues.delete(group);
        }
        first.groups = membership.after;
      }
    }
  }

  function project(tables, changes, { history = false } = {}) {
    const directory = new Map();
    const workbook = new Map();
    for (const table of tables) {
      const records = table.rows.map((values, index) => {
        const id = workbookId(table.id, values);
        const record = {
          id, values, groups: [table.id], original: values,
          sharedFare: index === table.mergedCostRow + 1,
          twdExpense: index === table.twdExpense?.row
        };
        if (values.some(value => value !== null)) directory.set(id, record);
        return record;
      });
      workbook.set(table.id, records);
    }

    const additions = [];
    const trail = [];
    const seen = new Set();
    for (const change of [...changes].sort((a, b) => a.number - b.number)) {
      if (seen.has(change.number)) continue;
      seen.add(change.number);
      if (change.action === 'edit-all' || change.action === 'edit-scope') {
        applyBatch(change, directory, history ? trail : null);
        continue;
      }
      const isAdd = change.action === 'add';
      const id = isAdd ? 'entry:' + change.number : change.target;
      const record = directory.get(id);
      const canEdit = record && (!record.original ||
        change.groups.length === 1 && change.groups[0] === record.groups[0]);
      let status = 'Published';
      if (change.state === 'closed') status = 'Withdrawn';
      else if (!isAdd && !canEdit) status = 'Not applied';

      // An edit for one tab reads that tab's values, which may carry its own payment.
      const current = record && fields(change.groups.length === 1 && record.groups.includes(change.groups[0])
        ? groupValues(record, change.groups[0])
        : record.values);
      const values = completeFields(change.values, current);
      if (record?.sharedFare) values[4] = null;
      if (history) {
        const earlier = record ? { values: current, groups: record.groups } : null;
        // A five-field snapshot predates payments, so show the payment as it stood, not as blank.
        const before = change.before
          ? { ...change.before, values: completeFields(change.before.values, earlier?.values) }
          : earlier;
        trail.push({
          id, change, status, before,
          after: { values, groups: change.groups }
        });
      }

      if (status !== 'Published') continue;
      if (isAdd) {
        const newRecord = { id, values: toRow(values), groups: change.groups, groupValues: new Map() };
        additions.push(newRecord);
        directory.set(id, newRecord);
      } else {
        // A five-field edit says nothing about payments, so keep each tab's recorded payment.
        const legacy = change.values.length === legacyFieldCount;
        const payments = legacy && !record.original
          ? change.groups.map(group => [group, priorPayment(record, group)])
          : [];
        if (!record.original) {
          for (const group of record.groups) {
            if (!change.groups.includes(group)) rememberPayment(record, group);
          }
        }
        record.values = toRow(values, record.original?.[5]);
        if (!record.original) {
          record.groups = change.groups;
          record.groupValues.clear();
          for (const [group, paid] of payments) {
            if (paid.some((value, index) => value !== values[legacyFieldCount + index])) {
              record.groupValues.set(group, toRow(withPayment(values, paid)));
            }
          }
        }
      }
    }

    return {
      directory,
      trail,
      tables: tables.map(table => {
        const original = workbook.get(table.id);
        const added = additions.filter(record => record.groups.includes(table.id));
        const extra = added.map(record => groupValues(record, table.id));
        const adjustment = original.reduce((sum, row) => sum + (row.values[4] ?? 0) - (row.original[4] ?? 0), 0);
        const additionalCost = extra.reduce((sum, values) => sum + (values[4] ?? 0), 0);
        return {
          ...table,
          rows: [...original.map(row => row.values), ...extra],
          // Record IDs line up with rows so a page can open the editor for a row.
          ids: [...original.map(row => row.id), ...added.map(record => record.id)],
          total: table.total + adjustment + additionalCost
        };
      })
    };
  }

  // Direct save: the owner's fine-grained access token (Issues: read and write on this repository)
  // creates the same owner-authored issue that the GitHub hand-off would.
  function apiHeaders(token) {
    return {
      Accept: 'application/vnd.github+json',
      Authorization: 'Bearer ' + token,
      'X-GitHub-Api-Version': '2022-11-28'
    };
  }

  function apiError(code, extra = {}) {
    return Object.assign(new Error(code), { code }, extra);
  }

  async function checkToken(token) {
    const response = await fetch('https://api.github.com/user', {
      headers: apiHeaders(token), credentials: 'omit', signal: AbortSignal.timeout(12000)
    });
    if (response.status === 401) throw apiError('rejected');
    if (!response.ok) throw apiError('unavailable');
    const user = await response.json();
    if (user.id !== ownerId) throw apiError('wrong-account', { login: user.login });
    return user.login;
  }

  function issueUrl(number) {
    return Number.isSafeInteger(number) && number > 0 ? 'https://github.com/' + repository + '/issues/' + number : null;
  }

  // If GitHub's reply is lost, the issue may still exist. Look for it before reporting an unknown result.
  async function findRecent(body, token) {
    const endpoint = new URL('https://api.github.com/repos/' + repository + '/issues');
    endpoint.search = new URLSearchParams({ state: 'all', creator: ownerLogin, sort: 'created', direction: 'desc', per_page: '20' });
    try {
      const response = await fetch(endpoint, { headers: apiHeaders(token), credentials: 'omit', signal: AbortSignal.timeout(12000) });
      if (!response.ok) return null;
      const issues = await response.json();
      return Array.isArray(issues) ? issues.find(issue => issue.body === body && !issue.pull_request) ?? null : null;
    } catch {
      return null;
    }
  }

  async function publish(change, name, token) {
    const params = compose(change, name).searchParams;
    // A unique attempt marker after the record lines (decode reads only the first five) lets an
    // unconfirmed save be matched to this attempt and never to an older identical record.
    const attempt = crypto.randomUUID?.() ?? String(Date.now()) + Math.random().toString(36).slice(2);
    const body = params.get('body') + '\n<!-- save-attempt:' + attempt + ' -->';
    const endpoint = 'https://api.github.com/repos/' + repository + '/issues';
    let issue = null;
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { ...apiHeaders(token), 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: params.get('title'), body, labels: [label] }),
        credentials: 'omit',
        signal: AbortSignal.timeout(15000)
      });
      if (response.status === 401) throw apiError('rejected');
      if (response.status === 403 || response.status === 404) throw apiError('forbidden');
      if (response.ok) issue = await response.json();
    } catch (failure) {
      if (failure.code) throw failure;
    }
    // No confirmed reply: the request may or may not have created the issue.
    issue ??= await findRecent(body, token);
    if (!issue) throw apiError('unknown');
    const url = issueUrl(issue.number);
    if (!url) throw apiError('unknown');
    if (issue.user?.id !== ownerId) throw apiError('wrong-account', { url, login: issue.user?.login });
    // GitHub drops labels it is not allowed to set, and the dashboard reads only labeled issues.
    if (!issue.labels?.some(tag => tag.name === label)) {
      const labeled = await fetch(endpoint + '/' + issue.number + '/labels', {
        method: 'POST',
        headers: { ...apiHeaders(token), 'Content-Type': 'application/json' },
        body: JSON.stringify({ labels: [label] }),
        credentials: 'omit',
        signal: AbortSignal.timeout(15000)
      }).catch(() => null);
      if (!labeled?.ok) {
        // The label may have been applied even if the reply was lost, so read the issue back.
        const current = await fetch(endpoint + '/' + issue.number, {
          headers: apiHeaders(token), credentials: 'omit', signal: AbortSignal.timeout(12000)
        }).then(response => response.ok ? response.json() : null).catch(() => null);
        if (!current) throw apiError('label-unknown', { url, number: issue.number });
        if (!current.labels?.some(tag => tag.name === label)) throw apiError('label', { url, number: issue.number });
      }
    }
    return { number: issue.number, url };
  }

  return { checkToken, compose, entryScopes, fields, label, load, project, publish, twdCents, valid };
})();
