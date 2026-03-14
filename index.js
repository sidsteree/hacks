require('dotenv').config();

const path = require('path');
const { Client, Collection, GatewayIntentBits } = require('discord.js');
const { token, clientId, guildId } = require('./config/config');
const { loadCommands } = require('./utils/commandLoader');
const { loadEvents } = require('./utils/eventLoader');
const { registerCommands } = require('./utils/registerCommands');

// Create the client with only the intents we need.
const client = new Client({ intents: [GatewayIntentBits.Guilds] });
client.commands = new Collection();

// Load commands into memory and register them with Discord.
const { commands, commandData } = loadCommands(path.join(__dirname, 'commands'));
client.commands = commands;
registerCommands(commandData);

// Wire up event handlers from the /events folder.
loadEvents(client, path.join(__dirname, 'events'));

if (!token) {
  console.error('Missing BOT_TOKEN in .env.');
  process.exit(1);
}

if (!clientId) {
  console.error('Missing CLIENT_ID in .env.');
  process.exit(1);
}

console.log('Starting Hacks Manager...');
if (guildId) {
  console.log(`Registering commands for guild ${guildId} (fast refresh).`);
} else {
  console.log('Registering global commands (may take up to 1 hour to appear).');
}

client.login(token);
