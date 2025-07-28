const fetch = require("node-fetch");

const handler = async (msg, { conn, args }) => {
  const chatId = msg.key.remoteJid;
  const senderId = msg.key.participant || msg.key.remoteJid;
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

    let api = `https://api.neoxr.eu/api/facebook?url=${encodeURIComponent(args[0])}&apikey=rusellxyz`;
    let res = await fetch(api);
    let json = await res.json();

    if (!json.status || !json.data?.url) {
      await conn.sendMessage(chatId, {
        text: "⚠️ No se pudo obtener el video. Verifica que el enlace sea público."
      }, { quoted: msg });
      return;
    }

    let infoMsg = `
┏━━━━━━━━━━━━━━━━━⬣
┃  📥  DESCARGADO DE FACEBOOK
┣━━━━━━━━━━━━━━━━━⬣
┃ 🎞️ Calidad: ${json.data.quality || "Desconocida"}
┃ 🔗 Enlace: ${args[0]}
┗━━━━━━━━━━━━━━━━━⬣
`.trim();

    await conn.sendMessage(chatId, {
      video: { url: json.data.url },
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