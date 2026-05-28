const { ActionRowBuilder, ButtonBuilder, ButtonStyle, ModalBuilder, TextInputBuilder, TextInputStyle } = require('discord.js');
const db = require('../utils/database');
const embeds = require('../utils/embeds');
const logger = require('../utils/logger');

module.exports = {
    id: 'reject_ticket_',
    async execute(interaction) {
        const ticketId = interaction.customId.replace('reject_ticket_', '');

        const modal = new ModalBuilder()
            .setCustomId(`reject_modal_${ticketId}`)
            .setTitle('Отклонение заявки');

        const reasonInput = new TextInputBuilder()
            .setCustomId('reject_reason')
            .setLabel('Причина отклонения')
            .setPlaceholder('Введите причину...')
            .setStyle(TextInputStyle.Paragraph)
            .setRequired(true);

        modal.addComponents(new ActionRowBuilder().addComponents(reasonInput));

        await interaction.showModal(modal);
    }
};
