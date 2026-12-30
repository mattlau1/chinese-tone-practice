const temporary = {};

function readStats({ statsKey, tones }) {
  if (temporary[statsKey]) return temporary[statsKey];
  const cells = Object.keys(tones).length ** 2;
  const empty = { days: {}, counts: Array(cells).fill(0) };
  try {
    const raw = localStorage.getItem(statsKey);
    if (!raw) return empty;
    const { days, counts } = JSON.parse(raw);
    const valid = n => Number.isSafeInteger(n) && n >= 0;
    if (Array.isArray(counts) && counts.length === cells && counts.every(valid) &&
        days && typeof days === 'object' && !Array.isArray(days) &&
        Object.entries(days).every(([date, pair]) =>
          /^\d{4}-\d\d-\d\d$/.test(date) && Array.isArray(pair) &&
          pair.length === 2 && pair.every(valid) && pair[0] <= pair[1] && pair[1] > 0)) {
      return { days, counts };
    }
  } catch {
    temporary[statsKey] = empty;
  }
  return empty;
}

export function recordAnswer(language, actual, guess) {
  const { statsKey, tones } = language;
  const stats = readStats(language);
  const now = new Date();
  const date = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const day = stats.days[date] ??= [0, 0];
  if (actual === guess) day[0]++;
  day[1]++;
  stats.counts[(actual - 1) * Object.keys(tones).length + guess - 1]++;
  if (!temporary[statsKey]) {
    try {
      localStorage.setItem(statsKey, JSON.stringify(stats));
    } catch {
      temporary[statsKey] = stats;
    }
  }
}

function dayBar(date, [correct, total]) {
  const label = new Date(date + 'T12:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  const rate = Math.round(100 * correct / total);
  const detail = `${label} · ${rate}% (${correct}/${total})`;
  return `<li title="${detail}" aria-label="${detail}">
    <div><span style="height:${rate}%"></span></div>
    <small>${label}</small>
  </li>`;
}

function toneRow(counts, i, size) {
  const row = counts.slice(i * size, i * size + size);
  const total = row.reduce((a, b) => a + b);
  const rate = total ? Math.round(100 * row[i] / total) : 0;
  return `<li>Tone ${i + 1}
    <div><span style="width:${rate}%"></span></div>
    <small>${row[i]} / ${total}</small>
    <strong>${total ? rate + '%' : '—'}</strong>
  </li>`;
}

export function renderStats(language) {
  const { days, counts } = readStats(language);
  const size = Object.keys(language.tones).length;
  document.querySelector('#stats-title').textContent = `${language.name} statistics`;
  const dates = Object.keys(days).sort().slice(-14);
  const content = document.querySelector('#stats-content');
  const note = temporary[language.statsKey] ? 'Browser storage unavailable. New answers last until reload.' : 'Saved only in this browser.';
  if (!dates.length) {
    content.innerHTML = `<p>Answer a clip to see your progress here.</p><small>${note}</small>`;
    return;
  }
  const mistakes = counts.map((count, i) => ({ count, actual: Math.floor(i / size) + 1, guess: i % size + 1 }))
    .filter(item => item.count && item.actual !== item.guess)
    .sort((a, b) => b.count - a.count).slice(0, 3);
  const [correct, total] = days[dates.at(-1)];
  content.innerHTML = `
    <h3>Daily accuracy <small>Last ${dates.length} practice ${dates.length === 1 ? 'day' : 'days'}</small></h3>
    <p>Latest · ${Math.round(100 * correct / total)}% (${correct}/${total})</p>
    <ol class="stats-days">${dates.map(date => dayBar(date, days[date])).join('')}</ol>
    <h3>Accuracy by tone <small>All time</small></h3>
    <ul class="stats-tones">${Array.from({ length: size }, (_, i) => toneRow(counts, i, size)).join('')}</ul>
    <h3>Common mix-ups <small>All time</small></h3>
    ${mistakes.length ? `<ul>${mistakes.map(({ count, actual, guess }) =>
      `<li>Tone ${actual} mistaken for ${guess}<strong>${count}×</strong></li>`).join('')}</ul>` : '<p>No mix-ups yet.</p>'}
    <small>${note}</small>`;
}
