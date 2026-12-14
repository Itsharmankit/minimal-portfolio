// node check.js
const assert = require("node:assert");
const pose = require("./pose.js");

for (const mode of ["reel", "deck"]) {
  const front = pose(mode, 0, 0, 9);
  assert.strictEqual(front.scale, 1);
  assert.strictEqual(front.y + 0, 0);
  assert.deepStrictEqual(pose(mode, 0, 9, 9), front, "one full turn returns to the start");
  assert.deepStrictEqual(pose(mode, 0, -9, 9), front, "loops backwards too");
  for (let p = -12; p < 12; p += 0.13)
    for (let i = 0; i < 3; i++) Object.values(pose(mode, i, p, 3)).forEach((v) => assert(Number.isFinite(v)));
}
assert(pose("reel", 1, 0, 9).y > 0 && pose("reel", 8, 0, 9).y < 0, "reel: next below, previous above");
assert(pose("deck", 1, 0, 9).y < 0, "deck: next peeks above");
assert(pose("reel", 1, 0, 9).tilt < 0 && pose("reel", 8, 0, 9).tilt > 0, "reel: neighbours tilt away");
assert.strictEqual(pose("reel", 0, 0, 9).tilt + 0, 0, "front card is flat");
console.log("pose ok");
