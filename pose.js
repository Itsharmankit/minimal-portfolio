// Where card i sits when the list of n cards is at position p.
// y is a fraction of the card height; both views loop forever.
function pose(mode, i, p, n) {
  const k = (((i - p) % n) + n) % n;

  if (mode === "reel") {
    const d = k > n / 2 ? k - n : k;
    const a = Math.abs(d);
    const near = (5 - Math.min(a, 5)) / 5;
    const tilt = Math.max(-48, Math.min(48, -d * 16)); // wraps the reel round a drum
    return { tilt, y: d * 0.6, scale: 0.5 + 0.5 * near * near, opacity: a > 4.5 ? 0 : 1, z: 100 - Math.round(a * 10) };
  }

  // deck: front card at the bottom, the rest peeking out above it
  if (k > n - 1) {
    const f = k - (n - 1); // 1 = front, 0 = just left the screen
    return { tilt: 0, y: (1 - f) * 0.9, scale: 1, opacity: f, z: 101 };
  }
  const lift = [0, 0.56, 0.99, 1.3, 1.52, 1.66];
  const c = Math.min(k, 5);
  const a = Math.floor(c);
  const b = Math.min(a + 1, 5);
  return {
    tilt: 0,
    y: -(lift[a] + (lift[b] - lift[a]) * (c - a)),
    scale: 1 - c * 0.095,
    opacity: Math.max(0, Math.min(1, 5.5 - k)),
    z: 100 - Math.round(k * 10),
  };
}

if (typeof module !== "undefined") module.exports = pose;
