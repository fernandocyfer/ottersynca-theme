const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
function closeMenu() { nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.setAttribute('aria-label', 'Abrir menu'); }
menuToggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); menuToggle.setAttribute('aria-expanded', String(open)); menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu'); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if(event.key === 'Escape') { closeMenu(); if(guide.open) guide.close(); } });
document.addEventListener('click', event => { if(!event.target.closest('.nav-wrap')) closeMenu(); });
window.matchMedia('(min-width: 561px)').addEventListener('change', event => { if(event.matches) closeMenu(); });

const guide = document.querySelector('#install-guide');
document.querySelectorAll('[data-open-guide]').forEach(button => button.addEventListener('click', () => { guide.showModal(); document.body.classList.add('modal-open'); }));
document.querySelector('.close-dialog').addEventListener('click', () => guide.close());
guide.addEventListener('close', () => document.body.classList.remove('modal-open'));
guide.addEventListener('click', event => { if(event.target === guide) { const bounds = guide.getBoundingClientRect(); if(event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) guide.close(); } });
document.querySelector('#copy-path').addEventListener('click', async () => { const feedback = document.querySelector('#copy-feedback'); try { await navigator.clipboard.writeText('wp-content/themes/meu-tema'); feedback.textContent = 'Caminho copiado.'; } catch { feedback.textContent = 'Selecione o caminho para copiá-lo.'; } });

const deployButton = document.querySelector('#deploy-button');
const deployText = document.querySelector('#deploy-button-text');
const log = document.querySelector('#deploy-log');
const status = document.querySelector('#terminal-status');
const branch = document.querySelector('#branch');
const tabs = [...document.querySelectorAll('[data-mode]')];
let mode = 'manual';
let running = false;
const wait = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));
function addLine(message, success = false) { const row = document.createElement('p'); const prompt = document.createElement('span'); prompt.className = 'terminal-prompt'; prompt.textContent = '›'; row.append(prompt, document.createTextNode(' ' + message)); if(success) row.classList.add('log-success'); log.append(row); log.scrollTop = log.scrollHeight; }
function resetDemo() { if(running) return; status.textContent = 'Pronto para iniciar'; status.classList.remove('success'); log.replaceChildren(); addLine('Branch selecionada: ' + branch.value + '.'); addLine(mode === 'auto' ? 'Modo Pro: exemplo de evento via webhook.' : 'Pronto para simular um deploy manual.'); deployText.textContent = mode === 'auto' ? 'Simular push no GitHub' : 'Simular deploy'; }
tabs.forEach(tab => tab.addEventListener('click', () => { if(running) return; mode = tab.dataset.mode; tabs.forEach(item => { const selected = item === tab; item.classList.toggle('active', selected); item.setAttribute('aria-pressed', String(selected)); }); document.querySelector('#mode-badge').textContent = mode === 'auto' ? 'PRO' : 'FREE'; resetDemo(); }));
branch.addEventListener('change', resetDemo);
deployButton.addEventListener('click', async () => {
  if(running) return;
  running = true; deployButton.disabled = true; branch.disabled = true; tabs.forEach(tab => tab.disabled = true);
  log.replaceChildren(); status.classList.remove('success'); status.textContent = 'Simulação em andamento'; deployText.textContent = 'Simulando…';
  const selectedBranch = branch.value;
  const messages = mode === 'auto' ? ['Evento push recebido: ' + selectedBranch + '.', 'Validando webhook de exemplo…', 'Preparando backup do tema…', 'Baixando arquivos do repositório…', 'Atualizando tema-cliente…'] : ['Iniciando deploy manual: ' + selectedBranch + '.', 'Verificando repositório de exemplo…', 'Baixando arquivos da branch ' + selectedBranch + '…', 'Atualizando tema-cliente…'];
  try { for(const message of messages) { addLine(message); await wait(550); } addLine('Simulação concluída. Nenhum site foi alterado.', true); status.textContent = 'Simulação concluída'; status.classList.add('success'); }
  finally { running = false; deployButton.disabled = false; branch.disabled = false; tabs.forEach(tab => tab.disabled = false); deployText.textContent = 'Simular novamente'; }
});
document.querySelector('#year').textContent = new Date().getFullYear();
