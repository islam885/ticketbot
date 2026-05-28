const { SlashCommandBuilder } = require('discord.js');
const embeds = require('../utils/embeds');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('rename')
        .setDescription('Rename the ticket')
        .addStringOption(option => option.setName('name').setDescription('New name').setRequired(true)),

    async execute(interaction) {
        if (!interaction.channel.isThread()) {
            return interaction.reply({ content: 'Эта команда может быть использована только в тикете (ветке).', ephemeral: true });
        }

        const newName = interaction.options.getString('name');
        await interaction.channel.setName(newName);

        await interaction.reply({ embeds: [embeds.success(`Тикет переименован в: **${newName}**`)] });
    }
};
