// Very simple geocluster: if within 150m of existing pin and same category, join it
const haversine = (lat1, lon1, lat2, lon2) => {
  const R = 6371e3;
  const toRad = (d) => d * Math.PI/180;
  const φ1 = toRad(lat1), φ2 = toRad(lat2), Δφ = toRad(lat2-lat1), Δλ = toRad(lon2-lon1);
  const a = Math.sin(Δφ/2)**2 + Math.cos(φ1)*Math.cos(φ2)*Math.sin(Δλ/2)**2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c; // meters
};

async function clusterInsert(db, { reportId, category, trust_score, latitude, longitude, summary }) {
  if (!latitude || !longitude) {
    const id = `pin_${Date.now()}`;
    await db.query(`INSERT INTO event_pins(id, category, trust_score, summary, lat, lon, reports, created_at, updated_at) VALUES($1,$2,$3,$4,$5,$6,$7,now(),now())`,
      [id, category, trust_score, summary, null, null, JSON.stringify([reportId])]);
    return { id, created: true };
  }
  const res = await db.query('SELECT * FROM event_pins WHERE category=$1', [category]);
  for (const pin of res.rows) {
    if (pin.lat && pin.lon) {
      const d = haversine(latitude, longitude, pin.lat, pin.lon);
      if (d < 150) {
        const updatedReports = Array.isArray(pin.reports) ? pin.reports : JSON.parse(pin.reports || '[]');
        updatedReports.push(reportId);
        const avgTrust = ((pin.trust_score || 0) + trust_score) / 2;
        await db.query('UPDATE event_pins SET reports=$1, trust_score=$2, updated_at=now() WHERE id=$3',
          [JSON.stringify(updatedReports), avgTrust, pin.id]);
        return { id: pin.id, joined: true };
      }
    }
  }
  const id = `pin_${Date.now()}`;
  await db.query(`INSERT INTO event_pins(id, category, trust_score, summary, lat, lon, reports, created_at, updated_at) VALUES($1,$2,$3,$4,$5,$6,$7,now(),now())`,
    [id, category, trust_score, summary, latitude, longitude, JSON.stringify([reportId])]);
  return { id, created: true };
}

module.exports = { clusterInsert };
