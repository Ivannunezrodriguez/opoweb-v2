// Confirmar explícitamente permite navegar por las opciones con el teclado.
export function enableFeedback(form, items) {
  if (!form) return;
  form.querySelectorAll('fieldset.question-card').forEach((card, index) => {
    const item = items[index];
    const box = card.querySelector('.answer-feedback, .solution');
    const options = item?.options ?? item?.opciones;
    const correct = item?.correct ?? item?.correcta;
    if (!box || !Array.isArray(options) || !Number.isInteger(correct) || options[correct] == null) return;
    const check = document.createElement('button');
    check.type = 'button';
    check.className = 'btn secondary study-check';
    check.textContent = 'Comprobar respuesta';
    check.disabled = true;
    check.setAttribute('aria-label', 'Comprobar respuesta de la pregunta ' + (index + 1));
    card.insertBefore(check, box);
    card.addEventListener('change', () => { check.disabled = !card.querySelector('input[type=radio]:checked'); });
    check.addEventListener('click', () => {
      const picked = card.querySelector('input[type=radio]:checked');
      if (!picked || check.hidden) return;
      const hit = Number(picked.value) === correct;
      card.querySelectorAll('input[type=radio]').forEach(input => { if (input !== picked) input.disabled = true; });
      check.hidden = true;
      box.hidden = false;
      box.tabIndex = -1;
      box.replaceChildren();
      const line = (tag, text) => {
        const node = document.createElement(tag);
        node.textContent = text;
        box.append(node);
      };
      line('strong', (hit ? 'Correcta' : 'Incorrecta') + ' · ' + String.fromCharCode(65 + correct) + '. ' + options[correct]);
      const why = item.explanation || item.justificacion || item.explicacion;
      const trap = item.trap || item.trampa;
      if (why) line('p', why);
      if (trap) line('p', '⚠️ Foco examen · ' + trap);
      const notes = item.explicacionesOpciones;
      if (Array.isArray(notes) && notes.length === options.length) {
        notes.forEach((note, i) => { if (i !== correct && note) line('p', String.fromCharCode(65+i) + ' · ' + note); });
      }
      if (item.reference || item.referencia) line('small', item.reference || item.referencia);
      box.style.overflowWrap = 'anywhere';
      box.focus();
    });
  });
}
export function endFeedback(form) {
  form?.querySelectorAll('.study-check').forEach(button => button.remove());
}
