const { getMentionedJid } = require('@adiwajshing/baileys');

module.exports = async (msg, { conn, text }) => {
  const subID = (conn.user.id || "").split(":")[0] + "@s.whatsapp.net";  
  const pref = (() => {  
    try {  
      const p = JSON.parse(fs.readFileSync("prefixes.json", "utf8"));  
      return p[subID] || ".";  
    } catch {  
      return ".";  
    }  
  })();  

  // Verifica si el mensaje tiene una mención
  const mentioned = getMentionedJid(msg) || [];
  if (mentioned.length === 0) {
    return conn.sendMessage(
      msg.key.remoteJid, 
      { text: `✳️ Usa:\n${pref}casar @usuario` },
      { quoted: msg }
    );
  }

  const targetUser = mentioned[0]; // Usuario etiquetado
  const user = msg.key.remoteJid;

  // Enviar mensaje de propuesta
  const marriageMsg = await conn.sendMessage(
    user, 
    { text: `💍 *${msg.pushName}* le está pidiendo matrimonio a *${targetUser}*.\n\n💖 Reacciona con ❤️ para aceptar o 👎 para rechazar.` },
    { quoted: msg }
  );

  // Añadir reacción al mensaje
  await conn.sendMessage(user, { react: { text: "❤️", key: marriageMsg.key } });
  await conn.sendMessage(user, { react: { text: "👎", key: marriageMsg.key } });

  // Escuchar las reacciones
  if (!conn._casarListener) {
    conn._casarListener = true;
    conn.ev.on("messages.upsert", async (ev) => {
      for (const m of ev.messages) {
        // Verificar si la reacción es en el mensaje de matrimonio
        if (m.message?.reactionMessage?.key.id === marriageMsg.key.id) {
          const { key: reactKey, text: emoji } = m.message.reactionMessage;
          
          // Si el emoji es ❤️
          if (emoji === "❤️") {
            await conn.sendMessage(user, { text: `🎉 ¡Felicitaciones! *${msg.pushName}* y *${targetUser}* ahora están casados.` }, { quoted: marriageMsg });
          }
          // Si el emoji es 👎
          else if (emoji === "👎") {
            await conn.sendMessage(user, { text: `❌ *${targetUser}* ha rechazado la propuesta de matrimonio de *${msg.pushName}*.` }, { quoted: marriageMsg });
          }
        }
      }
    });
  }
};

module.exports.command = ["casar"];