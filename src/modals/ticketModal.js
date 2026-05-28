const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const db = require('../utils/database');
const embeds = require('../utils/embeds');
const logger = require('../utils/logger');
const { t } = require('../utils/i18n');

module.exports = {
    id: 'ticket_modal_',
    async execute(interaction) {
        const type = interaction.customId.replace('ticket_modal_', '');
        const title = interaction.fields.getTextInputValue('ticket_title');
        const description = interaction.fields.getTextInputValue('ticket_description');
        const guildId = interaction.guildId;

        const settings = await db.settings.get(guildId);
        if (!settings || !settings.reviewChannelId) {
            return interaction.reply({ content: 'System not configured.', ephemeral: true });
        }

        const reviewChannel = interaction.guild.channels.cache.get(settings.reviewChannelId);
        if (!reviewChannel) return interaction.reply({ content: 'Review channel not found.', ephemeral: true });

        const ticketId = Date.now().toString();

        const reviewEmbed = embeds.info(await t(guildId, 'NEW_APPLICATION_TITLE'), '...')
            .addFields(
                { name: await t(guildId, 'USER'), value: `${interaction.user.tag} (${interaction.user.id})`, inline: true },
                { name: await t(guildId, 'TICKET_ID'), value: ticketId, inline: true },
                { name: await t(guildId, 'TYPE'), value: type, inline: true },
                { name: await t(guildId, 'SUBJECT'), value: title },
                { name: await t(guildId, 'DESCRIPTION'), value: description }
            )
            .setThumbnail(interaction.user.displayAvatarURL());

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder().setCustomId(`accept_ticket_${ticketId}`).setLabel(await t(guildId, 'ACCEPT')).setStyle(ButtonStyle.Success).setEmoji('✅'),
            new ButtonBuilder().setCustomId(`reject_ticket_${ticketId}`).setLabel(await t(guildId, 'REJECT')).setStyle(ButtonStyle.Danger).setEmoji('❌'),
            new ButtonBuilder().setCustomId(`user_profile_${interaction.user.id}`).setLabel(await t(guildId, 'PROFILE')).setStyle(ButtonStyle.Secondary).setEmoji('👤'),
            new ButtonBuilder().setCustomId(`user_history_${interaction.user.id}`).setLabel(await t(guildId, 'HISTORY')).setStyle(ButtonStyle.Secondary).setEmoji('📄')
        );

        await reviewChannel.send({ embeds: [reviewEmbed], components: [row] });

        await db.tickets.set(ticketId, {
            id: ticketId,
            userId: interaction.user.id,
            guildId: interaction.guildId,
            title,
            description,
            type,
            status: 'pending',
            createdAt: new Date().toISOString()
        });

        await interaction.reply({
            embeds: [embeds.success(await t(guildId, 'APPLICATION_SENT'))],
            ephemeral: true
        });

        await logger.log(`Ticket application ${ticketId} created by ${interaction.user.tag}`, 'TICKET');
    }
};
