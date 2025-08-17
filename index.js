const TelegramBot = require("node-telegram-bot-api");
const { BOT_TOKEN } = require("./config");

// Botni ishga tushirish
const bot = new TelegramBot(BOT_TOKEN, { polling: true });

// Route’larni ulash
require("./routes/start")(bot);
require("./routes/products")(bot);
require("./routes/info")(bot);
require("./routes/admin")(bot);

console.log("✅ Nargiza's Cakes bot ishga tushdi...");
