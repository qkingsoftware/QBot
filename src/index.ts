import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
  app.event("member_joined_channel", async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
      await say(`Welcome <@${event.user}>, give me your RAM!`);
    }
  });

// React helper function  
const react = (message: { channel: string; ts: string }, emoji: string) =>
  app.client.reactions.add({
    channel: message.channel,
    timestamp: message.ts,
    name: emoji.replace(/:/g, ""),
  });

// Fun replies
app.message(/ram/i, async ({ message, say }) => {
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say({
      text: 'GIVE ME THAT',
      thread_ts: message.thread_ts || message.ts
    });
    await react(message, "ramm");
  }
});

app.message(/Thanks Q/i, async ({ message, say }) => {
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say({
      text: 'np :3',
      thread_ts: message.thread_ts || message.ts
    });
    await react(message, "heart");
  }
});

  await app.start(process.env.PORT || 3000);

  app.logger.info("QBot is running!");
})();

