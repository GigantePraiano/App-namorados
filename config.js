async function calcRoute() {
  const eventId = document.getElementById('route-event-select').value;
  if (!eventId) { showToast('selecione um rolê primeiro'); return; }

  const event = events.find(e => e.id === eventId);
  if (!event) return;

  const myLocation = profileData?.location || '';
  const partnerLocation = partnerData?.location || '';

  // Build waypoints
  const stops = [];
  if (myLocation) stops.push({ label: 'sua casa', addr: myLocation, icon: '🏠', type: 'home' });
  if (partnerLocation && partnerLocation !== myLocation) stops.push({ label: 'casa do seu amor', addr: partnerLocation, icon: '💜', type: 'home' });
  if (event.meeting_point) stops.push({ label: 'encontro', addr: event.meeting_point, icon: '📍', type: 'dest' });
  if (event.lunch) stops.push({ label: 'almoço', addr: event.lunch, icon: '🍽️', type: 'food' });
  if (event.dinner) stops.push({ label: 'janta', addr: event.dinner, icon: '🌙', type: 'food' });

  if (stops.length < 2) {
    showToast('adicione mais endereços no rolê para calcular rota');
    return;
  }

  document.getElementById('route-empty').classList.add('hidden');
  document.getElementById('route-result').classList.remove('hidden');

  // Render map embed
  const allAddresses = stops.map(s => s.addr);
  const origin = encodeURIComponent(allAddresses[0]);
  const dest = encodeURIComponent(allAddresses[allAddresses.length - 1]);
  const waypoints = allAddresses.slice(1, -1).map(a => encodeURIComponent(a)).join('|');
  const mapsUrl = `https://www.google.com/maps/embed/v1/directions?key=${GOOGLE_MAPS_KEY}&origin=${origin}&destination=${dest}${waypoints ? '&waypoints=' + waypoints : ''}&language=pt-BR`;

  document.getElementById('route-map-embed').innerHTML = `<iframe src="${mapsUrl}" allowfullscreen></iframe>`;

  // Use Directions API to get real distances/times
  await fetchDirections(stops);
}

async function fetchDirections(stops) {
  if (!GOOGLE_MAPS_KEY || GOOGLE_MAPS_KEY === 'SUA-GOOGLE-MAPS-KEY-AQUI') {
    renderRouteEstimates(stops);
    return;
  }

  try {
    const origin = stops[0].addr;
    const dest = stops[stops.length - 1].addr;
    const waypoints = stops.slice(1, -1).map(s => s.addr).join('|');

    const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(dest)}&waypoints=${encodeURIComponent(waypoints)}&language=pt-BR&key=${GOOGLE_MAPS_KEY}`;

    const res = await fetch(url);
    const data = await res.json();

    if (data.status !== 'OK') { renderRouteEstimates(stops); return; }

    const legs = data.routes[0].legs;
    let totalDist = 0, totalTime = 0;

    const steps = legs.map((leg, i) => {
      totalDist += leg.distance.value;
      totalTime += leg.duration.value;
      return {
        from: stops[i].label,
        to: stops[i + 1].label,
        fromAddr: leg.start_address,
        toAddr: leg.end_address,
        dist: leg.distance.text,
        time: leg.duration.text,
        icon: stops[i].icon,
        type: stops[i + 1].type
      };
    });

    renderRouteResult(steps, formatDist(totalDist), formatTime(totalTime));
  } catch {
    renderRouteEstimates(stops);
  }
}

function renderRouteEstimates(stops) {
  // Fallback: show links to Google Maps without distances
  const steps = [];
  for (let i = 0; i < stops.length - 1; i++) {
    steps.push({
      from: stops[i].label,
      to: stops[i + 1].label,
      fromAddr: stops[i].addr,
      toAddr: stops[i + 1].addr,
      dist: '—',
      time: 'abrir no maps',
      icon: stops[i].icon,
      type: stops[i + 1].type,
      mapsLink: `https://www.google.com/maps/dir/${encodeURIComponent(stops[i].addr)}/${encodeURIComponent(stops[i+1].addr)}`
    });
  }
  renderRouteResult(steps, '—', '—');
}

function renderRouteResult(steps, totalDist, totalTime) {
  document.getElementById('route-totals').innerHTML = `
    <div class="rt-item"><span class="rt-num">${totalDist}</span><span class="rt-lbl">distância total</span></div>
    <div class="rt-item"><span class="rt-num">${totalTime}</span><span class="rt-lbl">tempo total</span></div>
    <div class="rt-item"><span class="rt-num">${steps.length}</span><span class="rt-lbl">trechos</span></div>
  `;

  document.getElementById('route-steps-list').innerHTML = steps.map(s => `
    <div class="route-step">
      <div class="step-icon ${s.type}">${s.icon}</div>
      <div class="step-info">
        <div class="step-title">${escHtml(s.from)} → ${escHtml(s.to)}</div>
        <div class="step-sub">${escHtml(s.fromAddr || '')}${s.toAddr ? ' → ' + escHtml(s.toAddr) : ''}</div>
      </div>
      <div class="step-meta">
        <div class="step-dist">${s.dist}</div>
        <div class="step-time">${s.mapsLink ? `<a href="${s.mapsLink}" target="_blank" style="color:var(--pink)">maps ↗</a>` : s.time}</div>
      </div>
    </div>
  `).join('');
}

function formatDist(meters) {
  if (meters >= 1000) return (meters / 1000).toFixed(1) + ' km';
  return meters + ' m';
}

function formatTime(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0) return `${h}h ${m}min`;
  return `${m} min`;
}
