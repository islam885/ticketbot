const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, SlashCommandBuilder } = require('discord.js');
const embeds = require('../utils/embeds');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Show all available commands'),

    async execute(interaction, client) {
        const helpEmbed = embeds.premium('📖 Меню помощи', 'Список всех доступных категорий и команд.')
            .addFields(
                { name: '🎫 Основное', value: '`/setup`, `/stats`, `/config`', inline: true },
                { name: '🛡️ Модерация', value: '`/blacklist`, `/unblacklist`', inline: true },
                { name: '❓ Другое', value: '`/help`', inline: true }
            );

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setLabel('Поддержка')
                .setStyle(ButtonStyle.Link)
                .setURL('https://discord.gg/your-invite'),
            new ButtonBuilder()
                .setLabel('Документация')
                .setStyle(ButtonStyle.Link)
                .setURL('https://your-docs.com')
        );

        await interaction.reply({ embeds: [helpEmbed], components: [row] });
    }
};
