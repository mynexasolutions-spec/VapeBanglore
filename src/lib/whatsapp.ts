import { SITE_CONFIG } from "@/lib/site-config";

interface WhatsAppOrderParams {
  productName: string;
  variantName?: string | null;
  quantity: number;
  price: number;
}

export function buildWhatsAppOrderLink({
  productName,
  variantName,
  quantity,
  price,
}: WhatsAppOrderParams): string {
  const lines = [
    "Hi, I'd like to order:",
    `Product: ${productName}`,
    variantName ? `Variant: ${variantName}` : null,
    `Quantity: ${quantity}`,
    `Price: ₹${price.toFixed(0)} each`,
    `Total: ₹${(price * quantity).toFixed(0)}`,
  ].filter(Boolean);

  return buildWhatsAppGenericLink(lines.join("\n"));
}

export function buildWhatsAppGenericLink(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
