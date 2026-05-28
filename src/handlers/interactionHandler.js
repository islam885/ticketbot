const { readdirSync } = require('fs');
const chalk = require('chalk');

module.exports = (client) => {
    // Helper to load interactions
    const loadInteractions = (dir, collection) => {
        const files = readdirSync(`./src/${dir}`).filter(file => file.endsWith('.js'));
        for (const file of files) {
            const interaction = require(`../${dir}/${file}`);
            if (interaction.id && interaction.execute) {
                collection.set(interaction.id, interaction);
                console.log(chalk.cyan(`[INTERACTION] Loaded ${dir}: ${interaction.id}`));
            }
        }
    };

    loadInteractions('buttons', client.buttons);
    loadInteractions('modals', client.modals);
    loadInteractions('menus', client.menus);

    client.on('interactionCreate', async (interaction) => {
        try {
            if (interaction.isChatInputCommand()) {
                const command = client.commands.get(interaction.commandName);
                if (!command) return;
                await command.execute(interaction, client);
            } else if (interaction.isButton()) {
                const button = client.buttons.get(interaction.customId) ||
                               [...client.buttons.values()].find(b => interaction.customId.startsWith(b.id));
                if (!button) return;
                await button.execute(interaction, client);
            } else if (interaction.isModalSubmit()) {
                const modal = client.modals.get(interaction.customId) ||
                              [...client.modals.values()].find(m => interaction.customId.startsWith(m.id));
                if (!modal) return;
                await modal.execute(interaction, client);
            } else if (interaction.isStringSelectMenu()) {
                const menu = client.menus.get(interaction.customId) ||
                             [...client.menus.values()].find(m => interaction.customId.startsWith(m.id));
                if (!menu) return;
                await menu.execute(interaction, client);
            }
        } catch (error) {
            console.error(chalk.red('[INTERACTION ERROR]'), error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'Произошла ошибка при выполнении этой операции.', ephemeral: true }).catch(() => {});
            } else {
                await interaction.reply({ content: 'Произошла ошибка при выполнении этой операции.', ephemeral: true }).catch(() => {});
            }
        }
    });
};
