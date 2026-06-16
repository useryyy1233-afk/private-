const config = require('./config');
const { Client, GatewayIntentBits, Collection } = require('discord.js');
const fs = require('fs');
const path = require('path');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.MessageContent,
  ]
});

// ===== منع الكراش من أي خطأ غير متوقع =====
process.on('unhandledRejection', (error) => {
  const msg = error?.message || String(error);
  if (msg.includes('Unknown interaction') || msg.includes('already been sent')) return;
  console.error('[unhandledRejection]', msg);
});
process.on('uncaughtException', (error) => {
  console.error('[uncaughtException]', error?.message || error);
});
client.on('error', (error) => {
  const msg = error?.message || String(error);
  if (msg.includes('Unknown interaction') || msg.includes('already been sent')) return;
  console.error('[ClientError]', msg);
});

client.commands = new Collection();

// تحميل الكوماندات
const commandsPath = path.join(__dirname, 'src', 'commands');
for (const file of fs.readdirSync(commandsPath).filter(f => f.endsWith('.js'))) {
  const command = require(path.join(commandsPath, file));
  if (command.data) client.commands.set(command.data.name, command);
}

// تحميل الإيفينتات
const eventsPath = path.join(__dirname, 'src', 'events');
for (const file of fs.readdirSync(eventsPath).filter(f => f.endsWith('.js'))) {
  const event = require(path.join(eventsPath, file));
  client[event.once ? 'once' : 'on'](event.name, (...args) => event.execute(...args, client));
}

require('./src/handlers/polling');

client.login(config.bot.token).catch(console.error);
