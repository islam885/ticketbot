const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const chalk = require('chalk');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('reload')
        .setDescription('Reload a command')
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addStringOption(option => option.setName('command').setDescription('The command to reload').setRequired(true)),

    async execute(interaction) {
        const commandName = interaction.options.getString('command').toLowerCase();
        const command = interaction.client.commands.get(commandName);

        if (!command) {
            return interaction.reply({ content: `Команда \`${commandName}\` не найдена.`, ephemeral: true });
        }

        delete require.cache[require.resolve(`./${commandName}.js`)];

        try {
            const newCommand = require(`./${commandName}.js`);
            interaction.client.commands.set(newCommand.data.name, newCommand);
            await interaction.reply({ content: `Команда \`${newCommand.data.name}\` была перезагружена!`, ephemeral: true });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: `Ошибка при перезагрузке команды \`${commandName}\`:\n\`${error.message}\``, ephemeral: true });
        }
    }
};
