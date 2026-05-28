const { ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } = require('discord.js');

module.exports = {
    id: 'rename_ticket_',
    async execute(interaction) {
        const ticketId = interaction.customId.replace('rename_ticket_', '');

        const modal = new ModalBuilder()
            .setCustomId(`rename_modal_${ticketId}`)
            .setTitle('Переименование тикета');

        const nameInput = new TextInputBuilder()
            .setCustomId('new_name')
            .setLabel('Новое название')
            .setPlaceholder('Введите новое название тикета')
            .setStyle(TextInputStyle.Short)
            .setRequired(true);

        modal.addComponents(new ActionRowBuilder().addComponents(nameInput));

        await interaction.showModal(modal);
    }
};
