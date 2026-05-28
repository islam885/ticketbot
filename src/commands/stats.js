const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const db = require('../utils/database');
const embeds = require('../utils/embeds');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('stats')
        .setDescription('Show ticket system statistics'),

    async execute(interaction, client) {
        const tickets = await db.tickets.all();
        const ticketsArray = Object.values(tickets);

        const total = ticketsArray.length;
        const open = ticketsArray.filter(t => t.status === 'open').length;
        const closed = ticketsArray.filter(t => t.status === 'closed').length;
        const rejected = ticketsArray.filter(t => t.status === 'rejected').length;
        const users = new Set(ticketsArray.map(t => t.userId)).size;

        const uptime = process.uptime();
        const days = Math.floor(uptime / 86400);
        const hours = Math.floor(uptime / 3600) % 24;
        const minutes = Math.floor(uptime / 60) % 60;
        const seconds = Math.floor(uptime % 60);

        const statsEmbed = embeds.premium('📊 Статистика системы', 'Общая статистика использования системы тикетов.')
            .addFields(
                { name: '🎫 Всего тикетов', value: total.toString(), inline: true },
                { name: '🟢 Активных', value: open.toString(), inline: true },
                { name: '🔴 Закрытых', value: closed.toString(), inline: true },
                { name: '❌ Отклоненных', value: rejected.toString(), inline: true },
                { name: '👤 Пользователей', value: users.toString(), inline: true },
                { name: '⏳ Uptime', value: `${days}d ${hours}h ${minutes}m ${seconds}s`, inline: true }
            );

        await interaction.reply({ embeds: [statsEmbed] });
    }
};
