const fetch = require("node-fetch");

const handler = async (msg, { conn }) => {
  const chatId = msg.key.remoteJid;

  try {
    // Reacción inicial
    await conn.sendMessage(chatId, { react: { text: "📅", key: msg.key } });

    // Imagen de portada para la agenda semanal
    const imgUrl = 'https://www.instagram.com/p/DNQ6WMpzLns/?igsh=dWJmMjk1ODE4dHN5';

    // Texto de la agenda semanal
    const texto = `🔥 *¡Prepárate para una semana épica en Free Fire!*`;

    // Enviar imagen con pie de foto
    await conn.sendMessage(chatId, {
      image: { url: imgUrl },
      caption: texto
    }, { quoted: msg });

  } catch (err) {
    console.error("❌ Error en .agendaff:", err);
    await conn.sendMessage(chatId, {
      text: "❌ No se pudo mostrar la agenda semanal."
    }, { quoted: msg });
  }
};

handler.command = ['agendaff', 'agendaffreefire'];
module.exports = handler;