const fs = require("fs");
const path = require("path");

const adminID = 5302582529; // 🔑 o'zingizning admin IDingizni yozing
let usersData = []; // foydalanuvchilarni saqlash uchun massiv
let isSending = false;

module.exports = (bot) => {
  // --- foydalanuvchini ro'yxatga olish
  bot.on("message", (msg) => {
    const chatId = msg.chat.id;

    // agar bu user bazada bo'lmasa, qo'shamiz
    if (!usersData.find((u) => u.id === chatId)) {
      usersData.push({  
        id: chatId,
        name: msg.from.first_name || "NoName",
        username: msg.from.username || "NoUsername",
      });

      // bazani faylga yozib qo'yish
      const filePath = path.resolve("users.json");
      fs.writeFileSync(filePath, JSON.stringify(usersData, null, 2));
    }
  });

  // --- /admin komandasi
  bot.onText(/\/admin/, (msg) => {
    if (msg.chat.id === adminID) {
      const option = {
        reply_to_message_id: msg.message_id,
        parse_mode: "markdown",
        reply_markup: JSON.stringify({
          resize_keyboard: true,
          keyboard: [["📣 Elon berish."]],
        }),
      };

      bot.sendMessage(adminID, "🔐 Admin paneliga xush kelibsiz.", option);
    } else {
      bot.sendMessage(msg.chat.id, "❌ Bu buyruq faqat admin uchun.");
    }
  });

  // --- Admin panel xabarlari
  bot.on("message", (msg) => {
    const chatId = msg.chat.id;
    const text = msg.text;

    // 📣 Send to all bosilganda
    if (text === "📣 Elon berish." && chatId === adminID) {
      isSending = true;
      return bot.sendMessage(
        adminID,
        "📢 Keyingi yuboriladigan xabar barcha foydalanuvchilarga jo‘natiladi."
      );
    }

    // faqat admin va `isSending = true` bo'lsa
    if (isSending && chatId === adminID) {
      isSending = false;

      usersData.forEach((u) => {
        if (!u.id) return;

        if (msg.text) {
          bot.sendMessage(u.id, msg.text).catch(() => {});
        } else if (msg.photo) {
          bot.sendPhoto(u.id, msg.photo[msg.photo.length - 1].file_id, {
            caption: msg.caption || "",
          }).catch(() => {});
        } else if (msg.video) {
          bot.sendVideo(u.id, msg.video.file_id, {
            caption: msg.caption || "",
          }).catch(() => {});
        } else if (msg.document) {
          bot.sendDocument(u.id, msg.document.file_id, {
            caption: msg.caption || "",
          }).catch(() => {});
        } else if (msg.audio) {
          bot.sendAudio(u.id, msg.audio.file_id, {
            caption: msg.caption || "",
          }).catch(() => {});
        } else if (msg.voice) {
          bot.sendVoice(u.id, msg.voice.file_id, {
            caption: msg.caption || "",
          }).catch(() => {});
        } else if (msg.sticker) {
          bot.sendSticker(u.id, msg.sticker.file_id).catch(() => {});
        } else if (msg.location) {
          bot.sendLocation(
            u.id,
            msg.location.latitude,
            msg.location.longitude
          ).catch(() => {});
        } else if (msg.contact) {
          bot.sendContact(
            u.id,
            msg.contact.phone_number,
            msg.contact.first_name
          ).catch(() => {});
        } else if (msg.poll) {
          bot.sendPoll(
            u.id,
            msg.poll.question,
            msg.poll.options.map((opt) => opt.text)
          ).catch(() => {});
        } else if (msg.venue) {
          bot.sendVenue(
            u.id,
            msg.venue.location.latitude,
            msg.venue.location.longitude,
            msg.venue.title,
            msg.venue.address
          ).catch(() => {});
        } else if (msg.animation) {
          bot.sendAnimation(u.id, msg.animation.file_id, {
            caption: msg.caption || "",
          }).catch(() => {});
        }
      });

      return bot.sendMessage(adminID, "✅ Xabar barcha foydalanuvchilarga yuborildi.");
    }
  });
};
