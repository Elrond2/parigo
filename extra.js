// Leave the static examples available if the local engine cannot be loaded.
(() => {
  const calculate = globalThis.parigoExtra;
  if (typeof calculate !== 'function') return;

  const es = document.documentElement.lang.toLowerCase().split('-')[0] === 'es';
  const t = (spanish, english) => es ? spanish : english;
  const wholeNumber = new Intl.NumberFormat(t('es-ES', 'en-GB'));

  function element(tag, text = '') {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  }

  function euros(amount) {
    const [whole, cents] = amount.split('.');
    const digits = wholeNumber.format(BigInt(whole));
    return t(digits + ',' + cents + '\u00a0€', '€' + digits + '.' + cents);
  }

  function fuelShares(shares) {
    const first = shares[0];
    const last = shares[shares.length - 1];
    if (first === last) {
      return t(euros(first) + ' por persona', euros(first) + ' per person');
    }

    const count = shares.indexOf(last);
    const rest = shares.length - count;
    const people = number => number + ' ' + t(
      number === 1 ? 'persona' : 'personas',
      number === 1 ? 'person' : 'people'
    );
    return t(
      people(count) + ' a ' + euros(first) + ' y ' + people(rest) + ' a ' + euros(last),
      people(count) + ' at ' + euros(first) + ' and ' + people(rest) + ' at ' + euros(last)
    );
  }

  for (const section of document.querySelectorAll('section.herramienta[data-tipo]')) {
    const type = section.dataset.tipo;
    if (type !== 'pareja' && type !== 'gasolina') continue;
    const couple = type === 'pareja';
    const labels = couple ? [
      t('Ingresos de la persona 1 (€)', 'Person 1 income (€)'),
      t('Ingresos de la persona 2 (€)', 'Person 2 income (€)'),
      t('Gastos compartidos (€)', 'Shared expenses (€)'),
    ] : [
      t('Gasolina (€)', 'Fuel (€)'),
      t('Peajes (€)', 'Tolls (€)'),
      t('Personas (2 a 12)', 'People (2 to 12)'),
    ];
    const example = couple ? ['1800', '2700', '1500'] : ['42', '18', '3'];
    const form = element('form');
    const fields = element('div');
    fields.className = 'herramienta-campos';
    const inputs = labels.map((text, index) => {
      const label = element('label', text);
      const input = element('input');
      input.inputMode = !couple && index === 2 ? 'numeric' : 'decimal';
      input.autocomplete = 'off';
      input.spellcheck = false;
      input.value = example[index];
      label.append(input);
      fields.append(label);
      return input;
    });
    const button = element('button', t('Calcular', 'Calculate'));
    button.type = 'submit';
    button.className = 'calcular';
    const result = element('output');
    result.className = 'resultado';
    result.setAttribute('role', 'status');
    const note = element('p', t(
      'Los datos se quedan en esta página.',
      'Your entries stay on this page.'
    ));
    note.className = 'nota';
    form.append(fields, button, result, note);

    form.addEventListener('input', () => { result.textContent = ''; });
    form.addEventListener('submit', event => {
      event.preventDefault();
      const values = inputs.map(input => input.value.trim());
      try {
        const answer = JSON.parse(calculate(type, JSON.stringify(values)));
        if (!answer) {
          result.textContent = couple
            ? t('Escribe importes válidos en euros, con hasta dos decimales y al menos un ingreso mayor que cero.',
                'Enter valid amounts in euros, with up to two decimals and at least one income above zero.')
            : t('Escribe importes válidos en euros, con hasta dos decimales, y entre 2 y 12 personas.',
                'Enter valid amounts in euros, with up to two decimals, and between 2 and 12 people.');
          return;
        }
        if (couple) {
          const [first, second] = answer.shares.map(euros);
          result.textContent = t(
            'Persona 1: ' + first + ' · Persona 2: ' + second,
            'Person 1: ' + first + ' · Person 2: ' + second
          );
        } else {
          result.textContent = t('Total: ', 'Total: ') + euros(answer.total) + ' · ' + fuelShares(answer.shares);
        }
      } catch {
        result.textContent = t('No se pudo calcular. Recarga la página.', 'Calculation failed. Reload the page.');
      }
    });

    const heading = section.querySelector('h2') || element('h2', couple
      ? t('Gastos en pareja', 'Couples’ expenses')
      : t('Gasolina y peajes', 'Fuel and tolls'));
    section.replaceChildren(heading, form);
  }
})();
