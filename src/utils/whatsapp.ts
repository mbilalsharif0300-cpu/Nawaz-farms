import { CartItem, CustomerDetails, StoreSettings } from '../types';

export function formatCurrency(amount: number, currencySymbol: string = 'Rs'): string {
  return `${currencySymbol} ${amount.toLocaleString('en-US')}`;
}

export function buildWhatsAppLink(
  cart: CartItem[],
  customer: CustomerDetails,
  settings: StoreSettings,
  couponDiscount: number = 0
): { link: string; rawMessage: string; fullPhone: string } {
  const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');
  const countryCode = settings.phoneCountryCode.replace(/[^0-9]/g, '');
  const fullPhone = `${countryCode}${cleanPhone}`;

  const itemsSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = itemsSubtotal >= settings.minOrderForFreeDelivery || itemsSubtotal === 0 ? 0 : settings.deliveryFee;
  const grandTotal = Math.max(0, itemsSubtotal - couponDiscount + deliveryFee);

  const dateStr = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  let messageLines: string[] = [];

  messageLines.push(`🛒 *NEW ORDER - ${settings.storeName.toUpperCase()}*`);
  messageLines.push(`📅 Date: ${dateStr}`);
  messageLines.push(``);
  messageLines.push(`👤 *Customer Details:*`);
  messageLines.push(`• Name: ${customer.name || 'Valued Customer'}`);
  messageLines.push(`• Phone: ${customer.phone || 'N/A'}`);
  messageLines.push(`• Address: ${customer.address || 'Standard Delivery'}`);
  if (customer.landmark) {
    messageLines.push(`• Landmark: ${customer.landmark}`);
  }
  messageLines.push(`• Preferred Slot: ${customer.deliverySlot || 'Standard Delivery'}`);
  messageLines.push(`• Payment Method: ${customer.paymentMethod}`);
  if (customer.notes) {
    messageLines.push(`• Delivery Notes: ${customer.notes}`);
  }

  messageLines.push(``);
  messageLines.push(`📦 *Ordered Items:*`);
  
  cart.forEach((item, idx) => {
    const itemTotal = item.product.price * item.quantity;
    messageLines.push(
      `${idx + 1}. ${item.product.emoji} *${item.product.name}* x ${item.quantity} ${item.product.unit} = ${settings.currencySymbol} ${itemTotal}`
    );
  });

  messageLines.push(``);
  messageLines.push(`💰 *Payment Summary:*`);
  messageLines.push(`• Items Subtotal: ${settings.currencySymbol} ${itemsSubtotal}`);
  if (couponDiscount > 0) {
    messageLines.push(`• Discount: -${settings.currencySymbol} ${couponDiscount}`);
  }
  messageLines.push(
    `• Delivery Fee: ${deliveryFee === 0 ? 'FREE 🎉' : `${settings.currencySymbol} ${deliveryFee}`}`
  );
  messageLines.push(`---------------------------`);
  messageLines.push(`👉 *TOTAL AMOUNT: ${settings.currencySymbol} ${grandTotal}*`);
  messageLines.push(``);
  messageLines.push(`Please confirm my order and share estimated delivery time. Thank you! 🙏`);

  const rawMessage = messageLines.join('\n');
  const encodedText = encodeURIComponent(rawMessage);
  const link = `https://wa.me/${fullPhone}?text=${encodedText}`;

  return { link, rawMessage, fullPhone };
}
