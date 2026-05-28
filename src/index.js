const { Client, GatewayIntentBits, Collection, Partials, ActivityType } = require('discord.js');
const config = require('./configs/config');
const { readdirSync } = require('fs');
const chalk = require('chalk');
const db = require('./utils/database');
const logger = require('./utils/logger');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.DirectMessages
    ],
    partials: [Partials.Channel, Partials.Message, Partials.User]
});

client.commands = new Collection();
client.buttons = new Collection();
client.modals = new Collection();
client.menus = new Collection();

// ASCII Art Logo
console.log(chalk.blue(`
  _______ _      _        _     ____        _
 |__   __(_)    | |      | |   |  _ \\      | |
    | |   _  ___| | _____| |_  | |_) | ___ | |_
    | |  | |/ __| |/ / _ \\ __| |  _ < / _ \\| __|
    | |  | | (__|   <  __/ |_  | |_) | (_) | |_
    |_|  |_|\\___|_|\\_\\___|\\__| |____/ \\___/ \\__|
`));
console.log(chalk.cyan('--- Ticket Bot System - Premium Edition ---'));

const handlers = readdirSync('./src/handlers').filter(file => file.endsWith('.js'));
for (const file of handlers) {
    require(`./handlers/${file}`)(client);
}

client.once('ready', () => {
    console.log(chalk.green(`[SYSTEM] Logged in as ${client.user.tag}`));

    // Status Rotation
    const statuses = [
        { name: '🎫 Создать тикет', type: ActivityType.Watching },
        { name: '🛠️ Поддержка 24/7', type: ActivityType.Listening },
        { name: '🚀 Premium System', type: ActivityType.Playing }
    ];

    let i = 0;
    setInterval(() => {
        client.user.setActivity(statuses[i]);
        i = (i + 1) % statuses.length;
    }, 10000);
});

client.login(config.token).catch(err => {
    console.error(chalk.red('[ERROR] Failed to login:'), err);
});

// Anti-crash
process.on('unhandledRejection', (reason, promise) => {
    console.error(chalk.red('[ANTI-CRASH] Unhandled Rejection:'), reason);
});
process.on('uncaughtException', (err, origin) => {
    console.error(chalk.red('[ANTI-CRASH] Uncaught Exception:'), err);
});
