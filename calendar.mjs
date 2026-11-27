const requestFormat = /^schedule (.+) on (\d{4}-\d{2}-\d{2}) at ((?:[01]\d|2[0-3]):[0-5]\d) for (\d{1,3}) minutes?\.?$/i;

export function propose(request) {
  const match = request.trim().match(requestFormat);
  if (!match) throw new Error('Use the example format and include a date, time, and duration.');
  const [, title, date, time, durationText] = match;
  const start = new Date(`${date}T${time}:00+05:30`);
  const minutes = Number(durationText);
  const local = new Date(start.valueOf() + 330 * 60_000);
  if (!title.trim() || Number.isNaN(start.valueOf()) || local.toISOString().slice(0, 10) !== date || minutes < 1 || minutes > 480) {
    throw new Error('Enter a valid date and a duration between 1 and 480 minutes.');
  }
  return Object.freeze({ title: title.trim(), date, time, minutes, timezone: 'Asia/Kolkata' });
}

export function makeCalendar(mode) {
  const records = new Map();
  let writes = 0;
  return {
    get writes() { return writes; },
    create(event) {
      writes += 1;
      const id = `demo-event-${writes}`;
      records.set(id, { ...event });
      return id;
    },
    read(id) {
      if (mode === 'unavailable') return null;
      const event = records.get(id);
      if (mode === 'mismatch' && event) return { ...event, minutes: event.minutes + 1 };
      return event;
    },
  };
}

export function complete(proposal, decision, calendar) {
  if (decision === 'reject') return { status: 'rejected', id: null };
  if (decision !== 'approve') throw new Error('An explicit decision is required.');
  const id = calendar.create(proposal);
  const observed = calendar.read(id);
  const verified = observed && Object.keys(proposal).every(key => observed[key] === proposal[key]);
  return { status: verified ? 'verified' : 'unverified', id };
}
