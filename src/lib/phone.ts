/** Normalise Indian/international phone strings without losing their digits. */
export function digitsOnly(value: string | null | undefined): string {
  return (value ?? "").replace(/\D/g, "");
}

/** Compare phone numbers by their final ten digits after punctuation/country-code removal. */
export function phoneNumbersMatch(registered: string | null | undefined, supplied: string | null | undefined): boolean {
  const registeredDigits = digitsOnly(registered);
  const suppliedDigits = digitsOnly(supplied);
  return registeredDigits.length >= 10 && suppliedDigits.length >= 10 &&
    registeredDigits.slice(-10) === suppliedDigits.slice(-10);
}
