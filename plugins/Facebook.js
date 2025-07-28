const { igdl } = require('ruhend-scraper');

const handler = async (msg, { conn, args }) => {
  const chatId = msg.key.remoteJid;
  const senderId = msg.key.participant || msg.key.remoteJid;
  const senderClean = senderId.replace(/[^0-9]/g, "");
  const isGroup = chatId.endsWith("@g.us");

  if (!isGroup) {
    await conn.sendMessage(chatId, {
      text: "❌ Este comando solo puede usarse en grupos."
    }, { quoted: msg });
    return;
  }

  if (!args[0]) {
    await conn.sendMessage(chatId, {
      text: "📎 Por favor, ingresa un enlace de Facebook válido."
    }, { quoted: msg });
    return;
  }

  try {
    await conn.sendMessage(chatId, {
      react: { text: "⏳", key: msg.key }
    });

    const res = await igdl(args[0]);

    if (!res || !res.data || res.data.length === 0) {
      await conn.sendMessage(chatId, {
        text: "⚠️ No se encontraron resultados para el enlace proporcionado."
      }, { quoted: msg });
      return;
    }

    const data = res.data.find(i => i.resolution === "720p (HD)") || res.data.find(i => i.resolution === "360p (SD)");

    if (!data || !data.url) {
      await conn.sendMessage(chatId, {
        text: "📉 No se encontró una resolución compatible."
      }, { quoted: msg });
      return;
    }

    const videoUrl = data.url;

    const infoMsg = `
┏━━━━━━━━━━━━━━━━━⬣
┃  📥  DESCARGADO DE FACEBOOK
┣━━━━━━━━━━━━━━━━━⬣
┃ 🎞️ Resolución: ${data.resolution}
┃ 🔗 Enlace: ${args[0]}
┗━━━━━━━━━━━━━━━━━⬣
`.trim();

    await conn.sendMessage(chatId, {
      video: { url: videoUrl },
      caption: infoMsg,
      fileName: "facebook.mp4",
      mimetype: "video/mp4"
    }, { quoted: msg });

    await conn.sendMessage(chatId, {
      react: { text: "✅", key: msg.key }
    });

  } catch (e) {
    console.error(e);
    await conn.sendMessage(chatId, {
      text: "🚫 Error al procesar el enlace. Asegúrate de que sea válido y vuelve a intentarlo."
    }, { quoted: msg });

    await conn.sendMessage(chatId, {
      react: { text: "❌", key: msg.key }
    });
  }
};

handler.command = ["facebook", "fb2"];
module.exports = handler;