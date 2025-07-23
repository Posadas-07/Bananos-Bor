const fetch = require("node-fetch");

const handler = async (msg, { conn }) => {
  const chatId = msg.key.remoteJid;

  try {
    // Reacción inicial
    await conn.sendMessage(chatId, { react: { text: "📅", key: msg.key } });

    // Imagen de portada para la agenda semanal
    const imgUrl = 'https://cdn.russellxz.click/129907be.jpeg';

    // fkontak con vCard de Unlimited
    const fkontak = {
      key: {
        participants: "0@s.whatsapp.net",
        remoteJid: "status@broadcast",
        fromMe: false,
        id: "Halo"
      },
      message: {
        locationMessage: {
          name: "𝗔𝗚𝗘𝗡𝗗𝗔 𝗦𝗘𝗠𝗔𝗡𝗔𝗟",
          jpegThumbnail: await (await fetch('https://iili.io/FNSw2cX.th.jpg')).buffer(),
          vcard:
            "BEGIN:VCARD\n" +
            "VERSION:3.0\n" +
            "N:;Unlimited;;;\n" +
            "FN:Unlimited\n" +
            "ORG:Unlimited\n" +
            "TITLE:\n" +
            "item1.TEL;waid=19709001746:+1 (970) 900-1746\n" +
            "item1.X-ABLabel:Unlimited\n" +
            "X-WA-BIZ-DESCRIPTION:ofc\n" +
            "X-WA-BIZ-NAME:Unlimited\n" +
            "END:VCARD"
        }
      },
      participant: "0@s.whatsapp.net"
    };

    // Texto de presentación de la agenda semanal
    const texto = `» 📆 \`𝗔𝗚𝗘𝗡𝗗𝗔 𝗦𝗘𝗠𝗔𝗡𝗔𝗟 𝗙𝗥𝗘𝗘 𝗙𝗜𝗥𝗘\`

» \`𝗠𝗜𝗘́𝗥𝗖𝗢𝗟𝗘𝗦 𝟮𝟯/𝟬𝟳/𝟮𝟬𝟮𝟱\`
» 𝖱𝗎𝗅𝖾𝗍𝖺 𝗆𝖺𝗀𝗂𝖼𝖺

» \`𝗩𝗜𝗘𝗥𝗡𝗘𝗦 𝟮𝟱/𝟬𝟳/𝟮𝟬𝟮𝟱\`
» 𝖱𝗎𝗅𝖾𝗍𝖺 𝗆𝖺́𝗀𝗂𝖼𝖺 𝖽𝖾 𝖾𝗆𝗈𝗍𝖾

» \`𝗦𝗔𝗕𝗔𝗗𝗢 𝟮𝟲/𝟬𝟳/𝟮𝟬𝟮𝟱\`
» 𝖱𝗎𝗅𝖾𝗍𝖺 𝗆𝖺𝗀𝗂𝖼𝖺 𝖽𝖾 𝗅𝖺 𝖠𝖴𝖦

» \`𝗗𝗢𝗠𝗜𝗡𝗚𝗢 𝟮𝟳/𝟬𝟳/𝟮𝟬𝟮𝟱\`
𝖱𝖾𝖼𝖺𝗋𝗀𝖺 𝗍𝗈𝗄𝖾𝗇𝗌 𝖽𝖾 𝖾𝗏𝗈

𝖯𝗋𝖾𝗉𝖺𝗋𝖺 𝗍𝗎𝗌 𝖽𝗂𝖺𝗆𝖺𝗇𝗍𝖾𝗌💎 𝗒 𝗈𝖻𝗍𝗂𝖾𝗇𝖾 𝗍𝗈𝖽𝖺𝗌 𝗅𝖺𝗌 𝗋𝖾𝖼𝗈𝗆𝗉𝖾𝗇𝗌𝖺𝗌 𝖾𝗇 𝗅𝗈𝗌 𝗇𝗎𝖾𝗏𝗈𝗌 𝖾𝗏𝖾𝗇𝗍𝗈𝗌. 

> 𝙺𝙸𝙻𝙻𝚄𝙰 𝙱𝙾𝚃 𝚡 𝙵𝚁𝙴𝙴 𝙵𝙸𝚁𝙴
`;

    await conn.sendMessage(chatId, {
      image: { url: imgUrl },
      caption: texto
    }, { quoted: fkontak });

  } catch (err) {
    console.error("❌ Error en .agendaff:", err);
    await conn.sendMessage(chatId, {
      text: "❌ No se pudo mostrar la agenda semanal."
    }, { quoted: msg });
  }
};

handler.command = ['agendaff', 'agendaffreefire'];
module.exports = handler;