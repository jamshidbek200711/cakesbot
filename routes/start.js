module.exports = (bot) => {
  bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    const name = msg.from.first_name;


    bot.sendMessage(
      chatId,
      `Salom ${name}! 😊 "Nargiza's Cakes" botiga xush kelibsiz.`,
      {
        reply_markup: {
          keyboard: [
            ["🍰 Mahsulotlar", "ℹ️ Biz haqimizda"],
            ["Buyurtma berish"],
          ],
          resize_keyboard: true,
        },
      }
    );
  });
};
