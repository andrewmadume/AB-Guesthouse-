export function externalUrl(value: string) {
  try {
    const u = new URL(value);
    return u.protocol === "https:" ? u.href : null;
  } catch {
    return null;
  }
}
export function whatsappUrl(number: string) {
  const clean = number.replace(/[\s()+-]/g, "");
  return /^[1-9]\d{7,14}$/.test(clean)
    ? `https://wa.me/${clean}?text=${encodeURIComponent("Hello AB Guesthouse, I would like to enquire about your accommodation. Please provide me with more information.")}`
    : null;
}
