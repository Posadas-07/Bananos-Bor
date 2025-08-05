const handler = async (msg, { conn }) => {
  const chatId = msg.key.remoteJid;
  const pref = global.prefixes?.[0] || ".";

  // Reacción única al usar el comando
  await conn.sendMessage(chatId, {
    react: { text: "✨", key: msg.key }
  });

  const caption = `╭━─━──────━─━╮
╰╮ » MENU DE JUEGOS 
╭━─━──────━─━╯ 

╔══『 𝐌𝐈𝐍𝐈 𝐉𝐔𝐄𝐆𝐎𝐒 』══╗
║
║╰┈➤ 🔪 .ᴍᴀᴛᴀʀ
║╰┈➤ 💍 .ᴄᴀsᴀʀ
║╰┈➤ 💔 .ᴅɪᴠᴏʀᴄɪᴀʀ 
║╰┈➤ 💋 .ʙᴇsᴀʀ
║╰┈➤ 🤵🏻‍♂️ .ᴍɪɴᴏᴠɪᴏ
║╰┈➤ 👰🏻‍♀️ .ᴍɪɴᴏᴠɪᴀ
║╰┈➤ ❣️ .ᴘɪʀᴏᴘᴏ
║╰┈➤ 💌 .ᴘᴏᴇᴍᴀs
║╰┈➤ 🥰 .ᴠᴇʀsᴏ
║╰┈➤ 😍 .ᴀᴍᴏʀ
║╰┈➤ 🥹 .sʜɪᴘ
║╰┈➤ 🫣 .ᴠᴇʀᴅᴀᴅ
║╰┈➤ 🫢 .ʀᴇᴛᴏ
║╰┈➤ 🪼 .ᴍᴀɴᴄᴏ
║╰┈➤ 🍄‍🟫 .ᴍᴀɴᴄᴀ
║╰┈➤ 🇵🇪 .ᴘᴇʀᴜᴀɴᴀ
║╰┈➤ 🇵🇪 .ᴘᴇʀᴜᴀɴᴏ

║╰┈➤ 🪭 .ᴘᴇʀsᴏɴᴀʟɪᴅᴀᴅ
║╰┈➤ 🚪 .sɪᴍᴜʟᴀʀʙɪᴇɴᴠᴇɴɪᴅᴀ 
║╰┈➤ 🔚 .sɪᴍᴜʟᴀʀsᴀʟɪᴅᴀ
║╰┈➤ 🔮 .ᴀᴅɪᴠɪɴᴀɴᴢᴀ 
║╰┈➤ 🤡 .ᴄʜɪsᴛᴇs
║╰┈➤ 😱 .ᴘᴜᴛᴀ
║╰┈➤ 😈 .ᴘᴜᴛᴏ
║╰┈➤ 🔥 .ᴘᴀᴊᴇʀᴀ
║╰┈➤ 🥵 .ᴘᴀᴊᴇʀᴏ
║╰┈➤ 🤮 .ғᴇᴀ
║╰┈➤ 🤧 .ғᴇᴏ
║╰┈➤ 🤷🏿‍♀️ .ɴᴇɢʀᴀ
║╰┈➤ 🤷🏿‍♂️ .ɴᴇɢʀᴏ
║╰┈➤ 🏳‍🌈 .ɢᴀʏ
╚═══════•●•═══════╝
`.trim();

  await conn.sendMessage(chatId, {
  video: { url: 'https://cdn.russellxz.click/3ddde6b5.mp4' },
  gifPlayback: true,
  caption
}, { quoted: msg });
};

handler.command = ['menujuegos', 'juegos'];
handler.help = ['menugrupo'];
handler.tags = ['menu'];

module.exports = handler;