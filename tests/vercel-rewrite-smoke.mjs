import assert from "node:assert/strict";

process.env.VERCEL_ENV = "preview";
const { config } = await import("../vercel.mjs");

assert.equal(config.cleanUrls, true);
assert.equal(config.trailingSlash, false);
assert.deepEqual(config.rewrites, [
  {
    source: "/datacenter-3d",
    destination: "/"
  },
  {
    source:
      "/card/:slug([23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz]{6})",
    destination: "https://dandancard-public-production.vercel.app/card/:slug"
  }
]);
assert.deepEqual(config.headers, [
  {
    source: "/(.*)",
    headers: [
      {
        key: "X-Robots-Tag",
        value: "noindex, nofollow"
      }
    ]
  }
]);

const slugAlphabet =
  /^[23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz]{6}$/;
const publicCardPath =
  /^\/card\/([23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz]{6})$/;

for (const slug of ["Ab3Kp9", "Cd4Mn8", "zzzzzz", "222222"]) {
  assert.match(slug, slugAlphabet);
  assert.match(`/card/${slug}`, publicCardPath);
}

for (const nonSlug of [
  "",
  "Ab3Kp",
  "Ab3Kp90",
  "datacenter-3d",
  "card",
  "privacy",
  "Ab3Kp0",
  "Ab3KpO",
  "Ab3KpI",
  "Ab3Kpl",
  "Ab3Kp_"
]) {
  assert.doesNotMatch(nonSlug, slugAlphabet);
}

for (const nonRoute of [
  "/Ab3Kp9",
  "/card/Ab3Kp0",
  "/card/privacy",
  "/card/Ab3Kp90",
  "/not-a-slug"
]) {
  assert.doesNotMatch(nonRoute, publicCardPath);
}

console.log("Apex public-card rewrite smoke test passed.");
