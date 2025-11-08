// Simple placeholder AI processor — replace with real model calls
async function processReport({ id, text, mediaPath, latitude, longitude }) {
  const categories = ['pothole','garbage','water_leak','power_outage','traffic'];
  let category = 'other';
  if (text) {
    const t = text.toLowerCase();
    if (t.includes('pothole')) category = 'pothole';
    if (t.includes('garbage') || t.includes('trash')) category = 'garbage';
    if (t.includes('power') || t.includes('electric')) category = 'power_outage';
    if (t.includes('water') || t.includes('leak')) category = 'water_leak';
    if (t.includes('traffic')) category = 'traffic';
  } else if (mediaPath) {
    category = 'image_unknown';
  }
  const trust_score = Math.min(0.95, 0.4 + Math.random() * 0.6);
  return { category, trust_score, summary: text ? text.slice(0,200) : '' };
}

module.exports = { processReport };
