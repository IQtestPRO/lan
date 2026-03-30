import { createWhatsAppLink } from "@/lib/site-content";

export function FloatingWhatsApp() {
  return (
    <a
      className="floating-whatsapp"
      href={createWhatsAppLink("Olá! Gostaria de saber mais sobre os produtos Landerlan.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Fale conosco no WhatsApp"
    >
      WhatsApp
    </a>
  );
}
