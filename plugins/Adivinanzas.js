// Archivo: adivinanza.js
const adivinanzasActivas = {} // Guarda las adivinanzas activas por grupo

// Lista de adivinanzas predeterminadas
const listaAdivinanzas = [
  {
    pregunta: "🔍 *Adivinanza:* \nBlanca por dentro, verde por fuera. Si quieres que te lo diga, espera.",
    respuesta: "pera"
  },
  {
    pregunta: "🔍 *Adivinanza:* \nAgua pasa por mi casa, cate de mi corazón. ¿Qué es?",
    respuesta: "aguacate"
  },
  {
    pregunta: "🔍 *Adivinanza:* \nOro parece, plata no es. ¿Qué es?",
    respuesta: "platano"
  },
  {
    pregunta: "🔍 *Adivinanza:* \nVuelo de noche, duermo en el día, y nunca verás plumas en ala mía.",
    respuesta: "murciélago"
  },
  {
    pregunta: "🔍 *Adivinanza:* \nTiene agujas pero no pincha, da las horas pero no habla.",
    respuesta: "reloj"
  }
]

let handler = async (msg, { conn }) => {
  const chatId = msg.key.remoteJid

  if (!chatId.endsWith('@g.us')) {
    return conn.sendMessage(chatId, {
      text: '❌ Este comando solo puede usarse en grupos.'
    }, { quoted: msg })
  }

  // Revisar si ya hay una adivinanza activa
  if (adivinanzasActivas[chatId]) {
    return conn.sendMessage(chatId, {
      text: '❗Ya hay una adivinanza activa en este grupo.\nResponde con tu intento o espera a que alguien acierte.',
    }, { quoted: msg })
  }

  // Elegir una adivinanza aleatoria
  const adivinanza = listaAdivinanzas[Math.floor(Math.random() * listaAdivinanzas.length)]

  // Guardar la adivinanza activa
  adivinanzasActivas[chatId] = {
    pregunta: adivinanza.pregunta,
    respuesta: adivinanza.respuesta.toLowerCase(),
    activa: true
  }

  await conn.sendMessage(chatId, {
    text: adivinanza.pregunta + `\n\n💭 *Responde con tu intento...*`,
  }, { quoted: msg })
}

handler.customPrefix = /.*/i
handler.before = async (msg, { conn }) => {
  const chatId = msg.key.remoteJid
  const texto = (msg.message?.conversation || msg.message?.extendedTextMessage?.text || "").toLowerCase().trim()

  // Solo continuar si hay una adivinanza activa
  if (!chatId || !adivinanzasActivas[chatId]) return

  const { respuesta } = adivinanzasActivas[chatId]

  if (!texto || msg.key.fromMe) return // ignorar si no es texto o es el bot mismo

  const sender = msg.key.participant || msg.key.remoteJid
  const nombre = `@${sender.split('@')[0]}`

  if (texto === respuesta) {
    delete adivinanzasActivas[chatId]

    await conn.sendMessage(chatId, {
      text: `🎉 ¡Correcto ${nombre}!\nLa respuesta era: *${respuesta}* 👏`,
      mentions: [sender]
    }, { quoted: msg })
  } else {
    await conn.sendMessage(chatId, {
      text: `❌ Incorrecto, ${nombre}. Intenta otra vez...`,
      mentions: [sender]
    }, { quoted: msg })
  }
}

handler.command = ['adivinanza']
handler.tags = ['juegos']
handler.help = ['adivinanza']
module.exports = handler