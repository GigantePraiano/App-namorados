let profileData = null;
let partnerData = null;
let timerInterval = null;

async function loadProfile() {
  // Load my profile
  const { data: me } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', currentUser.id)
    .single();

  // Load couple data
  const { data: couple } = await supabase
    .from('couples')
    .select('*')
    .eq('id', coupleId)
    .single();

  // Find partner id
  const partnerId = couple.user1_id === currentUser.id ? couple.user2_id : couple.user1_id;

  const { data: partner } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', partnerId)
    .single();

  profileData = me;
  partnerData = partner;

  renderProfile(me, partner, couple);
  subscribeToProfileChanges(partnerId, couple);
}

function renderProfile(me, partner, couple) {
  // Names
  document.getElementById('hero-name-me').textContent = me.name || 'você';
  document.getElementById('hero-name-partner').textContent = partner?.name || 'seu amor';
  document.getElementById('loc-name-me').textContent = me.name || 'você';
  document.getElementById('loc-name-partner').textContent = partner?.name || 'seu amor';

  // Avatars
  renderAvatar('me', me);
  renderAvatar('partner', partner);

  // Location inputs
  if (me.location) document.getElementById('loc-me-input').value = me.location;
  if (partner?.location) document.getElementById('loc-partner-input').value = partner.location;

  // Since date
  if (couple?.since_date) {
    document.getElementById('since-date-input').value = couple.since_date;
    const d = new Date(couple.since_date);
    document.getElementById('together-since-label').textContent =
      'juntos desde ' + d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
    startTimer(couple.since_date);
  }

  // Quote
  if (couple?.love_quote) {
    document.getElementById('quote-text').textContent = couple.love_quote;
    const author = couple.quote_author_id === currentUser.id ? (me.name || 'você') : (partner?.name || 'seu amor');
    document.getElementById('quote-from').textContent = '— ' + author;
  }
}

function renderAvatar(who, profile) {
  const img = document.getElementById(`avatar-${who}-img`);
  const initial = document.getElementById(`avatar-${who}-initial`);
  if (profile?.avatar_url) {
    img.src = profile.avatar_url;
    img.classList.remove('hidden');
    initial.classList.add('hidden');
  } else {
    img.classList.add('hidden');
    initial.classList.remove('hidden');
    initial.textContent = (profile?.name || '?')[0].toUpperCase();
  }
}

function startTimer(sinceDate) {
  if (timerInterval) clearInterval(timerInterval);
  updateTimer(sinceDate);
  timerInterval = setInterval(() => updateTimer(sinceDate), 30000);
}

function updateTimer(sinceDate) {
  const start = new Date(sinceDate);
  const now = new Date();
  let diff = now - start;
  if (diff < 0) diff = 0;

  const anos = Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
  diff -= anos * (1000 * 60 * 60 * 24 * 365.25);
  const meses = Math.floor(diff / (1000 * 60 * 60 * 24 * 30.44));
  diff -= meses * (1000 * 60 * 60 * 24 * 30.44);
  const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
  diff -= dias * (1000 * 60 * 60 * 24);
  const horas = Math.floor(diff / (1000 * 60 * 60));
  diff -= horas * (1000 * 60 * 60);
  const min = Math.floor(diff / (1000 * 60));

  document.getElementById('t-anos').textContent = anos;
  document.getElementById('t-meses').textContent = meses;
  document.getElementById('t-dias').textContent = dias;
  document.getElementById('t-horas').textContent = horas;
  document.getElementById('t-min').textContent = min;
}

async function saveSinceDate() {
  const val = document.getElementById('since-date-input').value;
  if (!val) return;
  await supabase.from('couples').update({ since_date: val }).eq('id', coupleId);
  const d = new Date(val);
  document.getElementById('together-since-label').textContent =
    'juntos desde ' + d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
  startTimer(val);
  showToast('data salva 💕');
}

