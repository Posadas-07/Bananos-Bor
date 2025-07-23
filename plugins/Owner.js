// plugins/renovar.js
const handler = async (msg, { conn }) => {
  const chatId = msg.key.remoteJid;

  const ownerNum = "5216641355386";
  const ownerName = "Mazapana-ff";

  try {
    // Botón arriba y mensaje debajo
    await conn.sendMessage(chatId, {
      text: `👤 *Contacto:* ${ownerName}\n📞 *WhatsApp:* wa.me/${ownerNum}`,
      buttons: [
        { buttonId: ".renovar", buttonText: { displayText: "💼 CONTACTAR OWNER" }, type: 1 }
      ],
      footer: "",
      headerType: 1
    }, { quoted: msg });

    // Enviar contacto real
    await conn.sendMessage(chatId, {
      contacts: {
        displayName: ownerName,
        contacts: [
          {
            vcard: `BEGIN:VCARD\nVERSION:3.0\nFN:${ownerName}\nTEL;type=CELL;type=VOICE;waid=${ownerNum}:${ownerNum}\nEND:VCARD`
          }
        ]
      }
    }, { quoted: msg });

  } catch (e) {
    console.error("[ERROR en .renovar]", e);
    await conn.sendMessage(chatId, { text: "❌ No se pudo enviar el contacto." }, { quoted: msg });
  }
};

handler.command = ["owner"];
handler.tags = ["info"];
handler.help = [".renovar"];

module.exports = handler;