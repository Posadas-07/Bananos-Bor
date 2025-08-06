const fs = require("fs");
const path = require("path");
const moment = require("moment-timezone");

const tiempoPath = path.resolve("./tiempo2.json");

const handler = async (msg, { conn, args, command }) => {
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

  const metadata = await conn.groupMetadata(chatId);
  const participante = metadata.participants.find(p => p.id === senderId);
  const isAdmin = participante?.admin === "admin" || participante?.admin === "superadmin";
  const isOwner = global.owner.some(([id]) => id === senderClean);
  const isFromMe = msg.key.fromMe;

  // Asegura existencia del archivo
  if (!fs.existsSync(tiempoPath)) {
    fs.writeFileSync(tiempoPath, JSON.stringify({}, null, 2));
  }
  const tiempoData = JSON.parse(fs.readFileSync(tiempoPath, "utf-8"));

  if (command === "tiempo") {
    // 🔒 SOLO OWNER puede usar este comando
    if (!isOwner && !isFromMe) {
      await conn.sendMessage(chatId, {
        text: "🚫 Solo el *owner* del bot puede usar este comando."
      }, { quoted: msg });
      return;
    }

    if (!args[0]) {
      await conn.sendMessage(chatId, {
        text: "🕒 Usa: *tiempo 30d*, *tiempo 12h* o *tiempo 10m* para establecer una fecha."
      }, { quoted: msg });
      return;
    }

    const match = args[0].match(/^(\d+)([smhd])$/i);
    if (!match) {
      await conn.sendMessage(chatId, {
        text: "❌ Formato incorrecto. Usa: *tiempo 30d*, *tiempo 12h*, *tiempo 10m* o *tiempo 60s*."
      }, { quoted: msg });
      return;
    }

    const amount = parseInt(match[1]);
    const unit = match[2].toLowerCase();
    let milliseconds = 0;

    switch (unit) {
      case "s": milliseconds = amount * 1000; break;
      case "m": milliseconds = amount * 60 * 1000; break;
      case "h": milliseconds = amount * 60 * 60 * 1000; break;
      case "d": milliseconds = amount * 24 * 60 * 60 * 1000; break;
    }

    if (milliseconds <= 0) {
      await conn.sendMessage(chatId, {
        text: "❌ Tiempo inválido."
      }, { quoted: msg });
      return;
    }

    const ahora = Date.now();
    tiempoData[chatId] = ahora + milliseconds;
    fs.writeFileSync(tiempoPath, JSON.stringify(tiempoData, null, 2));

    await conn.sendMessage(chatId, {
      text: `✅ Fecha guardada para dentro de *${amount}${unit}*.`
    }, { quoted: msg });

    await conn.sendMessage(chatId, {
      react: { text: "📆", key: msg.key }
    });

  } else if (command === "verfecha") {
    const fecha = tiempoData[chatId];

    if (!fecha) {
      await conn.sendMessage(chatId, {
        text: "❌ No se ha establecido ninguna fecha en este grupo."
      }, { quoted: msg });
      return;
    }

    const fechaFormateada = moment(fecha).tz("America/Mexico_City").format("DD/MM/YYYY - h:mm A");

    await conn.sendMessage(chatId, {
      text: `📅 *Fecha establecida:* ${fechaFormateada} 🇲🇽`
    }, { quoted: msg });
  }
};

handler.command = ["tiempo", "verfecha"];
module.exports = handler;