async function saveLocation(who) {
  if (who !== 'me') return;
  const val = document.getElementById('loc-me-input').value.trim();
  await supabase.from('profiles').update({ location: val }).eq('id', currentUser.id);
  showToast('localização salva 📍');
}

function editQuote() {
  const current = document.getElementById('quote-text').textContent;
  const msg = prompt('escreva sua mensagem de amor 💌', current === 'toque para escrever uma mensagem de amor 💌' ? '' : current);
  if (msg === null) return;
  saveQuote(msg);
}

async function saveQuote(msg) {
  await supabase.from('couples').update({
    love_quote: msg,
    quote_author_id: currentUser.id
  }).eq('id', coupleId);
  document.getElementById('quote-text').textContent = msg;
  document.getElementById('quote-from').textContent = '— ' + (profileData?.name || 'você');
  showToast('mensagem salva 💌');
}

function triggerUpload(who) {
  // Only allow uploading your own photo, or partner's photo from your side
  document.getElementById('upload-' + who).click();
}

async function uploadPhoto(who, input) {
  const file = input.files[0];
  if (!file) return;

  // Compress / resize before upload
  const compressed = await compressImage(file, 400);
  const uid = who === 'me' ? currentUser.id : partnerData?.id;
  const path = `avatars/${uid}.jpg`;

  showToast('enviando foto...');

  const { error } = await supabase.storage
    .from('couple-photos')
    .upload(path, compressed, { upsert: true, contentType: 'image/jpeg' });

  if (error) { showToast('erro ao enviar foto 😕'); console.error(error); return; }

  const { data: urlData } = supabase.storage.from('couple-photos').getPublicUrl(path);
  const url = urlData.publicUrl + '?t=' + Date.now();

  const targetId = who === 'me' ? currentUser.id : partnerData?.id;
  await supabase.from('profiles').update({ avatar_url: url }).eq('id', targetId);

  const img = document.getElementById(`avatar-${who}-img`);
  const initial = document.getElementById(`avatar-${who}-initial`);
  img.src = url;
  img.classList.remove('hidden');
  initial.classList.add('hidden');

  showToast('foto atualizada 🌸');
  input.value = '';
}

function compressImage(file, maxSize) {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.onload = () => {
      let w = img.width, h = img.height;
      if (w > h) { if (w > maxSize) { h = h * maxSize / w; w = maxSize; } }
      else { if (h > maxSize) { w = w * maxSize / h; h = maxSize; } }
      canvas.width = w; canvas.height = h;
      ctx.drawImage(img, 0, 0, w, h);
      canvas.toBlob(resolve, 'image/jpeg', 0.82);
    };
    img.src = URL.createObjectURL(file);
  });
}

function subscribeToProfileChanges(partnerId, couple) {
  // Real-time: reload partner profile when they update
  supabase.channel('partner-profile')
    .on('postgres_changes', {
      event: 'UPDATE', schema: 'public', table: 'profiles', filter: `id=eq.${partnerId}`
    }, payload => {
      partnerData = { ...partnerData, ...payload.new };
      renderAvatar('partner', partnerData);
      document.getElementById('hero-name-partner').textContent = partnerData.name || 'seu amor';
      if (partnerData.location) document.getElementById('loc-partner-input').value = partnerData.location;
    })
    .on('postgres_changes', {
      event: 'UPDATE', schema: 'public', table: 'couples', filter: `id=eq.${coupleId}`
    }, payload => {
      const c = payload.new;
      if (c.love_quote) {
        document.getElementById('quote-text').textContent = c.love_quote;
        const author = c.quote_author_id === currentUser.id ? (profileData?.name || 'você') : (partnerData?.name || 'seu amor');
        document.getElementById('quote-from').textContent = '— ' + author;
      }
      if (c.since_date) {
        document.getElementById('since-date-input').value = c.since_date;
        startTimer(c.since_date);
      }
    })
    .subscribe();
}
