const fs = require("fs");

const piropos = [
  "Eres la prueba viviente de que la perfección existe.",
  "Tu sonrisa tiene el poder de iluminar hasta el día más gris.",
  "Si la belleza fuese tiempo, tú serías la eternidad.",
  "Tienes un no sé qué que me encanta, pero un sí sé qué que me fascina.",
  "No eres Google, pero tienes todo lo que busco.",
  "Eres tan dulce que contigo hasta el café se endulza solo.",
  "Contigo, hasta los lunes se sienten como viernes.",
  "Si fueras estrella, brillarías más que todas juntas.",
  "Hay paisajes hermosos, pero ninguno se compara contigo.",
  "No necesito filtro cuando estoy contigo, tú lo haces todo perfecto.",
  "Tu voz es como una melodía que nunca quiero dejar de escuchar.",
  "Cada vez que sonríes, haces del mundo un lugar mejor.",
  "Tu forma de ser es el verdadero significado de encanto.",
  "No eres el sol, pero iluminas mi vida.",
  "Eres como un sueño del que no quiero despertar.",
  "Tu presencia es arte, y tu alma es poesía.",
  "Si los ángeles existen, seguro uno se escapó y eres tú.",
  "Tu mirada tiene la magia de calmar tormentas.",
  "Estás hecho(a) de estrellas y ternura.",
  "Con cada palabra que dices, haces que el día valga la pena.",
  "Si fueras una canción, estarías en repeat todo el día.",
  "Tienes el poder de hacer feliz a cualquiera con solo existir.",
  "Tu energía contagia y tu esencia enamora.",
  "Eres un poema que se escribe con la tinta del alma.",
  "Hasta el espejo se sonroja cuando te ve.",
  "Eres la inspiración que las musas andaban buscando.",
  "Conocerte es como encontrar el tesoro más valioso del universo.",
  "Tu luz es tan fuerte que hasta las sombras se enamoran.",
  "Eres más impresionante que cualquier puesta de sol.",
  "Si fueras arte, serías una obra maestra sin igual."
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
    react: { text: "💘", key: msg.key }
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
      text: "💡 Responde a un mensaje o menciona a alguien para mandarle un piropo 💬"
    }, { quoted: msg });
  }

  if (targetID === senderID) {
    return conn.sendMessage(chatId, {
      text: "😅 No puedes mandarte un piropo a ti mismo..."
    }, { quoted: msg });
  }

  const targetNum = targetID.split("@")[0];

  const piropo = piropos[Math.floor(Math.random() * piropos.length)];

  const texto = `💌 *@${senderNum} le manda este piropo a @${targetNum}:*\n\n_"${piropo}"_`;

  await conn.sendMessage(chatId, {
    text: texto,
    mentions: [senderID, targetID]
  }, { quoted: msg });
};

handler.command = ["piropo"];
module.exports = handler;