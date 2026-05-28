const { ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } = require('discord.js');

module.exports = {
    id: 'add_member_',
    async execute(interaction) {
        const ticketId = interaction.customId.replace('add_member_', '');

        const modal = new ModalBuilder()
            .setCustomId(`add_member_modal_${ticketId}`)
            .setTitle('Добавление участника');

        const userIdInput = new TextInputBuilder()
            .setCustomId('user_id')
            .setLabel('ID Пользователя')
            .setPlaceholder('Введите ID пользователя для добавления')
            .setStyle(TextInputStyle.Short)
            .setRequired(true);

        modal.addComponents(new ActionRowBuilder().addComponents(userIdInput));

        await interaction.showModal(modal);
    }
};
