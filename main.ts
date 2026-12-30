// Jade Dragon Curling - entry point
// The full game is a single self-contained page at game/index.html.
const html = await Deno.readTextFile(new URL("./game/index.html", import.meta.url));

Deno.serve(() =>
  new Response(html, {
    headers: { "content-type": "text/html; charset=utf-8" },
  })
);

export default html;
