let events = [];
let calYear = new Date().getFullYear();
let calMonth = new Date().getMonth();

const MONTH_NAMES = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];

async function loadCalendar() {
  const { data } = await supabase
    .from('events')
    .select('*')
    .eq('couple_id', coupleId)
    .order('event_date', { ascending: true });
  events = data || [];
  renderCalendar();
  renderEvents();

  supabase.channel('events-changes')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'events', filter: `couple_id=eq.${coupleId}` }, () => loadCalendar())
    .subscribe();
}

function renderCalendar() {
  document.getElementById('cal-month-label').textContent = `${MONTH_NAMES[calMonth]} ${calYear}`;

  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const today = new Date();

  const eventDays = new Set(events
    .filter(e => {
      const d = new Date(e.event_date + 'T00:00:00');
      return d.getFullYear() === calYear && d.getMonth() === calMonth;
    })
    .map(e => new Date(e.event_date + 'T00:00:00').getDate())
  );

  let html = '';
  for (let i = 0; i < firstDay; i++) html += '<div class="cal-day"></div>';
  for (let d = 1; d <= daysInMonth; d++) {
    const isToday = d === today.getDate() && calMonth === today.getMonth() && calYear === today.getFullYear();
    const hasEvent = eventDays.has(d);
    html += `<div class="cal-day ${isToday ? 'today' : ''} ${hasEvent ? 'has-event' : ''}" onclick="filterByDay(${d})">${d}</div>`;
  }
  document.getElementById('cal-grid').innerHTML = html;
}

function renderEvents(filterDay = null) {
  const container = document.getElementById('events-list');
  let filtered = events;
  if (filterDay !== null) {
    filtered = events.filter(e => {
      const d = new Date(e.event_date + 'T00:00:00');
      return d.getFullYear() === calYear && d.getMonth() === calMonth && d.getDate() === filterDay;
    });
  }

  if (filtered.length === 0) {
    container.innerHTML = '<div class="empty-state">nenhum rolê nesse mês<br><span>toque em + para adicionar</span></div>';
    return;
  }

  container.innerHTML = filtered.map(e => {
    const d = new Date(e.event_date + 'T00:00:00');
    const dateStr = d.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
    return `
    <div class="event-card">
      <div class="event-top">
        <div>
          <div class="event-title">rolê</div>
        </div>
        <div class="event-date-badge">${dateStr}</div>
      </div>
      ${e.goal ? `<div class="event-goal-box"><div class="event-goal-label">🎯 OBJETIVO DO ROLÊ</div><div class="event-goal-val">${escHtml(e.goal)}</div></div>` : ''}
      ${e.meeting_point ? `<div class="event-row"><span class="event-row-icon">📍</span><div class="event-row-content"><div class="event-row-label">lugar de encontro</div><div class="event-row-val">${escHtml(e.meeting_point)}</div></div></div>` : ''}
      ${e.lunch ? `<div class="event-row"><span class="event-row-icon">🍽️</span><div class="event-row-content"><div class="event-row-label">almoço</div><div class="event-row-val">${escHtml(e.lunch)}</div></div></div>` : ''}
      ${e.dinner ? `<div class="event-row"><span class="event-row-icon">🌙</span><div class="event-row-content"><div class="event-row-label">janta</div><div class="event-row-val">${escHtml(e.dinner)}</div></div></div>` : ''}
      ${e.gifts ? `<div class="event-row"><span class="event-row-icon">🎁</span><div class="event-row-content"><div class="event-row-label">presentes</div><div class="event-row-val">${escHtml(e.gifts)}</div></div></div>` : ''}
      ${e.comment ? `<div class="event-comment">💬 ${escHtml(e.comment)}</div>` : ''}
      <div class="event-actions">
        <button class="btn-route" onclick="goToRoute('${e.id}')">🗺️ ver rota</button>
        <button class="btn-del-event" onclick="deleteEvent('${e.id}')">🗑️ remover</button>
      </div>
    </div>`;
  }).join('');
}

function filterByDay(d) { renderEvents(d); }

function changeMonth(dir) {
  calMonth += dir;
  if (calMonth < 0) { calMonth = 11; calYear--; }
  if (calMonth > 11) { calMonth = 0; calYear++; }
  renderCalendar();
  renderEvents();
}

function showAddEvent() {
  document.getElementById('add-event-modal').classList.remove('hidden');
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('event-date').value = today;
}

function hideAddEvent() {
  document.getElementById('add-event-modal').classList.add('hidden');
  ['event-date','event-goal','event-meeting','event-lunch','event-dinner','event-gifts','event-comment'].forEach(id => {
    document.getElementById(id).value = '';
  });
}

async function saveEvent() {
  const date = document.getElementById('event-date').value;
  const goal = document.getElementById('event-goal').value.trim();
  if (!date) { showToast('escolha uma data'); return; }

  await supabase.from('events').insert({
    couple_id: coupleId,
    created_by: currentUser.id,
    event_date: date,
    goal,
    meeting_point: document.getElementById('event-meeting').value.trim(),
    lunch: document.getElementById('event-lunch').value.trim(),
    dinner: document.getElementById('event-dinner').value.trim(),
    gifts: document.getElementById('event-gifts').value.trim(),
    comment: document.getElementById('event-comment').value.trim(),
    created_at: new Date().toISOString()
  });

  hideAddEvent();
  showToast('rolê salvo 🎉');
}

async function deleteEvent(id) {
  if (!confirm('remover esse rolê?')) return;
  await supabase.from('events').delete().eq('id', id);
}

function goToRoute(eventId) {
  showScreen('rota');
  document.getElementById('route-event-select').value = eventId;
  calcRoute();
}

function updateRouteEventSelect() {
  const sel = document.getElementById('route-event-select');
  sel.innerHTML = '<option value="">selecione um rolê da agenda</option>' +
    events.map(e => {
      const d = new Date(e.event_date + 'T00:00:00');
      const label = d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' }) + (e.goal ? ' — ' + e.goal : '');
      return `<option value="${e.id}">${label}</option>`;
    }).join('');
}
