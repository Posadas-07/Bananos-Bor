const fs = require("fs");

const poemas = [
  "Tu amor es como un río sereno,\nque calma todo mi tormento.\nContigo el mundo es pleno,\ny mi alma halla contento.",
  "En cada mirada tuya,\nse esconde la eternidad.\nEres flor que no se arruga,\nni se marchita en la verdad.",
  "Si pudiera darte el cielo,\nte lo pondría en las manos.\nPero te ofrezco este anhelo:\namarte todos los años.",
  "No hay estrellas suficientes,\npara igualar tu fulgor.\nEres luz entre la gente,\nun reflejo del amor.",
  "Tu sonrisa es melodía,\nde un poema sin final.\nTu existencia es poesía,\nmi refugio celestial.",
  "En cada paso que das,\nmi corazón te acompaña.\nPorque en ti siempre hallarás,\nuna pasión que no engaña.",
  "Tus palabras son abrigo,\ntu silencio es comprensión.\nTu presencia va conmigo,\nen mi mente y mi emoción.",
  "Eres arte sin pincel,\npoesía sin razón.\nEres tinta sobre piel,\nen mi eterna inspiración.",
  "Si fueras mar, me perdería,\nen tus aguas sin pensar.\nPorque en ti hallé la poesía,\nque jamás quise escapar.",
  "Mi amor por ti no se escribe,\nni se mide con papel.\nEs un fuego que persiste,\nen mi alma y en mi piel.",
  "Eres luna que me guía,\nen la noche sin final.\nEres paz y fantasía,\nmi refugio celestial.",
  "No sé si eres un sueño,\no regalo del destino.\nPero siempre que te tengo,\nse ilumina mi camino.",
  "En el jardín de mi alma,\nsolo tú logras brotar.\nEres flor que da la calma,\ny jamás deja de amar.",
  "Te pienso en cada verso,\nte siento en mi respirar.\nEres amor inmenso,\nque no puedo evitar.",
  "Tu voz es un poema,\nque el alma sabe leer.\nCada palabra es emblema,\nde lo que quiero tener.",
  "No hay noche que no te sueñe,\nni día que no te piense.\nTu amor es lo que me mantiene,\nvivo, fuerte y presente.",
  "Eres beso no robado,\nsuspiro sin razón.\nEres todo lo soñado,\nen mi fiel corazón.",
  "Contigo aprendí a sentir,\nlo que nunca imaginé.\nEl amor llegó a latir,\ndesde que te encontré.",
  "Tu piel es verso sagrado,\ntu mirada es devoción.\nAmarte ha sido el legado,\nque guardo en el corazón.",
  "Eres poema sin medida,\nmetáfora sin final.\nLa razón de mi vida,\nmi historia más real.",
  "Si el amor fuera un camino,\ntu nombre sería el destino.\nY mi alma sin desatino,\nseguiría tu destino.",
  "Cuando llegas, el mundo calla,\nsolo hablas tú y mi emoción.\nTu amor es quien me avasalla,\nmi eterna rendición.",
  "En el cielo de mi mente,\nsiempre brilla tu mirar.\nEres todo lo que siente,\nel que no deja de amar.",
  "No busqué tu alma hermosa,\nella vino sin llamar.\nY desde entonces reposa,\nen mi pecho sin cesar.",
  "Eres viento que me alienta,\nsol que sabe acariciar.\nY mi corazón comenta:\n“no te dejes de quedar”.",
  "A veces no encuentro palabras,\npara todo lo que eres.\nPero el alma no se engaña,\nsabe muy bien lo que quiere.",
  "Si tú fueras poesía,\nsin duda serías canción.\nUna dulce melodía,\nque toca el corazón.",
  "Tus ojos son dos luceros,\nque me enseñaron a ver.\nQue el amor sin ser sincero,\nno merece florecer.",
  "Te amo con cada letra,\ncon cada verso callado.\nPorque tú eres mi poeta,\ny mi amor más sagrado.",
  "Cuando el alma está cansada,\ntu amor la vuelve a encender.\nEres calma inesperada,\nun eterno renacer."
];

// Función para convertir texto a estilo sᴍᴀʟʟᴄᴀᴘ
function toSmallCaps(text) {
  const map = {
    a: "ᴀ", b: "ʙ", c: "ᴄ", d: "ᴅ", e: "ᴇ", f: "ғ", g: "ɢ",
    h: "ʜ", i: "ɪ", j: "ᴊ", k: "ᴋ", l: "ʟ", m: "ᴍ", n: "ɴ",
    o: "ᴏ", p: "ᴘ", q: "ǫ", r: "ʀ", s: "s", t: "ᴛ", u: "ᴜ",
    v: "ᴠ", w: "ᴡ", x: "x", y: "ʏ", z: "ᴢ",
  };
  return text.split("").map(c => {
    const lower = c.toLowerCase();
    return map[lower] ?? c;
  }).join("");
}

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
      text: toSmallCaps("💡 Responde a un mensaje o menciona a alguien para dedicarle un poema 📜")
    }, { quoted: msg });
  }

  if (targetID === senderID) {
    return conn.sendMessage(chatId, {
      text: toSmallCaps("😅 No puedes dedicarte un poema a ti mismo...")
    }, { quoted: msg });
  }

  const targetNum = targetID.split("@")[0];
  const poema = poemas[Math.floor(Math.random() * poemas.length)];
  const mensaje = `💞 *@${senderNum} le dedica este poema a @${targetNum}:*\n\n_"${poema}"_`;

  await conn.sendMessage(chatId, {
    text: toSmallCaps(mensaje),
    mentions: [senderID, targetID]
  }, { quoted: msg });
};

handler.command = ["poema"];
module.exports = handler;