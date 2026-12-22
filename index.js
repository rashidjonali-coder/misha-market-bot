const { Telegraf } = require("telegraf");

const token = process.env.BOT_TOKEN;

if (!token) {
  throw new Error("BOT_TOKEN sozlanmagan!");
}

const bot = new Telegraf(token);

bot.start((ctx) => {
  ctx.reply(
    "Assalomu alaykum! 🛒\n\n" +
    "MISHA MARKET onlayn supermarketiga xush kelibsiz! 💚\n\n" +
    "Bizda ichimliklar, shirinliklar va oziq-ovqat mahsulotlari bo‘ladi.\n\n" +
    "Tez orada buyurtma berishingiz mumkin!"
  );
});

bot.help((ctx) => {
  ctx.reply("MISHA MARKET yordam xizmati. 💚");
});

bot.launch();

console.log("MISHA MARKET bot ishga tushdi!");