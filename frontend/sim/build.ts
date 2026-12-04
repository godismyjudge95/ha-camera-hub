// Builds the simulator page's script: the card from src/ with a fake hass.
const result = await Bun.build({
  entrypoints: ["sim/harness.ts"],
  outdir: "../sim/static",
  naming: "harness.js",
  target: "browser",
  format: "esm",
  minify: false,
  sourcemap: "inline",
  define: { __CARD_VERSION__: JSON.stringify("sim") },
});
if (!result.success) {
  for (const log of result.logs) console.error(log);
  process.exit(1);
}
console.log("Built sim/static/harness.js");
