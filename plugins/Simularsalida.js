const { getBuffer } = require('../lib/functions'); // Asegúrate que esta función esté o usa fetch directamente

const handler = async (msg, { conn, args }) => {
  const chatId = msg.key.remoteJid;
  const senderID = msg.key.participant || msg.key.remoteJid;

  if (!chatId.endsWith("@g.us")) {
    return conn.sendMessage(chatId, {
      text: "❌ ᴇsᴛᴇ ᴄᴏᴍᴀɴᴅᴏ sᴏʟᴏ ꜰᴜɴᴄɪᴏɴᴀ ᴇɴ ɢʀᴜᴘᴏs."
    }, { quoted: msg });
  }

  const ctx = msg.message?.extendedTextMessage?.contextInfo;
  let targetID;

  if (ctx?.participant) {
    targetID = ctx.participant;
  } else if (args[0]) {
    const raw = args[0].replace(/[^0-9]/g, "");
    if (raw) targetID = `${raw}@s.whatsapp.net`;
  }

  if (!targetID) {
    return conn.sendMessage(chatId, {
      text: "📌 ᴍᴇɴᴄɪᴏɴᴀ ᴀ ᴀʟɢᴜɪᴇɴ ᴏ ʀᴇsᴘᴏɴᴅᴇ ᴀ sᴜ ᴍᴇɴsᴀᴊᴇ ᴘᴀʀᴀ sɪᴍᴜʟᴀʀ sᴜ sᴀʟɪᴅᴀ."
    }, { quoted: msg });
  }

  const targetNum = targetID.split("@")[0];

  let pp;
  try {
    pp = await conn.profilePictureUrl(targetID, "image");
  } catch {
    pp = "https://iili.io/J9zXQxg.jpg"; // Imagen predeterminada si no tiene foto
  }

  const texto = `👋 ᴇʟ ᴜsᴜᴀʀɪᴏ @${targetNum} ʜᴀ sᴀʟɪᴅᴏ ᴅᴇʟ ɢʀᴜᴘᴏ... ¡ᴀᴅɪᴏ́s!`;

  await conn.sendMessage(chatId, {
    image: { url: pp },
    caption: texto,
    mentions: [targetID]
  }, { quoted: msg });
};

handler.command = ["simularsalida"];
handler.group = true;
module.exports = handler;