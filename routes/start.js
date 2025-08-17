const db = require("../db");

module.exports = (bot) => {
  bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    const name = msg.from.first_name;

    // DB ga yozish
    db.run("INSERT OR IGNORE INTO users (id, name) VALUES (?, ?)", [chatId, name]);

    bot.sendMessage(
      chatId,
      `Salom ${name}! 😊 "Nargiza's Cakes" botiga xush kelibsiz.`,
      {
        reply_markup: {
          keyboard: [
            ["🍰 Mahsulotlar", "ℹ️ Biz haqimizda"],
            ["📞 Bog‘lanish"],
          ],
          resize_keyboard: true,
        },
      }
    );
  });
};
