const adivinanzasActivas = {}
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

let adivinanzaActivaGlobal = false // Para no registrar múltiples listeners

let handler = async (msg, { conn }) => {
  const chatId = msg.key.remoteJid

  if (!chatId.endsWith('@g.us')) {
    return conn.sendMessage(chatId, {
      text: '❌ Este comando solo puede usarse en grupos.'
    }, { quoted: msg })
  }

  if (adivinanzasActivas[chatId]) {
    return conn.sendMessage(chatId, {
      text: '❗ Ya hay una adivinanza activa en este grupo.\nResponde con tu intento o espera a que alguien acierte.',
    }, { quoted: msg })
  }

  const adivinanza = listaAdivinanzas[Math.floor(Math.random() * listaAdivinanzas.length)]
  adivinanzasActivas[chatId] = {
    pregunta: adivinanza.pregunta,
    respuesta: adivinanza.respuesta.toLowerCase(),
    activa: true
  }

  await conn.sendMessage(chatId, {
    text: adivinanza.pregunta + `\n\n💭 *Responde con tu intento...*`,
  }, { quoted: msg })

  // Solo registramos un listener global una vez
  if (!adivinanzaActivaGlobal) {
    adivinanzaActivaGlobal = true

    conn.ev.on("messages.upsert", async ({ messages }) => {
      const m = messages[0]
      if (!m.message || m.key.fromMe) return
      const chatId = m.key.remoteJid
      const sender = m.key.participant || m.key.remoteJid
      const nombre = `@${sender.split('@')[0]}`

      const texto = m.message?.conversation || m.message?.extendedTextMessage?.text
      if (!texto) return

      if (!adivinanzasActivas[chatId]) return

      const respuestaCorrecta = adivinanzasActivas[chatId].respuesta.toLowerCase()
      const intento = texto.toLowerCase().trim()

      if (intento === respuestaCorrecta) {
        await conn.sendMessage(chatId, {
          text: `🎉 ¡Correcto ${nombre}!\nLa respuesta era: *${respuestaCorrecta}* 👏`,
          mentions: [sender]
        }, { quoted: m })
        delete adivinanzasActivas[chatId]
      } else {
        await conn.sendMessage(chatId, {
          text: `❌ Incorrecto, ${nombre}. Intenta otra vez...`,
          mentions: [sender]
        }, { quoted: m })
      }
    })
  }
}

handler.command = ['adivinanza']
handler.tags = ['juegos']
handler.help = ['adivinanza']
module.exports = handler