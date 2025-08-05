const handler = async (msg, { conn }) => {
  const chatId = msg.key.remoteJid;
  const textRaw = msg.message?.conversation || msg.message?.extendedTextMessage?.text || '';
  const command = (textRaw.match(/^[!./#]?\s*(\w+)/) || [])[1]?.toLowerCase();

  const comandos = ['simularbienvenida', 'simularsalida'];
  if (!comandos.includes(command)) return;

  let mentionedJid = null;
  try {
    if (msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.length) {
      mentionedJid = msg.message.extendedTextMessage.contextInfo.mentionedJid[0];
    } else if (msg.message?.contextInfo?.mentionedJid?.length) {
      mentionedJid = msg.message.contextInfo.mentionedJid[0];
    } else if (msg.message?.extendedTextMessage?.contextInfo?.participant) {
      mentionedJid = msg.message.extendedTextMessage.contextInfo.participant;
    } else if (msg.message?.contextInfo?.participant) {
      mentionedJid = msg.message.contextInfo.participant;
    }
  } catch {
    mentionedJid = null;
  }

  if (!mentionedJid) {
    return await conn.sendMessage(chatId, {
      text: `❗ *Uso incorrecto del comando.*\n\nDebes *etiquetar* o *responder* al mensaje de la persona a la que quieres simular la ${command === 'simularbienvenida' ? 'bienvenida' : 'salida'}.\n\n📌 *Ejemplos correctos:*\n> .${command} @usuario\n> .${command} (respondiendo al mensaje de alguien)`
    }, { quoted: msg });
  }

  const numero = mentionedJid.split('@')[0];
  const isTaggedOwner = Array.isArray(global.owner) && global.owner.some(([id]) => id === numero);
  if (isTaggedOwner) {
    return await conn.sendMessage(chatId, {
      text: `⚠️ *Comando denegado*\n\nNo puedes usar este comando con un *owner supremo*.`,
      mentions: [mentionedJid]
    }, { quoted: msg });
  }

  const frases = {
    simularbienvenida: [
      '👋🏻 *¡BIENVENID@!* 👋🏻\n\n@{user} acaba de llegar al grupo. ¡Saluden, no sean tímidos! 🥳\n\nRecuerda leer la descripción y no romper las reglas. 🧾'
    ],
    simularsalida: [
      '👋🏻 *ADIÓS...* 👋🏻\n\n@{user} ha abandonado el grupo. 🥀\n\nSiempre lo recordaremos... o tal vez no. 🤭'
    ]
  };

  const frase = frases[command][Math.floor(Math.random() * frases[command].length)].replace('{user}', numero);

  let pfp;
  try {
    pfp = await conn.profilePictureUrl(mentionedJid, 'image');
  } catch {
    pfp = null;
  }

  const imagenDefault = 'https://cdn.russellxz.click/a4d463cd.jpeg';
  const imagenFinal = pfp || imagenDefault;

  await conn.sendMessage(chatId, {
    image: { url: imagenFinal },
    caption: frase,
    mentions: [mentionedJid]
  }, { quoted: msg });
};

handler.command = ['simularbienvenida', 'simularsalida'];
handler.help = ['simularbienvenida @usuario', 'simularsalida @usuario'];
handler.tags = ['grupo', 'diversión'];
handler.group = true;
handler.register = true;

module.exports = handler;