// Contact details and switches used across the site

export const CALENDAR_LINK = "https://calendar.app.google/bYcVwRcBoMguFNeNA";
export const EMAIL = "hello@edenlabs.app";
export const PHONE_DISPLAY = "+91 80739 53644";
export const PHONE_LINK = "tel:+918073953644";
export const LINKEDIN = "https://www.linkedin.com/company/eden-labs-co/";
export const LEGAL_NAME = "Edengen Labs LLP";
export const LLPIN = "ADE-3315";

/**
 * WhatsApp number for orders and questions, digits only with country code (for example 918073953644).
 * Empty: no WhatsApp buttons appear anywhere.
 */
export const WHATSAPP = "";

export const whatsappLink = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

/**
 * Where the order form is sent.
 * Empty: the form opens the customer's own email app with everything filled in.
 * Set to a form address (for example https://formspree.io/f/xxxx): the form posts straight to it.
 */
export const FORM_ENDPOINT = "";

export const ANALYTICS_ID = "G-3VZZ01CB1P";
