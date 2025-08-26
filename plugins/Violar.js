const fs = require("fs");
const path = require("path");

let handler = async (msg, { conn, args }) => {
    const chatId = msg.key.remoteJid;
    const sender = msg.key.participant || msg.key.remoteJid;

    if (!chatId.endsWith("@g.us")) {
        return conn.sendMessage(chatId, { text: "❌ Este comando solo puede usarse en grupos." }, { quoted: msg });
    }

    // Detectar mención o respuesta
    const context = msg.message?.extendedTextMessage?.contextInfo;
    const mentioned = context?.mentionedJid || [];
    let userMentioned = context?.participant || (mentioned.length > 0 ? mentioned[0] : null);

    if (!userMentioned) {
        return conn.sendMessage(chatId, {
            text: "⚠️ Usa el comando así:\n*.violar @usuario* o responde a su mensaje.",
        }, { quoted: msg });
    }

    if (userMentioned === sender) {
        return conn.sendMessage(chatId, {
            text: "❌ No puedes usar este comando contigo mismo.",
        }, { quoted: msg });
    }

    const nombre1 = `@${sender.split("@")[0]}`;
    const nombre2 = `@${userMentioned.split("@")[0]}`;

    // --- Lista de videos GIF (MP4)
    const gifs = [
        "https://cdn.russellxz.click/6e292778.mp4",
        "https://cdn.russellxz.click/621dc2c5.mp4",
        "https://cdn.russellxz.click/fefda695.mp4",
        "https://cdn.russellxz.click/eb73b829.mp4",
        "https://cdn.russellxz.click/1108d12b.mp4",
        "https://cdn.russellxz.click/93c986dd.mp4"
    ];

    const gif = gifs[Math.floor(Math.random() * gifs.length)];

    await conn.sendMessage(chatId, {
        video: { url: gif },
        gifPlayback: true,
        caption: `🔞 ${nombre1} ha violado brutalmente a ${nombre2} 🔞`,
        mentions: [sender, userMentioned]
    }, { quoted: msg });
};

handler.command = ['violar'];
handler.tags = ['diversion'];
handler.help = ['violar @usuario (o responde mensaje)'];
module.exports = handler;