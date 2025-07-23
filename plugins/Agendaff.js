const fetch = require("node-fetch");

const handler = async (msg, { conn }) => {
  const chatId = msg.key.remoteJid;

  try {
    // Reacción inicial
    await conn.sendMessage(chatId, { react: { text: "📅", key: msg.key } });

    // Imagen de portada para la agenda semanal
    const imgUrl = 'https://cdn.russellxz.click/129907be.jpeg';

    // fkontak con vCard de Unlimited

    // Texto de presentación de la agenda semanal
    const texto = `» 📆 \`𝗔𝗚𝗘𝗡𝗗𝗔 𝗦𝗘𝗠𝗔𝗡𝗔𝗟 𝗙𝗥𝗘𝗘 𝗙𝗜𝗥𝗘\`
`;

    await conn.sendMessage(chatId, {
      image: { url: imgUrl },
      caption: texto
    }, { quoted: fkontak });

  } catch (err) {
    console.error("❌ Error en .agendaff:", err);
    await conn.sendMessage(chatId, {
      text: "❌ No se pudo mostrar la agenda semanal."
    }, { quoted: msg });
  }
};

handler.command = ['agendaff', 'agendaffreefire'];
module.exports = handler;