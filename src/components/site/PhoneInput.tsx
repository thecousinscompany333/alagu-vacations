"use client";

import type { InputHTMLAttributes } from "react";
import { PHONE_PATTERN, mobileDigits } from "@/lib/phone";

/** Phone number input that only accepts 10 digits. Pasted "+91 98765 43210" becomes "9876543210". */
export function PhoneInput({
  defaultValue,
  ...props
}: Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "inputMode" | "pattern" | "maxLength" | "defaultValue" | "onInput"> & {
  defaultValue?: string | null;
}) {
  return (
    <input
      type="tel"
      inputMode="numeric"
      autoComplete="tel-national"
      placeholder="10-digit mobile"
      title="10-digit mobile number, numbers only"
      {...props}
      pattern={PHONE_PATTERN}
      maxLength={10}
      defaultValue={mobileDigits(defaultValue)}
      onInput={(ev) => {
        ev.currentTarget.value = mobileDigits(ev.currentTarget.value);
      }}
    />
  );
}
