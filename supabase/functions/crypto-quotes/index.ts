

// Deploy with: supabase functions deploy crypto-quotes
// Set secret: supabase secrets set CMC_API_KEY=your_key
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405, headers: cors });
  try {
    const { symbols = [], currency = "USD" } = await req.json();
    if (!Array.isArray(symbols) || symbols.length === 0 || symbols.length > 100) {
      return new Response(JSON.stringify({ error: "Provide 1–100 symbols" }), { status: 400, headers: { ...cors, "Content-Type": "application/json" } });
    }
    const key = Deno.env.get("CMC_API_KEY");
    if (!key) throw new Error("CMC_API_KEY secret is not configured");
    const url = new URL("https://pro-api.coinmarketcap.com/v1/cryptocurrency/quotes/latest");
    url.searchParams.set("symbol", [...new Set(symbols.map((s: string) => String(s).toUpperCase()))].join(","));
    url.searchParams.set("convert", String(currency));
    const r = await fetch(url, { headers: { "X-CMC_PRO_API_KEY": key, "Accept": "application/json" } });
    const body = await r.json();
    if (!r.ok) return new Response(JSON.stringify({ error: body?.status?.error_message || "CoinMarketCap request failed" }), { status: r.status, headers: { ...cors, "Content-Type": "application/json" } });
    const data: Record<string, number> = {};
    for (const [symbol, item] of Object.entries(body.data || {})) {
      const row: any = Array.isArray(item) ? item[0] : item;
      const price = row?.quote?.[currency]?.price;
      if (typeof price === "number") data[symbol] = price;
    }
    return new Response(JSON.stringify({ data, last_updated: new Date().toISOString() }), { headers: { ...cors, "Content-Type": "application/json" } });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 500, headers: { ...cors, "Content-Type": "application/json" } });
  }
});
