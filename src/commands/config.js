const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const db = require('../utils/database');
const embeds = require('../utils/embeds');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('config')
        .setDescription('View current ticket system configuration')
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

    async execute(interaction) {
        const settings = await db.settings.get(interaction.guildId);

        if (!settings) {
            return interaction.reply({ embeds: [embeds.error('Система еще не настроена. Используйте `/setup`.')], ephemeral: true });
        }

        const configEmbed = embeds.info('⚙️ Конфигурация системы', 'Текущие настройки системы тикетов.')
            .addFields(
                { name: '📺 Канал панели', value: `<#${settings.panelChannelId}>`, inline: true },
                { name: '📜 Канал логов', value: `<#${settings.logsChannelId}>`, inline: true },
                { name: '📥 Канал проверки', value: `<#${settings.reviewChannelId}>`, inline: true },
                { name: '🛡️ Роль админа', value: `<@&${settings.adminRoleId}>`, inline: true },
                { name: '🛠️ Роль поддержки', value: `<@&${settings.supportRoleId}>`, inline: true }
            );

        await interaction.reply({ embeds: [configEmbed], ephemeral: true });
    }
};
