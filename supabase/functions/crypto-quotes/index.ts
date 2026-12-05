
// Deploy with: supabase functions deploy crypto-quotes
// Secret required: CMC_API_KEY

import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });

async function cmcRequest(url: URL, key: string) {
  const response = await fetch(url, {
    headers: {
      "X-CMC_PRO_API_KEY": key,
      Accept: "application/json",
    },
  });

  const body = await response.json();

  if (!response.ok) {
    throw new Error(
      body?.status?.error_message || "CoinMarketCap request failed",
    );
  }

  return body;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: cors });
  }

  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  try {
    const {
      action = "quotes",
      symbols = [],
      currency = "USD",
      limit = 50,
    } = await req.json();

    const selectedCurrency = String(currency).toUpperCase();

    if (!/^[A-Z]{2,10}$/.test(selectedCurrency)) {
      return json({ error: "Invalid currency" }, 400);
    }

    const key = Deno.env.get("CMC_API_KEY");

    if (!key) {
      throw new Error("CMC_API_KEY secret is not configured");
    }

    // MARKET: list the leading cryptocurrencies with prices and logos.
    if (action === "market") {
      const safeLimit = Math.min(
        100,
        Math.max(1, Number(limit) || 50),
      );

      const listingsUrl = new URL(
        "https://pro-api.coinmarketcap.com/v3/cryptocurrency/listings/latest",
      );

      listingsUrl.searchParams.set("start", "1");
      listingsUrl.searchParams.set("limit", String(safeLimit));
      listingsUrl.searchParams.set("convert", selectedCurrency);

      const listingsBody = await cmcRequest(listingsUrl, key);
      const coins = listingsBody?.data || [];

      if (!Array.isArray(coins) || coins.length === 0) {
        return json({
          data: [],
          last_updated: new Date().toISOString(),
        });
      }

      // Get logos using the unique CoinMarketCap IDs.
      const ids = coins
        .map((coin: any) => coin.id)
        .filter((id: number) => Number.isInteger(id));

      const infoUrl = new URL(
        "https://pro-api.coinmarketcap.com/v2/cryptocurrency/info",
      );

      infoUrl.searchParams.set("id", ids.join(","));
      infoUrl.searchParams.set("aux", "logo");

      const infoBody = await cmcRequest(infoUrl, key);
      const info = infoBody?.data || {};

      const data = coins.map((coin: any) => {
        const quoteList = Array.isArray(coin.quote)
          ? coin.quote
          : [];

        const quote =
          quoteList.find(
            (item: any) => item.symbol === selectedCurrency,
          ) || quoteList[0] || {};

        const metadata = info[String(coin.id)] || {};

        return {
          id: coin.id,
          name: coin.name,
          symbol: coin.symbol,
          slug: coin.slug,
          rank: coin.cmc_rank,
          price: quote.price ?? null,
          percent_change_24h:
            quote.percent_change_24h ?? null,
          market_cap: quote.market_cap ?? null,
          volume_24h: quote.volume_24h ?? null,
          logo: metadata.logo || null,
          last_updated:
            quote.last_updated || coin.last_updated || null,
        };
      });

      return json({
        data,
        last_updated: new Date().toISOString(),
      });
    }

    // QUOTES: keep the existing wallet price-update behavior.
    if (!Array.isArray(symbols) || symbols.length === 0 || symbols.length > 100) {
      return json({ error: "Provide 1–100 symbols" }, 400);
    }

    const cleanSymbols = [
      ...new Set(
        symbols.map((symbol: string) =>
          String(symbol).toUpperCase().trim()
        ).filter(Boolean),
      ),
    ];

    const quotesUrl = new URL(
      "https://pro-api.coinmarketcap.com/v1/cryptocurrency/quotes/latest",
    );

    quotesUrl.searchParams.set("symbol", cleanSymbols.join(","));
    quotesUrl.searchParams.set("convert", selectedCurrency);

    const quotesBody = await cmcRequest(quotesUrl, key);
    const data: Record<string, number> = {};

    for (const [symbol, item] of Object.entries(
      quotesBody.data || {},
    )) {
      const row: any = Array.isArray(item) ? item[0] : item;
      const price = row?.quote?.[selectedCurrency]?.price;

      if (typeof price === "number") {
        data[symbol] = price;
      }
    }

    return json({
      data,
      last_updated: new Date().toISOString(),
    });
  } catch (error) {
    return json({ error: String(error) }, 500);
  }
});
