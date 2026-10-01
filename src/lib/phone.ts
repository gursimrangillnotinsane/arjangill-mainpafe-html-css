/**
 * Keeps an Indian mobile number to its 10 significant digits.
 * Strips spaces, dashes, a +91 country code or a leading trunk 0.
 */
export function normalizePhoneInput(value: string) {
  let digits = value.replace(/\D/g, "");
  if (digits.length > 10 && digits.startsWith("91")) {
    digits = digits.slice(2);
  } else if (digits.length > 10 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return digits.slice(0, 10);
}

export function isValidPhone(value: string) {
  return normalizePhoneInput(value).length === 10;
}

export function whatsappLink(phoneRaw: string, text: string) {
  const number = phoneRaw.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
