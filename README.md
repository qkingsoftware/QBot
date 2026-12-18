# QBot

Hi this is the repo for QBot.
QBot is a really simple slack bot I've made for my personal channel and the advent challenge.
QBot is a bot that loves RAM and is really funny!

## Features

1. Welcomer!
A very nice welcome when you join the channel!

2. Keywords response with reaction
The bot loves ram, so try mentioning that or reading through the code, I dont want to spoiler too much.

3. Coinflip
Use !coinflip heads/tails to flip a coin! Its fun!

## Running it

Clone the repo and make sure you have nodejs installed.
Run `npm install`
after that make a .env file with the following contents you have to fill in.
```env
SLACK_SIGNING_SECRET=
CHANNEL_ID=
SLACK_BOT_TOKEN=
```
After that you can run `npm run dev`

Make sure the bot has the following OAuth permissions:
channels:history
channels:read
chat:write
commands
groups:read
mpim:read
reactions:read
reactions:write

Also configure the event url to a public url to make the bot work.

