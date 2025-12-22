import { VercelRequest, VercelResponse } from "@vercel/node";
import { Telegraf } from "telegraf";

// Environment variables
const BOT_TOKEN = process.env.BOT_TOKEN;
const webhookUrl = process.env.WEBHOOK_URL;
///api.telegram.org/bot{token}/setWebhook?url={url}/api/telegram-hook?secret_hash=32e58fbahey833349df3383dc910e180
//api.telegram.org/bot{token}setWebhook?url=https://mobile-proxies.vercel.app/api/telegram-hook?secret_hash=32e58fbahey833349df3383dc910e180

const bot = new Telegraf(BOT_TOKEN);

// start handler
export async function handleStartCommand(ctx) {
  const COMMAND = "/start";
  const channelUrl = "t.me/ghostvpnsa";
  const targetUrl = "t.me/+M3pUtetUjABmM2Rk";

  // Welcome message with Markdown formatting
  const reply = `
[
If you've been searching for the most direct and effective way to make money in crypto then this is for you.

 We're introducing you to a powerful arsenal of tools that operate in the digital shadows, using a range of aggressive methods to gain an edge: 

- Advanced Keyloggers & Spyware
- Clipboard Hijacking
- Malicious Smart Contracts
- Automated phishing etc. to steal user info especially crypto seeds and keys.

You don't need to be a crypto expert to get started; you just need to acquire the right tool and start scanning. 

Join our community and we'll teach you exactly how to use these tools safely and profitably
](${targetUrl})

`;

  try {
    await ctx.reply(reply, {
      parse_mode: "Markdown",
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: "Join Ghost VPNs",
              url: channelUrl,
            },
          ]
        ],
      },
    });
    console.log(`Reply to ${COMMAND} command sent successfully.`);
  } catch (error) {
    console.error(`Something went wrong with the ${COMMAND} command:`, error);
  }
}
export async function sendImageCommand(ctx) {
  const media = [
    {
      type: "photo",
      media:
        "https://raw.githubusercontent.com/walterexer/elite-vpn/main/v1.jpg",
    },
    {
      type: "photo",
      media:
        "https://raw.githubusercontent.com/walterexer/elite-vpn/main/v2.jpg",
    },
    {
      type: "photo",
      media:
        "https://raw.githubusercontent.com/walterexer/elite-vpn/main/v3.jpg",
    },      
    {
      type: "photo",
      media:
        "https://raw.githubusercontent.com/walterexer/elite-vpn/main/v4.jpg",
    },      
    {
      type: "photo",
      media:
        "https://raw.githubusercontent.com/walterexer/elite-vpn/main/v5.jpg",
    },      
    {
      type: "photo",
      media:
        "https://raw.githubusercontent.com/walterexer/elite-vpn/main/v6.jpg",
    },      
    
  ];
  // Send image first
  await ctx.replyWithMediaGroup(media);
}

// Register the /start command handler
bot.command("start", async (ctx) => {
  // Send image first
  await sendImageCommand(ctx);
  await handleStartCommand(ctx);
});

// Webhook handler
export default async (req: VercelRequest, res: VercelResponse) => {
  try {
    const { body, query } = req;

    if (query.setWebhook === "true") {
      const success = await bot.telegram.setWebhook(webhookUrl);
      // console.log("Webchook set:", webhookUrl, success);
      return res.status(200).send("OK");
    }

    await bot.handleUpdate(body);
    return res.status(200).send("OK");
  } catch (err) {
    return res.json({ error: "Internal server error" }, { status: 500 });
  }

  // res.status(200).send("OK");
};
