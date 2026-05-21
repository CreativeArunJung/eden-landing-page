import { NextResponse } from "next/server";
import { appendOrderToSheet } from "@/lib/googleSheets";
import { sendBusinessOrderEmail, sendCustomerOrderEmail } from "@/lib/email";
import { orderSchema, type OrderRecord } from "@/lib/orderSchema";

export const runtime = "nodejs";

function flattenErrors(error: unknown) {
  if (!error || typeof error !== "object" || !("flatten" in error)) return {};
  const flattened = (error as { flatten: () => { fieldErrors: Record<string, string[]> } }).flatten();
  return Object.fromEntries(Object.entries(flattened.fieldErrors).map(([key, value]) => [key, value?.[0] || "Invalid value"]));
}

function createOrderId() {
  const date = new Date();
  const stamp = date.toISOString().replace(/[-:TZ.]/g, "").slice(0, 14);
  const random = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `EQ6-${stamp}-${random}`;
}

function getAllowedOrigins(request: Request) {
  const host = request.headers.get("host");
  return new Set(
    [
      process.env.FRONTEND_URL,
      process.env.NEXT_PUBLIC_SITE_URL,
      host ? `https://${host}` : "",
      host ? `http://${host}` : ""
    ].filter(Boolean)
  );
}

export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin");
    const allowedOrigins = getAllowedOrigins(request);
    if (origin && allowedOrigins.size > 0 && !allowedOrigins.has(origin)) {
      return NextResponse.json({ success: false, message: "Request origin is not allowed." }, { status: 403 });
    }

    const body = await request.json();
    const parsed = orderSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please correct the highlighted fields.",
          errors: flattenErrors(parsed.error)
        },
        { status: 400 }
      );
    }

    const now = new Date();
    const order: OrderRecord = {
      ...parsed.data,
      orderId: createOrderId(),
      dateTime: now.toLocaleString("en-US", {
        timeZone: "Asia/Kathmandu",
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      }),
      paymentMethod: "Cash On Delivery",
      orderStatus: "New Order"
    };

    await appendOrderToSheet(order);
    await sendBusinessOrderEmail(order);
    await sendCustomerOrderEmail(order);

    return NextResponse.json({ success: true, orderId: order.orderId });
  } catch (error) {
    console.error("Order submission failed", error);
    const message = error instanceof Error ? error.message : "Order submission failed.";
    return NextResponse.json(
      {
        success: false,
        message
      },
      { status: 500 }
    );
  }
}
