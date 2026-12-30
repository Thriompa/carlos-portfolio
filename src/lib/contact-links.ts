const carlosEmail = "carlos1010.peter@gmail.com";

export const GMAIL_COMPOSE_URL =
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(carlosEmail)}&su=${encodeURIComponent("Hey Carlos!")}`;

export const WHATSAPP_CHAT_URL =
  `https://wa.me/971566224478?text=${encodeURIComponent("Hey Carlos!")}`;
