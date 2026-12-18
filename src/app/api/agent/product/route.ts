import { NextRequest, NextResponse } from "next/server";
import { getProducts } from "@/lib/api/store";
import { absoluteUrl, productImageUrl } from "@/lib/seo";

function getCorsHeaders(req: NextRequest) {
  const origin = req.headers.get("origin") || "";
  const allowed = new Set(
    [
      "https://powerlinedevices.com",
      "https://www.powerlinedevices.com",
      "https://serverembassy.com",
      "https://www.serverembassy.com",
      process.env.AI_STUDIO_ORIGIN?.replace(/\/$/, "").toLowerCase(),
    ].filter(Boolean)
  );

  const clean = origin.replace(/\/$/, "").toLowerCase();
  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, x-api-key",
  };
  if (allowed.has(clean)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }
  return headers;
}

function checkAuth(req: NextRequest): boolean {
  const expectedKey = process.env.AGENT_STUDIO_API_KEY;
  if (!expectedKey || expectedKey.trim().length < 16) {
    return false;
  }
  const apiKey = req.headers.get("x-api-key");
  const authHeader = req.headers.get("authorization");

  if (apiKey && apiKey === expectedKey) {
    return true;
  }
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.slice(7).trim();
    if (token === expectedKey) {
      return true;
    }
  }
  return false;
}

export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, { status: 204, headers: getCorsHeaders(req) });
}

export async function GET(req: NextRequest) {
  const corsHeaders = getCorsHeaders(req);

  // 1. Authenticate Request
  if (!checkAuth(req)) {
    return NextResponse.json(
      {
        success: false,
        message: "Unauthorized: Invalid or missing API key. Provide 'x-api-key' or 'Authorization: Bearer <token>' header.",
      },
      { status: 401, headers: corsHeaders }
    );
  }

  const { searchParams } = new URL(req.url);
  const rawQuery = searchParams.get("query")?.trim();

  if (!rawQuery) {
    return NextResponse.json({ success: false, message: "Not found" }, { status: 404, headers: corsHeaders });
  }

  const cleanQuery = rawQuery.slice(0, 80);
  const limit = Math.min(3, Math.max(1, Number(searchParams.get("limit")) || 1));

  try {
    const res = await Promise.race([
      getProducts({ q: cleanQuery, limit }),
      new Promise<null>((r) => setTimeout(() => r(null), 2500)),
    ]);

    if (res && res.items && res.items.length > 0) {
      const items = res.items.slice(0, limit).map((it) => {
        const units = Number(it.stock ?? 0);
        const priceNum = Number(it.price) || 0;
        return {
          sku: it.sku || `ITEM-${it.id.slice(-4).toUpperCase()}`,
          name: it.title,
          // No price in the catalog means "ask for a quote", never $0.00.
          price: priceNum > 0 ? `$${priceNum.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "Price on request",
          inStock: units > 0,
          unitsAvailable: units,
          specs: [it.condition, it.brand?.name, it.warranty && `Warranty: ${it.warranty}`].filter(Boolean).join(" | "),
          dispatchTime: units > 0 ? "Ships within 1–2 business days" : "Contact sales for lead time",
          image: productImageUrl(it),
          url: absoluteUrl(`/product/${it.slug}`),
        };
      });
      // `data` is the best match; `items` adds the runners-up when a limit was given.
      return NextResponse.json({ success: true, found: true, data: items[0], items }, { status: 200, headers: corsHeaders });
    }
  } catch {
    // Return 404 on failure
  }

  return NextResponse.json({ success: false, message: "Not found" }, { status: 404, headers: corsHeaders });
}
