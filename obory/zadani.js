const form = document.querySelector('#projekt');
const selected = () => [...form.querySelectorAll(':checked')].map(item => item.value);
const statusBox = document.querySelector('#status');
const buttons = document.querySelectorAll('.tabs button');
buttons.forEach(button => button.onclick = () => {
  buttons.forEach(el => el.setAttribute('aria-pressed', String(el === button)));
  document.querySelector('.result span').textContent = button.dataset.txt;
  document.querySelector('.result strong').textContent = button.dataset.num;
});
form.oninput = () => {
  const list = selected();
  document.querySelector('#vyber').textContent = list.length ? 'Vybrané funkce (' + list.length + ' ze 3) — ' + list.join(', ') : 'Funkce zatím nejsou vybrané.';
  statusBox.textContent = '';
};
form.onsubmit = event => {
  event.preventDefault();
  const lines = ['50M$ / ' + form.dataset.name, form.dataset.topic, '', 'Požadované funkce', ...selected().map(val => '• ' + val)];
  if (!selected().length) lines.push('Upřesníme při konzultaci.');
  lines.push('', form.querySelector('label[for=info]').textContent, document.querySelector('#info').value.trim() || 'K doplnění');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob(['\ufeff' + lines.join('\r\n')], {type:'text/plain;charset=utf-8'}));
  link.download = '50Ms-' + form.dataset.name + '.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 15000);
  statusBox.textContent = 'Zadání je připravené ke stažení.';
};