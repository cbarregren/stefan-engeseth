// Fetches content/testimonials.json and renders featured testimonials
// Pass category as URL param ?category=consulting to filter, otherwise shows featured

async function loadTestimonials() {
  const container = document.getElementById('testimonials-list');
  if (!container) return;

  const params   = new URLSearchParams(window.location.search);
  const category = params.get('category'); // optional filter

  try {
    const res  = await fetch('/content/testimonials.json');
    const data = await res.json();

    let items = data.testimonials || [];

    if (category) {
      items = items.filter(t => t.category === category);
    } else {
      // Default: show featured only
      items = items.filter(t => t.featured);
    }

    if (items.length === 0) {
      container.innerHTML = '<p class="text-white/40 text-sm">No testimonials yet.</p>';
      return;
    }

    container.innerHTML = items.map(t => `
      <div class="testimonial">
        <p class="text-white/70 leading-relaxed mb-6 font-display italic">
          "${t.quote}"
        </p>
        <div>
          <p class="text-white/90 text-sm font-medium">${t.name}</p>
          <p class="text-white/40 text-xs mt-0.5">${t.role}${t.company ? ', ' + t.company : ''}</p>
        </div>
      </div>`
    ).join('');

  } catch {
    container.innerHTML = '<p class="text-white/40 text-sm">Could not load testimonials.</p>';
  }
}

loadTestimonials();
