(() => {
  const group = document.querySelector('.webservice-choice');
  if (!group) return;
  const buttons = [...group.querySelectorAll('[data-webservice-mode]')];
  const panels = [...document.querySelectorAll('[data-webservice-panel]')];
  const choose = mode => {
    if (!panels.some(panel => panel.dataset.webservicePanel === mode)) return;
    panels.forEach(panel => { panel.hidden = panel.dataset.webservicePanel !== mode; });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.webserviceMode === mode)));
    document.querySelector('[data-webservice-status]').textContent = `Pakete für ${mode === 'website' ? 'Websites' : 'Webshops'}`;
  };
  buttons.forEach(button => button.addEventListener('click', () => choose(button.dataset.webserviceMode)));
  group.hidden = false; choose('webshop');
})();
