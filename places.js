async function loadApp() {
  document.getElementById('auth-screen').classList.add('hidden');
  document.getElementById('setup-screen').classList.add('hidden');
  document.getElementById('app').classList.remove('hidden');

  await loadProfile();
  await loadPlaces();
  await loadCalendar();
  updateRouteEventSelect();
}

function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => { s.classList.remove('active'); s.classList.add('hidden'); });
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const screen = document.getElementById('screen-' + name);
  screen.classList.remove('hidden');
  screen.classList.add('active');
  document.getElementById('nav-' + name).classList.add('active');

  if (name === 'rota') updateRouteEventSelect();
}
