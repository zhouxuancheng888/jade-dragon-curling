// Jade Dragon Curling - entry point
// The full game is a single self-contained page at game/index.html.
// Run with Node.js: node main.ts  (then open http://localhost:3000)
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(here, "game", "index.html"), "utf8");
const port = Number(process.env.PORT ?? 3000);

createServer((_req, res) => {
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(html);
}).listen(port, () => {
  console.log(`Jade Dragon Curling at http://localhost:${port}`);
});
