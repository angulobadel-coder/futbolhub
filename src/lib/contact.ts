/** Número de WhatsApp comercial (formato internacional sin "+"). */
export const WHATSAPP_NUMBER = "573174857209";
export const whatsappLink = (text = "Hola, quiero conocer FútbolGestión") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
