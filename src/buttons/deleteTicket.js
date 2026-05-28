const embeds = require('../utils/embeds');
const logger = require('../utils/logger');
const db = require('../utils/database');

module.exports = {
    id: 'delete_ticket_',
    async execute(interaction) {
        const ticketId = interaction.customId.replace('delete_ticket_', '');

        await interaction.reply({ embeds: [embeds.info('🗑️ Удаление', 'Тикет будет удален через 5 секунд...')] });

        setTimeout(async () => {
            try {
                const thread = interaction.channel;
                await thread.delete();
                await logger.log(`Ticket ${ticketId} deleted by ${interaction.user.tag}`, 'TICKET');
            } catch (error) {
                console.error('Delete Error:', error);
            }
        }, 5000);
    }
};
