const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const db = require('../utils/database');
const embeds = require('../utils/embeds');
const logger = require('../utils/logger');

module.exports = {
    id: 'reject_modal_',
    async execute(interaction) {
        const ticketId = interaction.customId.replace('reject_modal_', '');
        const reason = interaction.fields.getTextInputValue('reject_reason');
        const ticketData = await db.tickets.get(ticketId);

        if (!ticketData) return interaction.reply({ content: 'Данные тикета не найдены.', ephemeral: true });

        const user = await interaction.client.users.fetch(ticketData.userId).catch(() => null);

        ticketData.status = 'rejected';
        ticketData.rejectedBy = interaction.user.id;
        ticketData.rejectReason = reason;
        ticketData.rejectedAt = new Date().toISOString();
        await db.tickets.set(ticketId, ticketData);

        await interaction.update({
            embeds: [interaction.message.embeds[0].setColor('#ED4245').addFields({ name: '❌ Причина отклонения', value: reason })],
            components: [new ActionRowBuilder().addComponents(
                new ButtonBuilder().setCustomId('rejected').setLabel(`Отклонено (${interaction.user.tag})`).setStyle(ButtonStyle.Danger).setDisabled(true)
            )]
        });

        await logger.log(`Ticket ${ticketId} rejected by ${interaction.user.tag} for: ${reason}`, 'TICKET');

        if (user) {
            try {
                const rejectEmbed = embeds.error('Администратор отклонил вашу заявку')
                    .addFields(
                        { name: '👤 Кто отклонил', value: interaction.user.tag, inline: true },
                        { name: '📅 Дата', value: new Date().toLocaleDateString(), inline: true },
                        { name: '📝 Причина', value: reason }
                    );
                await user.send({ embeds: [rejectEmbed] });
            } catch (e) {}
        }
    }
};
