export function contact(phone = "", email = "") {
  const message = encodeURIComponent(
    "Olá, Studio Thay Silva! Gostaria de solicitar um orçamento para uma reforma na minha empresa.",
  );
  if (phone) {
    if (!/^55[1-9]\d\d{8,9}$/.test(phone))
      throw Error(
        "Revise STUDIO_WHATSAPP. Use 55, DDD e número, apenas dígitos.",
      );
    return {
      url: "https://wa.me/" + phone + "?text=" + message,
      label: "Atendimento pelo WhatsApp",
      channel: "WhatsApp",
    };
  }
  if (!/^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(email))
    throw Error(
      "Configure STUDIO_WHATSAPP ou STUDIO_EMAIL em .env.local com o contato autorizado.",
    );
  return {
    url:
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent("Solicitação de orçamento") +
      "&body=" +
      message,
    label: "Atendimento por e-mail",
    channel: email,
  };
}
