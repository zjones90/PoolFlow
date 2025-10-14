export function sendPortalEvent(type: "toast", message: string) {
  if (typeof window === "undefined") return;
  const event = new CustomEvent(`portal:${type}`, { detail: message });
  window.dispatchEvent(event);
}
