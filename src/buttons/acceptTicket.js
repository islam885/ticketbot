const { ActionRowBuilder, ButtonBuilder, ButtonStyle, ChannelType } = require('discord.js');
const db = require('../utils/database');
const embeds = require('../utils/embeds');
const logger = require('../utils/logger');
const { t } = require('../utils/i18n');

module.exports = {
    id: 'accept_ticket_',
    async execute(interaction) {
        const guildId = interaction.guildId;
        const ticketId = interaction.customId.replace('accept_ticket_', '');
        const ticketData = await db.tickets.get(ticketId);

        if (!ticketData) return interaction.reply({ content: 'Data not found.', ephemeral: true });
        if (ticketData.status !== 'pending') return interaction.reply({ content: 'Already processed.', ephemeral: true });

        const settings = await db.settings.get(guildId);
        const user = await interaction.client.users.fetch(ticketData.userId).catch(() => null);

        if (!user) return interaction.reply({ content: 'User not found.', ephemeral: true });

        const reviewChannel = interaction.channel;
        const thread = await reviewChannel.threads.create({
            name: `ticket-${user.username}`,
            autoArchiveDuration: 10080,
            type: ChannelType.PrivateThread,
            reason: `Ticket accepted by ${interaction.user.tag}`
        });

        await thread.members.add(user.id);
        await thread.members.add(interaction.user.id);

        ticketData.status = 'open';
        ticketData.threadId = thread.id;
        ticketData.acceptedBy = interaction.user.id;
        ticketData.acceptedAt = new Date().toISOString();
        await db.tickets.set(ticketId, ticketData);

        const ticketEmbed = embeds.premium(await t(guildId, 'TICKET_CREATED_TITLE'), await t(guildId, 'TICKET_CREATED_DESC'))
            .addFields(
                { name: await t(guildId, 'USER'), value: `<@${user.id}>`, inline: true },
                { name: await t(guildId, 'TYPE'), value: ticketData.type, inline: true },
                { name: await t(guildId, 'SUBJECT'), value: ticketData.title },
                { name: await t(guildId, 'DESCRIPTION'), value: ticketData.description }
            );

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder().setCustomId(`close_ticket_${ticketId}`).setLabel(await t(guildId, 'CLOSE')).setStyle(ButtonStyle.Danger).setEmoji('🔒'),
            new ButtonBuilder().setCustomId(`add_member_${ticketId}`).setLabel(await t(guildId, 'ADD')).setStyle(ButtonStyle.Secondary).setEmoji('👥'),
            new ButtonBuilder().setCustomId(`rename_ticket_${ticketId}`).setLabel(await t(guildId, 'RENAME')).setStyle(ButtonStyle.Secondary).setEmoji('📝'),
            new ButtonBuilder().setCustomId(`export_ticket_${ticketId}`).setLabel(await t(guildId, 'EXPORT')).setStyle(ButtonStyle.Secondary).setEmoji('📂'),
            new ButtonBuilder().setCustomId(`delete_ticket_${ticketId}`).setLabel(await t(guildId, 'DELETE')).setStyle(ButtonStyle.Danger).setEmoji('🗑️')
        );

        await thread.send({ content: `<@${user.id}> <@&${settings.supportRoleId}>`, embeds: [ticketEmbed], components: [row] });

        await interaction.update({
            embeds: [interaction.message.embeds[0].setColor('#57F287')],
            components: [new ActionRowBuilder().addComponents(
                new ButtonBuilder().setCustomId('accepted').setLabel(`Accepted (${interaction.user.tag})`).setStyle(ButtonStyle.Success).setDisabled(true)
            )]
        });

        await logger.log(`Ticket ${ticketId} accepted by ${interaction.user.tag}`, 'TICKET');
    }
};
