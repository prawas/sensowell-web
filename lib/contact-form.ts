// Opens the contact form in the navbar menu, from anywhere on the site.
// It sends a signal, and components/layout/Navbar.tsx listens for it.
export const OPEN_CONTACT_EVENT = "open-contact-form";

export function openContactForm() {
  window.dispatchEvent(new Event(OPEN_CONTACT_EVENT));
}
