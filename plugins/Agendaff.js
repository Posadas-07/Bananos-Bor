const fetch = require("node-fetch");

const handler = async (msg, { conn }) => {
  const chatId = msg.key.remoteJid;

  try {
    // Reacción inicial
    await conn.sendMessage(chatId, { react: { text: "📅", key: msg.key } });

    // Imagen de portada para la agenda semanal
    const imgUrl = 'https://cdn.russellxz.click/060c7aa1.jpeg';

    // Texto de la agenda semanal
    const texto = `🔥 *¡Prepárate para una semana épica en Free Fire!* 🔥
La *Guerra Ninja* continúa con grandes sorpresas, recompensas exclusivas y eventos llenos de acción. ¡No te pierdas nada!

🗓️ *Agenda Semanal:*

🧢 *Miércoles:* Recarga en grupo y reclama recompensas con estilo ninja.  
🧧 *Torre de Tokens* y *Oro y Diamante Royale* con skins brutales.  

🎮 *Viernes:* ¡Llega el Pase Booyah! T32 con outfits legendarios.  

🔥 *Lunes:* Prueba tu suerte en la *Ruleta Mágica* y consigue premios únicos.  

🌀 *Sábado:* ¡Desbloquea el poder de la *Tienda Misteriosa* con el estilo de Minato Namikaze!

⚔️ *¡Demuestra tu poder shinobi y conquista el campo de batalla!*  
📲 *Free Fire x Naruto Shippuden*  
*¿Estás listo para luchar como un verdadero ninja?*`;

    // Enviar imagen con pie de foto
    await conn.sendMessage(chatId, {
      image: { url: imgUrl },
      caption: texto
    }, { quoted: msg });

  } catch (err) {
    console.error("❌ Error en .agendaff:", err);
    await conn.sendMessage(chatId, {
      text: "❌ No se pudo mostrar la agenda semanal."
    }, { quoted: msg });
  }
};

handler.command = ['agendaff', 'agendaffreefire'];
module.exports = handler;