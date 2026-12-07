/**
 * Reusable WhatsApp Message Generator for M A ENTERPRISES
 * Single source of truth for all WhatsApp enquiry links across the website.
 * Official Contact & WhatsApp Number: 8800984286 (wa.me/918800984286)
 */

export interface WhatsAppEnquiryParams {
  department: 'Plumbing' | 'Civil' | string;
  serviceName: string;
  section?: string | null;
  category?: string | null;
  price?: string | number | null;
  unit?: string | null;
  details?: string | null;
  location?: string | null;
  customRequirement?: string | null;
}

export const OFFICIAL_PHONE = '8800984286';
export const OFFICIAL_WHATSAPP_NUMBER = '918800984286';
export const CALLING_LINK = `tel:${OFFICIAL_PHONE}`;
export const BASE_WHATSAPP_URL = `https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}`;

/**
 * Builds the official, beautifully formatted WhatsApp enquiry message.
 * Strict Rules:
 * - Do not display "M A ENTERPRISES" anywhere in the message (no greetings, headings, or business lines).
 * - Do not include customer name.
 * - Include exact selected service and department.
 * - Include actual price only if available.
 * - Include location only if provided.
 * - Use relevant emojis and WhatsApp bold formatting.
 */
export function buildWhatsAppMessage(params: WhatsAppEnquiryParams): string {
  const department = params.department || 'Plumbing';
  const serviceName = params.serviceName || 'General Enquiry';

  const lines: string[] = [];

  if (params.section && params.section.trim()) {
    lines.push(`✨ *Inquiry Section:* ${params.section.trim()}`);
  }

  lines.push(`🔧 *Department:* ${department}`);

  if (params.category && params.category.trim()) {
    lines.push(`🏷️ *Category:* ${params.category.trim()}`);
  }

  lines.push(`🛠️ *Selected Service:* ${serviceName}`);

  if (params.price !== undefined && params.price !== null) {
    const rawPrice = String(params.price).trim();
    if (rawPrice && rawPrice !== 'undefined' && rawPrice !== 'null' && rawPrice !== '0') {
      const formattedPrice = typeof params.price === 'number'
        ? `₹${params.price.toLocaleString('en-IN')}`
        : rawPrice;
      const unitSuffix = params.unit && params.unit.trim() ? ` (${params.unit.trim()})` : '';
      lines.push(`💰 *Starting Rate:* ${formattedPrice}${unitSuffix}`);
    }
  }

  if (params.details && params.details.trim()) {
    lines.push(`📋 *Scope / Details:* ${params.details.trim()}`);
  }

  if (params.location) {
    const cleanLocation = params.location.trim();
    if (cleanLocation && cleanLocation !== 'undefined' && cleanLocation !== 'null') {
      lines.push(`📍 *Service Location:* ${cleanLocation}`);
    }
  }

  const detailsBlock = lines.join('\n');

  const requirementText = params.customRequirement && params.customRequirement.trim()
    ? params.customRequirement.trim()
    : 'Please share availability, technician visit details, and itemized quotation.';

  return `👋 *Hello!*

${detailsBlock}

💬 *Requirement:*
${requirementText}

📞 *Direct Helpline:* ${OFFICIAL_PHONE}
🙏 *Thank you!*`;
}

/**
 * Returns the complete `https://wa.me/918800984286?text=...` URL
 */
export function getWhatsAppEnquiryUrl(params: WhatsAppEnquiryParams): string {
  const message = buildWhatsAppMessage(params);
  return `${BASE_WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
