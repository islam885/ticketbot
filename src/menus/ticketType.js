const { ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } = require('discord.js');
const { t } = require('../utils/i18n');

module.exports = {
    id: 'ticket_type_select',
    async execute(interaction) {
        const type = interaction.values[0];
        const guildId = interaction.guildId;

        const modal = new ModalBuilder()
            .setCustomId(`ticket_modal_${type}`)
            .setTitle(await t(guildId, 'MODAL_TITLE'));

        const titleInput = new TextInputBuilder()
            .setCustomId('ticket_title')
            .setLabel(await t(guildId, 'MODAL_SUBJECT'))
            .setPlaceholder(await t(guildId, 'MODAL_SUBJECT_PLACEHOLDER'))
            .setStyle(TextInputStyle.Short)
            .setRequired(true);

        const descriptionInput = new TextInputBuilder()
            .setCustomId('ticket_description')
            .setLabel(await t(guildId, 'MODAL_DESC'))
            .setPlaceholder(await t(guildId, 'MODAL_DESC_PLACEHOLDER'))
            .setStyle(TextInputStyle.Paragraph)
            .setRequired(true);

        modal.addComponents(
            new ActionRowBuilder().addComponents(titleInput),
            new ActionRowBuilder().addComponents(descriptionInput)
        );

        await interaction.showModal(modal);
    }
};
