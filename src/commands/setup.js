const { SlashCommandBuilder, PermissionFlagsBits, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const db = require('../utils/database');
const embeds = require('../utils/embeds');
const { t } = require('../utils/i18n');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('setup')
        .setDescription('Setup the ticket system')
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addChannelOption(option => option.setName('panel_channel').setDescription('Channel for the ticket panel').setRequired(true))
        .addChannelOption(option => option.setName('logs_channel').setDescription('Channel for ticket logs').setRequired(true))
        .addChannelOption(option => option.setName('review_channel').setDescription('Channel for staff to review applications').setRequired(true))
        .addRoleOption(option => option.setName('admin_role').setDescription('Role for admins').setRequired(true))
        .addRoleOption(option => option.setName('support_role').setDescription('Role for support').setRequired(true))
        .addStringOption(option => option.setName('language').setDescription('System language').addChoices(
            { name: 'Russian', value: 'ru' },
            { name: 'English', value: 'en' }
        )),

    async execute(interaction) {
        const panelChannel = interaction.options.getChannel('panel_channel');
        const logsChannel = interaction.options.getChannel('logs_channel');
        const reviewChannel = interaction.options.getChannel('review_channel');
        const adminRole = interaction.options.getRole('admin_role');
        const supportRole = interaction.options.getRole('support_role');
        const language = interaction.options.getString('language') || 'ru';

        await db.settings.set(interaction.guildId, {
            panelChannelId: panelChannel.id,
            logsChannelId: logsChannel.id,
            reviewChannelId: reviewChannel.id,
            adminRoleId: adminRole.id,
            supportRoleId: supportRole.id,
            language: language
        });

        const panelEmbed = embeds.premium(
            await t(interaction.guildId, 'TICKET_PANEL_TITLE'),
            await t(interaction.guildId, 'TICKET_PANEL_DESC')
        );

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId('create_ticket')
                .setLabel(await t(interaction.guildId, 'CREATE_TICKET_BTN'))
                .setEmoji('🎫')
                .setStyle(ButtonStyle.Primary)
        );

        await panelChannel.send({ embeds: [panelEmbed], components: [row] });

        await interaction.reply({
            embeds: [embeds.success(language === 'ru' ? 'Система тикетов успешно настроена!' : 'Ticket system has been setup successfully!')],
            ephemeral: true
        });
    }
};
