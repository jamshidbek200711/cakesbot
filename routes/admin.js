const db = require("../db");
const { ADMIN_ID } = require("../config");

module.exports = (bot) => {
  bot.onText(/\/admin/, (msg) => {
//    if (msg.chat.id !== ADMIN_ID) return bot.sendMessage(msg.chat.id, "❌ Siz admin emassiz!");
       
    bot.sendMessage(msg.chat.id, "🔐 Admin panel:", {
      reply_markup: {
        keyboard: [
          ["👥 Foydalanuvchilar soni"],
          ["📢 Send All"],
          ["⬅️ Orqaga"],
        ],
        resize_keyboard: true,
      },
    });
  });

  // 👥 Foydalanuvchilar soni
  bot.on("message", (msg) => {
    if (msg.text === "👥 Foydalanuvchilar soni" && msg.chat.id === ADMIN_ID) {
      db.get("SELECT COUNT(*) as count FROM users", [], (err, row) => {
        bot.sendMessage(msg.chat.id, `👥 Bot foydalanuvchilari: ${row.count} ta`);
      });
    }

    // 📢 Send All (simple version: faqat text yuboradi)
    if (msg.text === "📢 Send All" && msg.chat.id === ADMIN_ID) {
      bot.sendMessage(msg.chat.id, "📩 Yuboriladigan xabarni yozing:");
      
      bot.once("message", (newMsg) => {
        db.all("SELECT id FROM users", [], (err, rows) => {
          rows.forEach((u) => {
            bot.sendMessage(u.id, `📢 ${newMsg.text}`);
          });
        });
      });
    }
  });
};
