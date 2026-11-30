import { z } from "zod";

/**
 * One rule for every phone number field: digits only, exactly 10, starting with 6, 7, 8 or 9.
 * No letters, spaces, +91 or extra digits. Used in the browser (PhoneInput) and on the server (zod).
 */
export const PHONE_PATTERN = "[6-9][0-9]{9}";

/** Keeps a phone field to digits only, at most 10. A pasted or autofilled "+91 98765 43210" becomes "9876543210". */
export function mobileDigits(raw: string | null | undefined): string {
  const digits = (raw ?? "").replace(/\D/g, "");
  return (digits.length > 10 ? digits.replace(/^(91|0)(?=\d{10}$)/, "") : digits).slice(0, 10);
}

/** Required 10-digit mobile number. */
export const mobileSchema = z
  .string()
  .trim()
  .regex(/^\d+$/, "Use numbers only")
  .regex(/^\d{10}$/, "Enter exactly 10 digits")
  .regex(/^[6-9]/, "Enter a valid Indian mobile number (starts with 6, 7, 8 or 9)");

/** Optional 10-digit mobile number: empty becomes null, anything else must pass the same rule. */
export const optionalMobileSchema = z
  .string()
  .trim()
  .transform((v) => v || null)
  .pipe(mobileSchema.nullable());
