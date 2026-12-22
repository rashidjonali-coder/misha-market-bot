const { Telegraf } = require("telegraf");
const http = require("http");

const token = process.env.BOT_TOKEN;

if (!token) {
  throw new Error("BOT_TOKEN sozlanmagan!");
}

const bot = new Telegraf(token);

bot.start((ctx) => {
  ctx.reply(
    "Assalomu alaykum! 🛒\n\n" +
    "MISHA MARKET onlayn supermarketiga xush kelibsiz! 💚\n\n" +
    "Tez orada buyurtma berishingiz mumkin!"
  );
});

bot.help((ctx) => {
  ctx.reply("MISHA MARKET yordam xizmati. 💚");
});

const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end("MISHA MARKET ishlayapti!");
});

const port = process.env.PORT || 3000;

server.listen(port, () => {
  console.log("Server ishga tushdi!");
});

bot.launch();