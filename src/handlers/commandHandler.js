const { readdirSync } = require('fs');
const chalk = require('chalk');

module.exports = (client) => {
    const commandFiles = readdirSync('./src/commands').filter(file => file.endsWith('.js'));
    const commandsArray = [];

    for (const file of commandFiles) {
        const command = require(`../commands/${file}`);
        if (command.data && command.execute) {
            client.commands.set(command.data.name, command);
            commandsArray.push(command.data.toJSON());
            console.log(chalk.green(`[COMMAND] Loaded: ${command.data.name}`));
        }
    }

    client.on('ready', async () => {
        try {
            await client.application.commands.set(commandsArray);
            console.log(chalk.cyan(`[SYSTEM] Slash commands registered successfully.`));
        } catch (error) {
            console.error(chalk.red('[ERROR] Failed to register slash commands:'), error);
        }
    });
};
