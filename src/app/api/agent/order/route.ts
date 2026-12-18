import { NextRequest, NextResponse } from "next/server";
import { storeApi } from "@/lib/api/config";
import { apiGet } from "@/lib/api/client";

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
  const rawOrderId = searchParams.get("orderId")?.trim();
  const rawVerify = (searchParams.get("emailOrPhone") || searchParams.get("email") || searchParams.get("phone"))?.trim().toLowerCase();

  if (!rawOrderId) {
    return NextResponse.json({ success: false, message: "Order ID parameter is required." }, { status: 400, headers: corsHeaders });
  }

  // Require verification to prevent order enumeration
  if (!rawVerify || rawVerify.length < 4) {
    return NextResponse.json(
      {
        success: false,
        message: "Customer email or phone verification is required to look up order status.",
      },
      { status: 400, headers: corsHeaders }
    );
  }

  const cleanId = rawOrderId.replace(/^#/, "").trim();
  if (!/^[A-Za-z0-9\-_]+$/.test(cleanId)) {
    return NextResponse.json({ success: false, message: "Invalid order ID format." }, { status: 400, headers: corsHeaders });
  }

  // 2. Query real backend order
  try {
    const receiptRes = await Promise.race([
      apiGet<any>(storeApi(`/orders/${encodeURIComponent(cleanId)}/receipt`)),
      new Promise<null>((r) => setTimeout(() => r(null), 800)),
    ]);

    if (!receiptRes || (!receiptRes.order && !receiptRes.orderNumber)) {
      return NextResponse.json({ success: false, message: "Not found" }, { status: 404, headers: corsHeaders });
    }

    const o = receiptRes.order || receiptRes;

    // Verify email or phone against database record
    const orderEmail = (o.customerEmail || o.email || "").toLowerCase().trim();
    const orderPhone = (o.customerPhone || o.shippingAddress?.phone || "").replace(/[^0-9]/g, "");
    const testDigits = rawVerify.replace(/[^0-9]/g, "");

    const emailMatches = orderEmail && rawVerify === orderEmail;
    const phoneMatches = testDigits.length >= 7 && orderPhone.endsWith(testDigits);

    if (!emailMatches && !phoneMatches) {
      return NextResponse.json({ success: false, message: "Not found" }, { status: 404, headers: corsHeaders });
    }

    // Real shipment details only: never invent fake tracking numbers or dates
    const shipment = o.shipments?.[0];
    const hasShipment = Boolean(shipment && shipment.trackingNumber);

    const rawStatus = (o.status || "processing").toLowerCase();
    let status = "Processing";
    if (rawStatus === "delivered") status = "Delivered";
    else if (rawStatus === "shipped") status = "Shipped";
    else if (rawStatus === "confirmed") status = "Confirmed";
    else if (rawStatus === "cancelled") status = "Cancelled";

    return NextResponse.json(
      {
        success: true,
        found: true,
        data: {
          orderId: o.orderNumber || cleanId,
          status: hasShipment ? "In Transit" : status,
          carrier: hasShipment ? (shipment.carrier || null) : null,
          trackingNumber: hasShipment ? (shipment.trackingNumber || null) : null,
          currentLocation: hasShipment ? (shipment.currentLocation || "In Transit") : "Not shipped yet",
          estimatedDelivery: hasShipment ? (shipment.estimatedDelivery || null) : null,
        },
      },
      { status: 200, headers: corsHeaders }
    );
  } catch {
    return NextResponse.json({ success: false, message: "Not found" }, { status: 404, headers: corsHeaders });
  }
}
