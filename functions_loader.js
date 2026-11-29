export async function onRequest(context) {
  // Ambil script asli lu dari GitHub
  const res = await fetch("https://raw.githubusercontent.com/rexxmbutt-lang/pegasus-hub/refs/heads/main/pegasus.lua", {
    headers: { "User-Agent": "Pegasus-Hub-Loader" }
  });

  if (!res.ok) {
    return new Response('-- Pegasus Hub: failed to load script', {
      status: 500,
      headers: { "Content-Type": "text/plain" }
    });
  }

  const lua = await res.text();

  return new Response(lua, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "no-cache, no-store, must-revalidate"
    }
  });
}