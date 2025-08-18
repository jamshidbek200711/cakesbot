module.exports = (bot) => {
  bot.on("message", (msg) => {
    if (msg.text === "ℹ️ Biz haqimizda") {
      bot.sendMessage(msg.chat.id, "🍰 Biz – Nargiza's Cakes, sizga eng mazali shirinliklarni taqdim etamiz! \n\n ozgartirib qoyish mukun");
    }
    if (msg.text === "Buyurtma berish") {
      bot.sendMessage(msg.chat.id, "📞 Telefon: +998900388780\n\n 📲 Telegram: @Nargiza8087");
    }
  });
};
