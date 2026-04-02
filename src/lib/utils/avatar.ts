export function getInitials(name?: string | null): string {
  const normalized = String(name ?? "").trim();
  if (!normalized) return "U";

  return normalized
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("") || "U";
}

export function getNameAvatarUrl(name?: string | null, background = "1f2937", color = "ffffff") {
  const initials = getInitials(name) || "U";
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&background=${background}&color=${color}&size=128&bold=true`;
}
