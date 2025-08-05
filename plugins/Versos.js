const fs = require("fs");

const versos = [
  "Tus ojos son luceros que alumbran mi caminar, y cuando tú me miras, me haces hasta volar.",
  "Eres como el sol que brilla en mi ventana, dándome calor cada mañana.",
  "Si el amor fuera un verso, tú serías la poesía que inspira mi universo.",
  "Tus palabras son caricias, tus abrazos son hogar, y tu sonrisa es la paz que quiero encontrar.",
  "Eres el sueño que no quiero despertar, la melodía que nunca dejo de cantar.",
  "Tus besos son tinta que escriben en mi piel versos que no quiero borrar.",
  "Te pienso en silencio, te sueño en calma, y en cada latido dejo mi alma.",
  "Cada vez que llegas, las flores florecen y mi mundo renace.",
  "Tú eres ese milagro que no pedí, pero que la vida me regaló.",
  "Eres la luna en mis noches, el sol de mis mañanas, el suspiro entre mis ganas.",
  "Tu voz es canción que calma mis tormentas.",
  "Eres el motivo de mis letras, la musa de cada verso que escribo.",
  "Si fueras mar, me perdería en tus olas sin pedir salvavidas.",
  "Tu amor es refugio, ternura y verdad; contigo todo tiene claridad.",
  "Tus manos son mi calma, tus ojos mi destino.",
  "Mi corazón te escribe aunque mis labios callen.",
  "Eres la historia más bonita que aún estoy escribiendo.",
  "No necesito estrellas si tú estás brillando a mi lado.",
  "Contigo, el silencio habla más que mil palabras.",
  "Si el amor se pudiera pintar, tú serías mi obra maestra.",
  "Eres verso libre en mi poema más sincero.",
  "Amarte no es un acto, es mi naturaleza.",
  "Me bastó un segundo para quererte y una eternidad para no olvidarte.",
  "Tu risa tiene el poder de reconstruir mi alma rota.",
  "Tu amor es brújula en mis días perdidos.",
  "El universo se detiene cuando tú me miras.",
  "Tus abrazos son el lugar donde todo tiene sentido.",
  "Eres canción que no quiero que acabe nunca.",
  "Tu existencia hace de mi mundo un lugar más bello.",
  "Eres poesía cuando sonríes sin darte cuenta."
];

const handler = async (msg, { conn, args }) => {
  const isGroup = msg.key.remoteJid.endsWith("@g.us");
  const chatId = msg.key.remoteJid;

  if (!isGroup) {
    return conn.sendMessage(chatId, {
      text: "⚠️ Este comando solo se puede usar en grupos."
    }, { quoted: msg });
  }

  await conn.sendMessage(chatId, {
    react: { text: "📜", key: msg.key }
  });

  const senderID = msg.key.participant || msg.key.remoteJid;
  const senderNum = senderID.split("@")[0];

  // Obtener destinatario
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
      text: "💡 Responde a un mensaje o menciona a alguien para dedicarle un verso 📜"
    }, { quoted: msg });
  }

  if (targetID === senderID) {
    return conn.sendMessage(chatId, {
      text: "😅 No puedes dedicarte un verso a ti mismo..."
    }, { quoted: msg });
  }

  const targetNum = targetID.split("@")[0];

  const verso = versos[Math.floor(Math.random() * versos.length)];

  const texto = `💞 *@${senderNum} le dedica este verso a @${targetNum}:*\n\n_"${verso}"_`;

  await conn.sendMessage(chatId, {
    text: texto,
    mentions: [senderID, targetID]
  }, { quoted: msg });
};

handler.command = ["verso"];
module.exports = handler;