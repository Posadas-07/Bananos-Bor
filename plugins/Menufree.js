const handler = async (msg, { conn }) => {
  const chatId = msg.key.remoteJid;
  const prefix = global.prefix;

  try {
    // Reacción al comando
    await conn.sendMessage(chatId, { react: { text: "🎮", key: msg.key } });

    // Imagen del menú
    const imgUrl = 'https://cdn.russellxz.click/11448b09.jpeg';

    // Texto del menú rediseñado
    const texto = `🎮 𓆩 *BANANONS BOT MENU FF* 𓆪

🍉 𝐌𝐀𝐏𝐀𝐒 𝐃𝐄 𝐉𝐔𝐄𝐆𝐎  
📍 ➤ ${prefix}mapas

📃 𝐑𝐄𝐆𝐋𝐀𝐒 𝐃𝐄 𝐄𝐍𝐅𝐑𝐄𝐍𝐓𝐀𝐌𝐈𝐄𝐍𝐓𝐎  
📘 ➤ ${prefix}reglas  
🖊️ ➤ ${prefix}setreglas

⚔️ 𝐋𝐈𝐒𝐓𝐀 𝐕𝐄𝐑𝐒𝐔𝐒 𝐃𝐄 𝐂𝐋𝐀𝐍𝐄𝐒  
🛡️ ➤ ${prefix}4vs4  
🛡️ ➤ ${prefix}6vs6  
🛡️ ➤ ${prefix}12vs12  
🛡️ ➤ ${prefix}16vs16  
🛡️ ➤ ${prefix}20vs20  
🛡️ ➤ ${prefix}24vs24  
🏹 ➤ ${prefix}guerr

───────────────────
> BANANOS-BOT x FREE FIRE `;

    await conn.sendMessage(chatId, {
      image: { url: imgUrl },
      caption: texto
    }, { quoted: msg });

  } catch (err) {
    console.error("❌ Error en .menufree:", err);
    await conn.sendMessage(chatId, {
      text: "❌ No se pudo mostrar el menú."
    }, { quoted: msg });
  }
};

handler.command = ['menufree'];
module.exports = handler;
