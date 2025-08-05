const textosAmor = [
  "Te pienso más de lo que debería y te extraño más de lo que quisiera.",
  "Eres el capítulo favorito de mi historia.",
  "No sé si somos el uno para el otro, pero contigo todo tiene sentido.",
  "Amarte es fácil, olvidarte sería imposible.",
  "Desde que llegaste, todo cambió... incluso mi forma de sonreír.",
  "Eres la casualidad más bonita que llegó a mi vida.",
  "Mi lugar favorito es donde estés tú.",
  "No busco a alguien perfecto, solo a alguien que me quiera como yo a él.",
  "Tu amor me hace ser mejor versión de mí.",
  "Si estás en mis sueños, ojalá nunca despierte.",
  "Eres esa canción que no me canso de escuchar.",
  "Me haces feliz con solo existir.",
  "A tu lado el mundo duele menos.",
  "Quisiera detener el tiempo cada vez que estoy contigo.",
  "No tengo todo lo que quiero, pero te tengo a ti y eso basta.",
  "Amarte no fue una opción, fue una bendición.",
  "No sé qué somos, pero me encantas como si lo supiera.",
  "Si amarte es un error, entonces no quiero tener la razón.",
  "Tú haces que mi corazón lata distinto.",
  "Eres mi pensamiento favorito de cada día.",
  "El amor verdadero no se busca, se encuentra… como te encontré a ti.",
  "Con solo un mensaje tuyo, mi día mejora.",
  "Tu mirada tiene magia y tu voz es mi calma.",
  "Cada vez que sonríes, se ilumina mi mundo.",
  "No eres mi todo, eres mucho más de lo que soñé.",
  "Te quiero como se quiere a ciertos amores: en secreto, en silencio y con el alma.",
  "Estés donde estés, mi corazón siempre te busca.",
  "Si tú eres el destino, entonces quiero perderme contigo.",
  "Tus abrazos son el lugar donde todo tiene sentido.",
  "Eres eso que nunca supe que necesitaba hasta que te conocí."
];

// Función para convertir a estilo sᴍᴀʟʟᴄᴀᴘ
function toSmallCaps(text) {
  const map = {
    a: "ᴀ", b: "ʙ", c: "ᴄ", d: "ᴅ", e: "ᴇ", f: "ғ", g: "ɢ",
    h: "ʜ", i: "ɪ", j: "ᴊ", k: "ᴋ", l: "ʟ", m: "ᴍ", n: "ɴ",
    o: "ᴏ", p: "ᴘ", q: "ǫ", r: "ʀ", s: "s", t: "ᴛ", u: "ᴜ",
    v: "ᴠ", w: "ᴡ", x: "x", y: "ʏ", z: "ᴢ"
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
    react: { text: "💘", key: msg.key }
  });

  const frase = textosAmor[Math.floor(Math.random() * textosAmor.length)];
  const mensaje = `💖 ᴍᴇɴsᴀᴊᴇ ᴅᴇ ᴀᴍᴏʀ 💖\n\n"${frase}"`;

  await conn.sendMessage(chatId, {
    text: toSmallCaps(mensaje)
  }, { quoted: msg });
};

handler.command = ["amor"];
module.exports = handler;