import { cafeConfig } from "@/data/cafe";

export function getCleanWhatsAppNumber(rawNumber: string = cafeConfig.whatsapp): string {
  return rawNumber.replace(/\D/g, "");
}

export function createWhatsAppUrl(message: string, number: string = cafeConfig.whatsapp): string {
  const cleanNumber = getCleanWhatsAppNumber(number);
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encodedText}`;
}

export function createGeneralWhatsAppLink(): string {
  const msg = `Hi, I found ${cafeConfig.name} online and would like to know more about your menu and table availability today.`;
  return createWhatsAppUrl(msg);
}

export function createOrderWhatsAppLink(itemName?: string, price?: number): string {
  if (itemName && price !== undefined) {
    const msg = `Hi, I would like to place an order from ${cafeConfig.name}:\n\n• ${itemName} — ₹${price}\n\nPlease confirm availability and preparation time.`;
    return createWhatsAppUrl(msg);
  }
  const msg = `Hi, I would like to place a takeaway order from ${cafeConfig.name}. Could you share the current specials?`;
  return createWhatsAppUrl(msg);
}

export function createReservationWhatsAppLink(details: {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  notes?: string;
}): string {
  const notesText = details.notes ? `\nSpecial Requests: ${details.notes}` : "";
  const msg = `Hi, I would like to enquire about a table reservation at ${cafeConfig.name}:\n\n` +
    `• Name: ${details.name}\n` +
    `• Phone: ${details.phone}\n` +
    `• Date: ${details.date}\n` +
    `• Time: ${details.time}\n` +
    `• Guests: ${details.guests}${notesText}\n\n` +
    `Please let me know if a table can be reserved. Thank you!`;
  return createWhatsAppUrl(msg);
}
