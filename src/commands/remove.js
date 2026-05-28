const { SlashCommandBuilder } = require('discord.js');
const embeds = require('../utils/embeds');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('remove')
        .setDescription('Remove a user from the ticket')
        .addUserOption(option => option.setName('user').setDescription('User to remove').setRequired(true)),

    async execute(interaction) {
        if (!interaction.channel.isThread()) {
            return interaction.reply({ content: 'Эта команда может быть использована только в тикете (ветке).', ephemeral: true });
        }

        const user = interaction.options.getUser('user');
        await interaction.channel.members.remove(user.id);

        await interaction.reply({ embeds: [embeds.success(`Пользователь ${user} удален из тикета.`)] });
    }
};
