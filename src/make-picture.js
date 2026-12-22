// Asks our own server for a picture and waits for it. The key to the picture service stays on the server (api/picture.js).
export async function makePicture(body, told = () => {}) {
  const ask = async (url, more) => {
    const r = await fetch(url, more);
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || 'The pictures did not answer. Try again.');
    return d;
  };
  const { id } = await ask('/api/picture', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  for (let n = 1; n <= 90; n++) {
    await new Promise((r) => setTimeout(r, 1500));
    const s = await ask(`/api/picture?id=${encodeURIComponent(id)}`);
    if (s.status === 'COMPLETED') return s.url;
    if (s.status === 'FAILED') throw new Error('That picture did not work. Try again.');
    told(Math.round(n * 1.5));
  }
  throw new Error('That took too long. Try again.');
}
