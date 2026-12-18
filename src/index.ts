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

app.message(/Thx Q/i, async ({ message, say }) => {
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

app.message(/UwU/i, async ({ message, say }) => {
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say({
      text: 'UwU :3',
      thread_ts: message.thread_ts || message.ts
    });
    await react(message, "heart");
  }
});

// Coinflip
app.message(/^!coinflip(?:\s+(heads|tails))?\b/i, async ({ message, context, say }) => {
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    const guess = context.matches[1] ? context.matches[1].toLowerCase() : 'heads';

    const result = Math.random() < 0.5 ? 'heads' : 'tails';
    const emoji = result === 'heads' ? 'coinheads' : 'cointails';
    const won = guess === result;

    const resultLabel = result.charAt(0).toUpperCase() + result.slice(1);
    const outcomeText = won ? 'you win keep your RAM :sob: ' : 'you lose, I take your RAM :ramm: !';

    await say({
      text: `Got ${resultLabel}, ${outcomeText}`,
      thread_ts: message.thread_ts || message.ts,
    });

    await react(message, emoji);
  }
});


  await app.start(process.env.PORT || 3000);

  app.logger.info("QBot is running!");
})();

