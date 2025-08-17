module.exports = (bot) => {
  bot.on("message", (msg) => {
    if (msg.text === "🍰 Mahsulotlar") {
      bot.sendMessage(msg.chat.id, "bu funksiya ustida ishlanmoqda");
    }
  });
};
