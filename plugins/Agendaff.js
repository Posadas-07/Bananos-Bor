const fetch = require("node-fetch");

const handler = async (msg, { conn }) => {
  const chatId = msg.key.remoteJid;

  try {
    // Reacción inicial
    await conn.sendMessage(chatId, { react: { text: "📅", key: msg.key } });

    // Imagen de portada para la agenda semanal
    const imgUrl = 'https://cdn.russellxz.click/060c7aa1.jpeg';

    // Enviar solo la imagen, sin caption ni vCard
    await conn.sendMessage(chatId, {
      image: { url: imgUrl }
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