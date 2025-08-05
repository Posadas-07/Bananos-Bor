const chistes = [
  "¿Por qué los pájaros no usan Facebook? Porque ya tienen Twitter.",
  "¿Qué le dice una iguana a su hermana gemela? Somos iguanitas.",
  "¿Cuál es el animal más antiguo? La cebra, porque está en blanco y negro.",
  "¿Cómo maldice un pollito a otro? ¡Caldito seas!",
  "¿Qué le dice una cebolla a otra? Nos vemos en la sartén.",
  "¿Por qué las focas miran siempre hacia arriba? ¡Porque ahí están los focos!",
  "¿Cuál es el colmo de Aladdín? Tener mal genio.",
  "¿Qué le dijo el semáforo al coche? ¡No me mires, me estoy cambiando!",
  "¿Por qué lloraba el libro de matemáticas? Porque tenía muchos problemas.",
  "¿Qué le dice un jardinero a otro? ¡Disfrutemos mientras podamos!",
  "¿Qué le dice un plátano a una gelatina? ¡Todavía no tiemblo y ya estás nerviosa!",
  "¿Por qué el tomate se sonrojó? Porque vio al otro desnudo.",
  "¿Cómo se llama el campeón de buceo japonés? Tokofondo.",
  "¿Y el subcampeón? Kasitoko.",
  "¿Cuál es el café más peligroso del mundo? El ex-preso.",
  "¿Por qué el perro se sentó en el rincón? Porque estaba en castigo.",
  "¿Qué hace una abeja en el gimnasio? ¡Zum-ba!",
  "¿Cuál es el colmo de un electricista? No encontrar su corriente de vida.",
  "¿Cómo se despiden los químicos? Ácido un placer.",
  "¿Por qué no se puede discutir con un número 3? Porque siempre tiene la razón entera.",
  "¿Qué le dice una escoba a otra? ¡Nos vemos en la esquina!",
  "¿Qué hace un pez? ¡Nada!",
  "¿Qué hace una taza arriba de un tejado? ¡Taza arriba!",
  "¿Cuál es el colmo de un ciego? Llamarse Casimiro y que nunca lo vean.",
  "¿Por qué se cayó el libro de historia? Porque estaba abierto al pasado.",
  "¿Qué le dijo el papel higiénico al inodoro? Estoy detrás de ti.",
  "¿Qué pasa si pones tu radio en la nevera? Tendrás música fresca.",
  "¿Por qué el gallo fue al gimnasio? Para ponerse más gallito.",
  "¿Cómo se llama el campeón de buceo alemán? Hundinwater.",
  "¿Por qué el lápiz se deprimió? Porque se sentía inútil sin punta."
];

// Convertir texto a estilo sᴍᴀʟʟᴄᴀᴘ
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

const handler = async (msg, { conn }) => {
  const isGroup = msg.key.remoteJid.endsWith("@g.us");
  const chatId = msg.key.remoteJid;

  if (!isGroup) {
    return conn.sendMessage(chatId, {
      text: "⚠️ Este comando solo se puede usar en grupos."
    }, { quoted: msg });
  }

  await conn.sendMessage(chatId, {
    react: { text: "😂", key: msg.key }
  });

  const chiste = chistes[Math.floor(Math.random() * chistes.length)];
  const mensaje = `🃏 ᴄʜɪsᴛᴇ ᴅᴇʟ ᴅíᴀ:\n\n"${chiste}"`;

  await conn.sendMessage(chatId, {
    text: toSmallCaps(mensaje)
  }, { quoted: msg });
};

handler.command = ["chiste"];
module.exports = handler;