// The static example remains usable if the optional local engine fails to load.
(() => {
  const box = document.querySelector('.ejemplo');
  if (!box || typeof globalThis.parigoSplit !== 'function') return;
  const es = document.documentElement.lang === 'es';
  const t = (a, b) => es ? a : b;
  function element(tag, text = '', cls = '') {
    const node = document.createElement(tag);
    node.textContent = text;
    node.className = cls;
    return node;
  }
  function button(label, action) {
    const node = element('button', label);
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  }
  const result = box.querySelector('.resultado');
  const open = box.hasAttribute('data-abierta');
  const start = button(t('Calcular mi reparto', 'Split my expenses'), edit);
  if (open) {
    edit();
  } else {
    result.after(element('p'));
    result.nextElementSibling.append(start);
  }

  function edit() {
    const rows = element('div');
    const controls = element('div', '', 'controles');
    const add = button(t('+ Persona', '+ Person'), () => append('', '0').focus());
    const calculate = button(t('Calcular', 'Calculate'), split);
    calculate.className = 'calcular';
    controls.append(add, calculate);
    const title = box.querySelector('h2');
    title.textContent = t('Calculadora de gastos', 'Expense calculator');
    title.nextElementSibling.textContent = t('Nombre y total pagado en euros', 'Name and total paid in euros');
    const note = element('p', t(
      'Reparto a partes iguales. Si sobran céntimos, las primeras personas de la lista pagan un céntimo más cada una. Los datos se quedan en esta página salvo que copies o compartas el resultado.',
      'Equal shares. If there are leftover cents, the first people listed pay one extra cent each. Your entries stay on this page unless you copy or share the result.'), 'nota');
    const labels = element('div', '', 'fila nota');
    labels.append(element('span', t('Nombre', 'Name')), element('span', t('Pagado (€)', 'Paid (€)')), element('span'));
    box.querySelector(open ? '.campos' : 'dl').replaceWith(labels, rows, controls);
    if (open) result.after(note);
    else start.parentElement.replaceWith(note);
    result.setAttribute('role', 'status');
    result.textContent = '';
    const actions = element('div', '', 'controles');
    const status = element('p', '', 'nota');
    status.setAttribute('role', 'status');
    let shareText = '';
    const copy = button(t('Copiar resultado', 'Copy result'), async () => {
      const text = shareText;
      if (!text) return;
      status.textContent = '';
      try {
        await navigator.clipboard.writeText(text);
        if (shareText === text) status.textContent = t('Copiado', 'Copied');
      } catch {
        if (shareText === text) status.textContent = t('No se pudo copiar. Selecciona el resultado para copiarlo.', 'Could not copy. Select the result to copy it.');
      }
    });
    actions.append(copy);
    if (typeof navigator.share === 'function') {
      actions.append(button(t('Compartir', 'Share'), async () => {
        const text = shareText;
        if (!text) return;
        try {
          await navigator.share({text});
        } catch (error) {
          if (error.name !== 'AbortError' && shareText === text) {
            status.textContent = t('No se pudo compartir.', 'Could not share.');
          }
        }
      }));
    }
    result.after(actions, status);
    function clear() {
      result.textContent = '';
      shareText = '';
      status.textContent = '';
      for (const action of actions.children) action.disabled = true;
    }
    rows.addEventListener('input', clear);
    function update() {
      clear();
      add.disabled = rows.childElementCount >= 12;
      [...rows.children].forEach((row, i) => {
        const [name, paid, remove] = row.children;
        name.setAttribute('aria-label', t('Nombre ', 'Name ') + (i + 1));
        paid.setAttribute('aria-label', t('Euros pagados por persona ', 'Euros paid by person ') + (i + 1));
        remove.setAttribute('aria-label', t('Quitar persona ', 'Remove person ') + (i + 1));
        remove.disabled = rows.childElementCount <= 2;
      });
    }
    function append(person, amount) {
      const row = element('div', '', 'fila');
      const name = element('input');
      name.value = person;
      name.maxLength = 28;
      name.placeholder = t('Nombre', 'Name');
      const paid = element('input');
      paid.placeholder = t('0,00', '0.00');
      paid.inputMode = 'decimal';
      paid.value = amount;
      for (const input of [name, paid]) {
        input.autocomplete = 'off';
        input.spellcheck = false;
      }
      row.append(name, paid, button('−', () => {
        const next = row.nextElementSibling || row.previousElementSibling;
        row.remove();
        update();
        next.firstElementChild.focus();
      }));
      rows.append(row);
      update();
      return name;
    }
    function split() {
      clear();
      const names = [], amounts = [];
      for (const row of rows.children) {
        const [name, paid] = row.children;
        const value = name.value.trim().normalize();
        if (!value || names.some(n => n.toLowerCase() === value.toLowerCase())) {
          result.textContent = t('Escribe un nombre distinto para cada persona.', 'Use a different name for each person.');
          name.focus();
          return;
        }
        names.push(value);
        amounts.push(paid.value.trim());
      }
      let payments;
      try {
        payments = JSON.parse(globalThis.parigoSplit(JSON.stringify(amounts)));
        if (!payments) {
          const index = amounts.findIndex(v => globalThis.parigoSplit(JSON.stringify([v, '0'])) === 'null');
          if (index >= 0) {
            rows.children[index].children[1].focus();
            result.textContent = names[index] + t(' debe tener un importe entre 0 y 999999,99 con dos decimales como máximo.', ' needs an amount from 0 to 999999.99 with at most two decimals.');
            return;
          }
        }
      } catch {
        result.textContent = t('No se pudo calcular. Recarga la página.', 'Calculation failed. Reload the page.');
        return;
      }
      if (!payments) {
        result.textContent = t('Usa importes de 0 a 999999,99 con dos decimales como máximo.', 'Enter 0 to 999999.99 with up to two decimal places.');
        return;
      }
      result.textContent = payments.map(([from, to, minor]) => {
        const digits = String(minor).padStart(3, '0');
        const euros = digits.slice(0, -2), cents = digits.slice(-2);
        return es ? names[from] + ' paga ' + euros + ',' + cents + ' € a ' + names[to]
          : names[from] + ' pays ' + names[to] + ' €' + euros + '.' + cents;
      }).join('\n') || t('Las cuentas están saldadas.', 'All settled.');
      shareText = result.textContent + '\n\n' + t(
        'Calculado en https://parigo.app/calculadora-gastos/',
        'Calculated at https://parigo.app/en/expense-calculator/');
      for (const action of actions.children) action.disabled = false;
    }
    if (open) {
      append('', '');
      append('', '');
    } else {
      const first = append('Ana', '120');
      append('Teo', '60');
      append('Sol', '0');
      first.focus();
      first.select();
    }
  }
})();
