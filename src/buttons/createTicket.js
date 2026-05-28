const { ActionRowBuilder, StringSelectMenuBuilder } = require('discord.js');
const db = require('../utils/database');
const embeds = require('../utils/embeds');
const { t } = require('../utils/i18n');

module.exports = {
    id: 'create_ticket',
    async execute(interaction) {
        const guildId = interaction.guildId;
        const blacklist = await db.blacklist.get(guildId) || {};
        if (blacklist[interaction.user.id]) {
            return interaction.reply({ embeds: [embeds.error(await t(guildId, 'BLACKLISTED'))], ephemeral: true });
        }

        const tickets = await db.tickets.all();
        const activeTicket = Object.values(tickets).find(t => t.userId === interaction.user.id && (t.status === 'open' || t.status === 'pending'));
        if (activeTicket) {
            return interaction.reply({ embeds: [embeds.error(await t(guildId, 'ALREADY_HAVE_TICKET'))], ephemeral: true });
        }

        const menu = new StringSelectMenuBuilder()
            .setCustomId('ticket_type_select')
            .setPlaceholder(await t(guildId, 'TYPE'))
            .addOptions([
                { label: 'Жалоба / Complaint', value: 'complaint', emoji: '📢' },
                { label: 'Вопрос / Question', value: 'question', emoji: '❓' },
                { label: 'Покупка / Purchase', value: 'purchase', emoji: '💰' },
                { label: 'Разбан / Unban', value: 'unban', emoji: '🔓' },
                { label: 'Помощь / Help', value: 'help', emoji: '🆘' },
                { label: 'Другое / Other', value: 'other', emoji: '⚙️' }
            ]);

        const row = new ActionRowBuilder().addComponents(menu);

        await interaction.reply({
            content: await t(guildId, 'TYPE'),
            components: [row],
            ephemeral: true
        });
    }
};
