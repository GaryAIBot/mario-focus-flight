const flightBoard = document.getElementById('flightBoard');
const missionText = document.getElementById('missionText');
const destinationText = document.getElementById('destinationText');
const stabilityBar = document.getElementById('stabilityBar');
const stabilityText = document.getElementById('stabilityText');
const modeLabel = document.getElementById('modeLabel');
const statusBadge = document.getElementById('statusBadge');
const form = document.getElementById('flightForm');
const saveBtn = document.getElementById('saveBtn');
const resetBtn = document.getElementById('resetBtn');

let simulation = null;

function calcStability(flights) {
  if (!flights.length) return { width: 10, label: 'No active flights yet. Set one clear leg and take off.' };
  const width = Math.max(18, Math.min(100, 82 - Math.max(0, flights.length - 3) * 9));
  const label = width >= 70
    ? 'Good focus conditions. The plan is clear enough to stay steady.'
    : 'Crowded airspace. Reduce task switching if you want Mario to hold altitude.';
  return { width, label };
}

function updateBadge(flights) {
  statusBadge.textContent = flights.length >= 5 ? '🛬 Busy but controlled' : '🛫 Boarding focus mode';
}

function render() {
  if (!simulation) return;
  missionText.textContent = simulation.mission || 'Protect one meaningful stretch of deep work.';
  destinationText.textContent = simulation.destination || 'Deep Work Window';
  modeLabel.textContent = `${simulation.pilot}'s ${simulation.mode}`;

  flightBoard.innerHTML = '';
  [...simulation.flights]
    .sort((a, b) => a.time.localeCompare(b.time))
    .forEach((flight) => {
      const card = document.createElement('article');
      card.className = 'block-card';
      card.innerHTML = `
        <div class="block-meta">
          <span><strong>${flight.time}</strong></span>
          <span>${flight.flightCode}</span>
          <span>${flight.altitude}</span>
          <span>${flight.status || '✈️ En route'}</span>
        </div>
        <h3>${flight.route}</h3>
        <p class="priority">Focus target: ${flight.focusTarget}</p>
        <p class="muted">Distraction risk: ${flight.distractionRisk || 'No major turbulence forecast.'}</p>
      `;
      flightBoard.appendChild(card);
    });

  const stability = calcStability(simulation.flights);
  stabilityBar.style.width = `${stability.width}%`;
  stabilityText.textContent = stability.label;
  updateBadge(simulation.flights);
}

async function loadSimulation() {
  const response = await fetch('/api/simulation');
  simulation = await response.json();
  render();
}

async function saveSimulation() {
  await fetch('/api/simulation', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(simulation)
  });
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = new FormData(form);
  simulation.flights.push({
    id: Date.now(),
    time: data.get('time'),
    flightCode: data.get('flightCode'),
    route: data.get('route'),
    altitude: data.get('altitude'),
    focusTarget: data.get('focusTarget'),
    distractionRisk: data.get('distractionRisk') || '',
    status: data.get('status') || '✈️ En route'
  });
  form.reset();
  render();
});

saveBtn.addEventListener('click', async () => {
  await saveSimulation();
  statusBadge.textContent = '✅ Flight plan saved';
});

resetBtn.addEventListener('click', async () => {
  const response = await fetch('/api/simulation/reset', { method: 'POST' });
  const payload = await response.json();
  simulation = payload.simulation;
  render();
});

loadSimulation();
