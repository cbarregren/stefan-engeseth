// Fetches content/events.json and renders upcoming public events
// Only shows events in the future, sorted by date ascending

async function loadEvents() {
  const container = document.getElementById('events-list');
  if (!container) return;

  try {
    const res  = await fetch('/content/events.json');
    const data = await res.json();
    const now  = new Date();

    const upcoming = (data.events || [])
      .filter(e => e.public !== false && new Date(e.date) >= now)
      .sort((a, b) => new Date(a.date) - new Date(b.date));

    if (upcoming.length === 0) {
      container.innerHTML = '<p class="text-white/40 text-sm">No upcoming events scheduled.</p>';
      return;
    }

    container.innerHTML = upcoming.map(e => {
      const d    = new Date(e.date);
      const day  = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
      const year = d.getFullYear();
      const link = e.url
        ? `<a href="${e.url}" target="_blank" rel="noopener"
             class="text-brand-accent text-xs hover:opacity-70 transition-opacity">
             Info →
           </a>`
        : '';

      return `
        <div class="event-row">
          <div>
            <p class="text-brand-accent font-display text-lg">${day}</p>
            <p class="text-white/40 text-xs">${year}</p>
          </div>
          <div>
            <p class="text-white/90">${e.title}</p>
            <p class="text-white/40 text-sm">${e.city}, ${e.country}</p>
          </div>
          <div>${link}</div>
        </div>`;
    }).join('');

  } catch {
    container.innerHTML = '<p class="text-white/40 text-sm">Could not load events.</p>';
  }
}

loadEvents();
