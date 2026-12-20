// Génère rappels.ics à partir de js/data.js : node tools/build-ics.js
const fs = require('fs');
const path = require('path');
const { TRIP, buildReminders } = require('../js/data.js');

const strip = s => s.replace(/<[^>]+>/g, '');
const esc = s => strip(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
const fmt = ms => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
// Plie les lignes à 75 octets (RFC 5545)
function fold(line) {
  const out = []; let cur = ''; let bytes = 0;
  for (const ch of line) {
    const b = Buffer.byteLength(ch);
    if (bytes + b > (out.length ? 74 : 75)) { out.push(cur); cur = ''; bytes = 0; }
    cur += ch; bytes += b;
  }
  out.push(cur);
  return out.join('\r\n ');
}

const stamp = '20261220T090000Z';
const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Mission London//FR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:Mission London 🇬🇧', 'X-WR-TIMEZONE:Europe/London'];

for (const r of buildReminders()) {
  const start = r.kind === 'resa' ? r.event : r.at;
  const dur = r.kind === 'resa' ? 60 : 15;
  const resa = r.resa && TRIP.reservations.find(x => x.id === r.resa);
  const summary = r.kind === 'resa' ? `${resa.todo ? '⏳ ' : '🎟️ '}${resa.name}` : `🌙 ${r.title}`;
  L.push('BEGIN:VEVENT',
    `UID:${r.id}@mission-london`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(start + dur * 60000)}`,
    `SUMMARY:${esc(summary)}`,
    `DESCRIPTION:${esc(r.kind === 'resa' ? r.body + (resa.tel ? ' Tél. ' + resa.telLabel : '') : r.body)}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY',
    `DESCRIPTION:${esc(r.title)}`,
    `TRIGGER:${r.kind === 'resa' ? '-PT30M' : 'PT0M'}`,
    'END:VALARM', 'END:VEVENT');
}
L.push('END:VCALENDAR');
fs.writeFileSync(path.join(__dirname, '..', 'rappels.ics'), L.map(fold).join('\r\n') + '\r\n');
console.log('rappels.ics :', buildReminders().length, 'événements');
