import { z } from "zod";

export const orderSchema = z.object({
  customerName: z.string().min(1, "Full name is required"),
  phone: z.string().min(1, "Phone number is required"),
  email: z.string().email("Enter a valid email address"),
  location: z.string().min(1, "Exact location is required"),
  productName: z.string().min(1, "Product name is required"),
  quantity: z.coerce.number().int().min(1, "Quantity must be at least 1"),
  pricePerPiece: z.coerce.number().positive("Price per piece must be valid"),
  deliveryFee: z.coerce.number().min(0, "Delivery fee must be valid"),
  totalPrice: z.coerce.number().positive("Total price must be valid"),
  notes: z.string().optional().default("")
});

export type OrderInput = z.infer<typeof orderSchema>;

export type OrderRecord = OrderInput & {
  orderId: string;
  dateTime: string;
  paymentMethod: "Cash On Delivery";
  orderStatus: "New Order";
};
