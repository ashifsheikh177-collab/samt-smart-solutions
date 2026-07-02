/**
 * WhatsApp Business deep-link helper.
 * Number is read from NEXT_PUBLIC_WHATSAPP_NUMBER (E.164 without '+').
 */
const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917752988364";

export const WHATSAPP_MESSAGES = {
  consultation:
    "Hello SAMT Smart Solutions,\nI am looking for premium furniture for my project.\nPlease contact me.",
  catalogue:
    "Hello SAMT Smart Solutions,\nPlease share your latest furniture catalogue.",
  general:
    "Hello SAMT Smart Solutions,\nI'd like to know more about your furniture solutions.",
} as const;

export function getWhatsAppLink(
  message: keyof typeof WHATSAPP_MESSAGES | string
) {
  const text =
    message in WHATSAPP_MESSAGES
      ? WHATSAPP_MESSAGES[message as keyof typeof WHATSAPP_MESSAGES]
      : message;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
