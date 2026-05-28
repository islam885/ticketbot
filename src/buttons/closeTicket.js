const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const db = require('../utils/database');
const embeds = require('../utils/embeds');
const logger = require('../utils/logger');

module.exports = {
    id: 'close_ticket_',
    async execute(interaction) {
        const ticketId = interaction.customId.replace('close_ticket_', '');
        const ticketData = await db.tickets.get(ticketId);

        if (!ticketData) return interaction.reply({ content: 'Данные тикета не найдены.', ephemeral: true });
        if (ticketData.status === 'closed') return interaction.reply({ content: 'Тикет уже закрыт.', ephemeral: true });

        ticketData.status = 'closed';
        ticketData.closedBy = interaction.user.id;
        ticketData.closedAt = new Date().toISOString();
        await db.tickets.set(ticketId, ticketData);

        await interaction.reply({ embeds: [embeds.info('🔒 Тикет закрыт', `Тикет был закрыт администратором <@${interaction.user.id}>`)] });

        const thread = interaction.channel;
        if (thread.isThread()) {
            await thread.setArchived(true);
        }

        await logger.log(`Ticket ${ticketId} closed by ${interaction.user.tag}`, 'TICKET');

        const user = await interaction.client.users.fetch(ticketData.userId).catch(() => null);
        if (user) {
            try {
                await user.send({ embeds: [embeds.info('🔒 Ваш тикет закрыт', 'Ваш тикет был успешно закрыт. Если у вас остались вопросы, вы можете создать новую заявку.')] });
            } catch (e) {}
        }
    }
};
