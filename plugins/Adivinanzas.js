const adivinanzasActivas = {}
const timersAdivinanza = {}

const listaAdivinanzas = [
  { pregunta: "🔍 *Adivinanza:*\nBlanca por dentro, verde por fuera. Si quieres que te lo diga, espera.", respuesta: "pera" },
  { pregunta: "🔍 *Adivinanza:*\nAgua pasa por mi casa, cate de mi corazón. ¿Qué es?", respuesta: "aguacate" },
  { pregunta: "🔍 *Adivinanza:*\nOro parece, plata no es. ¿Qué es?", respuesta: "platano" },
  { pregunta: "🔍 *Adivinanza:*\nVuelo de noche, duermo en el día, y nunca verás plumas en ala mía.", respuesta: "murciélago" },
  { pregunta: "🔍 *Adivinanza:*\nTiene agujas pero no pincha, da las horas pero no habla.", respuesta: "reloj" },
  { pregunta: "🔍 *Adivinanza:*\nLavo la cara de mi señor, y él llora por donde voy.", respuesta: "cebolla" },
  { pregunta: "🔍 *Adivinanza:*\nSube llena y baja vacía, si no se apura, la sopa se enfría.", respuesta: "cuchara" },
  { pregunta: "🔍 *Adivinanza:*\nTengo hojas, pero no soy árbol; tengo lomo, pero no soy animal. ¿Qué soy?", respuesta: "libro" },
  { pregunta: "🔍 *Adivinanza:*\nTodos me llevan encima, todos me miran por dentro, algunos me rayan. ¿Qué soy?", respuesta: "celular" },
  { pregunta: "🔍 *Adivinanza:*\nAunque tengo muchos dientes, no puedo masticar. ¿Qué soy?", respuesta: "peine" },
  { pregunta: "🔍 *Adivinanza:*\nNo es cama ni es león, y desaparece en cualquier rincón.", respuesta: "camaleón" },
  { pregunta: "🔍 *Adivinanza:*\nTiene patas y no camina, tiene humo y no respira.", respuesta: "olla" },
  { pregunta: "🔍 *Adivinanza:*\nCuanto más le quitas, más grande se vuelve. ¿Qué es?", respuesta: "agujero" },
  { pregunta: "🔍 *Adivinanza:*\nTiene ojos y no ve, agua y no la bebe.", respuesta: "cara" },
  { pregunta: "🔍 *Adivinanza:*\nRedondo, redondo, sin tapa ni fondo.", respuesta: "anillo" },
  { pregunta: "🔍 *Adivinanza:*\nDos hermanos van al colegio, juntos, con un solo sombrero.", respuesta: "piernas" },
  { pregunta: "🔍 *Adivinanza:*\nEs tuyo, pero lo usan más los demás que tú. ¿Qué es?", respuesta: "nombre" },
  { pregunta: "🔍 *Adivinanza:*\nCae al agua y no se moja, cae al suelo y rebota.", respuesta: "sombra" },
  { pregunta: "🔍 *Adivinanza:*\nTiene cabeza y tiene pie, pero no tiene cuerpo.", respuesta: "cama" },
  { pregunta: "🔍 *Adivinanza:*\nSalta y salta y la colita le falta.", respuesta: "pelota" }
]

let adivinanzaActivaGlobal = false

let handler = async (msg, { conn }) => {
  const chatId = msg.key.remoteJid

  if (!chatId.endsWith('@g.us')) {
    return conn.sendMessage(chatId, {
      text: '❌ Este comando solo puede usarse en grupos.'
    }, { quoted: msg })
  }

  if (adivinanzasActivas[chatId]) {
    return conn.sendMessage(chatId, {
      text: '❗ Ya hay una adivinanza activa en este grupo.\nResponde con tu intento o espera a que termine.',
    }, { quoted: msg })
  }

  const adivinanza = listaAdivinanzas[Math.floor(Math.random() * listaAdivinanzas.length)]
  adivinanzasActivas[chatId] = {
    pregunta: adivinanza.pregunta,
    respuesta: adivinanza.respuesta.toLowerCase(),
    activa: true
  }

  timersAdivinanza[chatId] = setTimeout(async () => {
    if (adivinanzasActivas[chatId]) {
      await conn.sendMessage(chatId, {
        text: `⏳ *Se acabó el tiempo!*\nLa respuesta era: *${adivinanzasActivas[chatId].respuesta}*`,
      })
      delete adivinanzasActivas[chatId]
      delete timersAdivinanza[chatId]
    }
  }, 120000)

  await conn.sendMessage(chatId, {
    text: adivinanza.pregunta + `\n\n⏱ *Tienes 2 minutos para responder*\n💭 Responde con tu intento...`,
  }, { quoted: msg })

  if (!adivinanzaActivaGlobal) {
    adivinanzaActivaGlobal = true

    conn.ev.on("messages.upsert", async ({ messages }) => {
      const m = messages[0]
      if (!m.message || m.key.fromMe) return
      const chatId = m.key.remoteJid
      const sender = m.key.participant || m.key.remoteJid
      const nombre = `@${sender.split('@')[0]}`
      const texto = m.message?.conversation || m.message?.extendedTextMessage?.text
      if (!texto || !adivinanzasActivas[chatId]) return

      const respuestaCorrecta = adivinanzasActivas[chatId].respuesta.toLowerCase()
      const intento = texto.toLowerCase().trim()

      if (intento === respuestaCorrecta) {
        clearTimeout(timersAdivinanza[chatId])
        await conn.sendMessage(chatId, {
          text: `🎉 ¡Correcto ${nombre}!\nLa respuesta era: *${respuestaCorrecta}* 👏`,
          mentions: [sender]
        }, { quoted: m })
        delete adivinanzasActivas[chatId]
        delete timersAdivinanza[chatId]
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