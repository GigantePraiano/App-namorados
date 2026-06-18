let places = [];

async function loadPlaces() {
  const { data } = await supabase
    .from('places')
    .select('*')
    .eq('couple_id', coupleId)
    .order('created_at', { ascending: false });
  places = data || [];
  renderPlaces();

  supabase.channel('places-changes')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'places', filter: `couple_id=eq.${coupleId}` }, () => loadPlaces())
    .subscribe();
}

function renderPlaces() {
  const container = document.getElementById('places-list');
  if (places.length === 0) {
    container.innerHTML = '<div class="empty-state">nenhum lugar salvo ainda<br><span>toque em + para adicionar</span></div>';
    return;
  }

  const typeEmoji = { passeio: '🚶', almoco: '🍽️', janta: '🌙', cafe: '☕', cinema: '🎬', parque: '🌳', outro: '📍' };

  container.innerHTML = places.map(p => `
    <div class="place-card">
      <div class="place-card-header">
        <div class="place-card-title">${typeEmoji[p.type] || '📍'} ${escHtml(p.name)}</div>
        <div class="place-card-addr">📍 ${escHtml(p.address)}</div>
        ${p.notes ? `<div class="place-card-notes">${escHtml(p.notes)}</div>` : ''}
        <div class="place-tags"><span class="place-tag">${p.type}</span></div>
      </div>
      <div class="place-actions">
        <button class="btn-maps" onclick="openMaps('${escAttr(p.address)}')">🗺️ ver no maps</button>
        <button class="btn-delete" onclick="deletePlace('${p.id}')">🗑️ remover</button>
      </div>
    </div>
  `).join('');
}

function showAddPlace() {
  document.getElementById('add-place-modal').classList.remove('hidden');
}

function hideAddPlace() {
  document.getElementById('add-place-modal').classList.add('hidden');
  document.getElementById('place-name').value = '';
  document.getElementById('place-address').value = '';
  document.getElementById('place-notes').value = '';
}

async function savePlace() {
  const name = document.getElementById('place-name').value.trim();
  const address = document.getElementById('place-address').value.trim();
  const type = document.getElementById('place-type').value;
  const notes = document.getElementById('place-notes').value.trim();

  if (!name || !address) { showToast('nome e endereço são obrigatórios'); return; }

  await supabase.from('places').insert({
    couple_id: coupleId,
    created_by: currentUser.id,
    name, address, type, notes,
    created_at: new Date().toISOString()
  });

  hideAddPlace();
  showToast('lugar salvo 📍');
}

async function deletePlace(id) {
  if (!confirm('remover esse lugar?')) return;
  await supabase.from('places').delete().eq('id', id);
}

function openMaps(address) {
  window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`, '_blank');
}

function escHtml(s) { return (s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function escAttr(s) { return (s || '').replace(/'/g, "\\'"); }
