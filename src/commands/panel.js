const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('panel')
        .setDescription('Send the ticket panel (Manual)'),

    async execute(interaction) {
        const setup = require('./setup');
        // Simple redirect to a modified version of setup or just send the panel
        // For simplicity, we reuse logic from setup but skip the DB update if preferred
        // However, the user asked for /panel separately.

        const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
        const embeds = require('../utils/embeds');

        const panelEmbed = embeds.premium(
            '🎫 Система тикетов',
            'Нажмите кнопку ниже, чтобы создать тикет.\nАдминистрация ответит вам максимально быстро.'
        );

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId('create_ticket')
                .setLabel('Создать тикет')
                .setEmoji('🎫')
                .setStyle(ButtonStyle.Primary)
        );

        await interaction.channel.send({ embeds: [panelEmbed], components: [row] });
        await interaction.reply({ content: 'Панель отправлена.', ephemeral: true });
    }
};
