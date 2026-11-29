export async function onRequest() {
  const lua = `
local PlaceId = game.PlaceId

-- MALAM SAMA OPAH / NIGHT WITH OPAH
if PlaceId == 91246277860636 then
  return loadstring(game:HttpGet("https://api.jnkie.com/api/v1/luascripts/public/e74b8d48af6f3a507d0eee79d14ab5b6959bd8693633f90357062998be6f9c9b/download"))()
end

-- BLADE BALL
if PlaceId == 13772394625 then
  return loadstring(game:HttpGet("https://api.jnkie.com/api/v1/luascripts/public/d51b3c78c20074596be281a841ac1a225bff94668b0ab65d26f0898c4b5bbfc1/download"))()
end

-- Kalo bukan 2 game itu
game:GetService("StarterGui"):SetCore("SendNotification", {
  Title = "PEGASUS HUB",
  Text = "Game ini belum support. Cuma buat Malam Sama Opah & Blade Ball.",
  Duration = 5
})
`;

  return new Response(lua, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "no-cache, no-store, must-revalidate"
    }
  });
}
