const { readdirSync } = require('fs');
const chalk = require('chalk');

module.exports = (client) => {
    const eventFiles = readdirSync('./src/events').filter(file => file.endsWith('.js'));

    for (const file of eventFiles) {
        const event = require(`../events/${file}`);
        if (event.name && event.execute) {
            if (event.once) {
                client.once(event.name, (...args) => event.execute(...args, client));
            } else {
                client.on(event.name, (...args) => event.execute(...args, client));
            }
            console.log(chalk.yellow(`[EVENT] Loaded: ${event.name}`));
        }
    }
};
