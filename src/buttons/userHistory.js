const db = require('../utils/database');
const embeds = require('../utils/embeds');

module.exports = {
    id: 'user_history_',
    async execute(interaction) {
        const userId = interaction.customId.replace('user_history_', '');
        const tickets = await db.tickets.all();
        const userTickets = Object.values(tickets).filter(t => t.userId === userId);

        if (userTickets.length === 0) {
            return interaction.reply({ content: 'У этого пользователя нет истории тикетов.', ephemeral: true });
        }

        const history = userTickets.slice(-10).map(t => {
            const statusEmoji = t.status === 'open' ? '🟢' : t.status === 'closed' ? '🔴' : '❌';
            return `${statusEmoji} **${t.title}** (${t.id}) - *${t.status}*`;
        }).join('\n');

        const historyEmbed = embeds.info(`📄 История тикетов`, `Последние 10 тикетов пользователя <@${userId}>.`)
            .setDescription(history || 'Нет данных');

        await interaction.reply({ embeds: [historyEmbed], ephemeral: true });
    }
};
