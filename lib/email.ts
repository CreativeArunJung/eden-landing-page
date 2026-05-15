import nodemailer from "nodemailer";
import type { OrderRecord } from "./orderSchema";

function requiredEnv(name: string) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function money(value: number) {
  return `Rs. ${Number(value).toLocaleString("en-IN")}`;
}

function escapeHtml(value: string | number) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function transporter() {
  return nodemailer.createTransport({
    host: requiredEnv("SMTP_HOST"),
    port: Number(requiredEnv("SMTP_PORT")),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: requiredEnv("SMTP_USER"),
      pass: requiredEnv("SMTP_PASS")
    }
  });
}

function emailShell(title: string, body: string) {
  return `
  <div style="margin:0;padding:0;background:#fff8ed;font-family:Arial,Helvetica,sans-serif;color:#221d17;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#fff8ed;padding:28px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:#ffffff;border:1px solid #f1ddc2;border-radius:18px;overflow:hidden;">
            <tr>
              <td style="background:#221d17;padding:24px 28px;color:#ffffff;">
                <div style="font-size:14px;letter-spacing:1px;text-transform:uppercase;color:#fed7aa;">${escapeHtml(requiredEnv("BRAND_NAME"))}</div>
                <h1 style="margin:8px 0 0;font-size:26px;line-height:1.2;color:#ffffff;">${title}</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:28px;">
                ${body}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </div>`;
}

function detailRows(rows: Array<[string, string | number]>) {
  return rows
    .map(
      ([label, value]) => `
      <tr>
        <td style="padding:10px 0;color:#7a6a5d;font-size:14px;border-bottom:1px solid #f4eadc;">${label}</td>
        <td align="right" style="padding:10px 0;color:#221d17;font-size:14px;font-weight:700;border-bottom:1px solid #f4eadc;">${escapeHtml(value)}</td>
      </tr>`
    )
    .join("");
}

export async function sendBusinessOrderEmail(order: OrderRecord) {
  const html = emailShell(
    `New product order received`,
    `
      <div style="display:inline-block;background:#fff3e7;color:#c2410c;border-radius:999px;padding:8px 12px;font-weight:700;font-size:13px;">New Order</div>
      <p style="font-size:16px;line-height:1.6;margin:18px 0;color:#4b4036;">A new Cash On Delivery order has been submitted. Please call the customer soon to confirm this order.</p>
      <div style="background:#fff8ed;border:1px solid #fed7aa;border-radius:14px;padding:16px;margin:18px 0;color:#7c2d12;font-weight:700;">Please call the customer soon to confirm this order.</div>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
        ${detailRows([
          ["Order ID", order.orderId],
          ["Date & Time", order.dateTime],
          ["Customer Name", order.customerName],
          ["Phone Number", order.phone],
          ["Email Address", order.email],
          ["Exact Location", order.location],
          ["Product Name", order.productName],
          ["Quantity", order.quantity],
          ["Price Per Piece", money(order.pricePerPiece)],
          ["Total Price", money(order.totalPrice)],
          ["Payment Method", order.paymentMethod],
          ["Order Status", order.orderStatus]
        ])}
      </table>
    `
  );

  await transporter().sendMail({
    from: requiredEnv("EMAIL_FROM"),
    replyTo: order.email,
    to: requiredEnv("BUSINESS_EMAIL"),
    subject: `New Product Order Received - ${order.orderId}`,
    html
  });
}

export async function sendCustomerOrderEmail(order: OrderRecord) {
  const brand = requiredEnv("BRAND_NAME");
  const html = emailShell(
    `Thank you for your order`,
    `
      <p style="font-size:16px;line-height:1.6;margin:0 0 14px;color:#4b4036;">Hi ${escapeHtml(order.customerName)},</p>
      <p style="font-size:16px;line-height:1.6;margin:0 0 18px;color:#4b4036;">Thank you for your order. We have received your order successfully.</p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
        ${detailRows([
          ["Order ID", order.orderId],
          ["Product", order.productName],
          ["Quantity", order.quantity],
          ["Total Price", money(order.totalPrice)],
          ["Payment Method", order.paymentMethod]
        ])}
      </table>
      <div style="background:#fff8ed;border:1px solid #fed7aa;border-radius:14px;padding:16px;margin:22px 0;color:#7c2d12;">Our sales representative will call you soon to confirm your order.</div>
      <p style="font-size:15px;line-height:1.6;margin:0;color:#4b4036;">For support, reply to this email: <strong>${escapeHtml(requiredEnv("EMAIL_FROM"))}</strong></p>
      <p style="font-size:15px;line-height:1.6;margin:18px 0 0;color:#4b4036;">Thank you,<br />${escapeHtml(brand)}</p>
    `
  );

  await transporter().sendMail({
    from: requiredEnv("EMAIL_FROM"),
    replyTo: requiredEnv("EMAIL_FROM"),
    to: order.email,
    subject: `Your Order Has Been Received - ${brand}`,
    html
  });
}
