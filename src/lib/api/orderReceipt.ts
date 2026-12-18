import { getApiUrl } from "@/lib/api/config";
import { generateSignedUrl } from "@/lib/signedUrl";

/** The API only shows an order to a caller with a short-lived signature. Server side only. */
export function orderReceiptUrl(orderNumber: string) {
  return (
    getApiUrl() +
    generateSignedUrl(`/api/orders/${encodeURIComponent(orderNumber)}/receipt`, {
      expiresInSeconds: 60,
      // The API's own SIGNED_URL_SECRET; the site signs its tracking links with a different one.
      secret: process.env.ORDER_API_SIGNING_SECRET,
      extraParams: { orderNumber },
    })
  );
}
