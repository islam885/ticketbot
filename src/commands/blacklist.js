const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const db = require('../utils/database');
const embeds = require('../utils/embeds');
const logger = require('../utils/logger');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('blacklist')
        .setDescription('Add a user to the blacklist')
        .setDefaultMemberPermissions(PermissionFlagsBits.Moderator)
        .addUserOption(option => option.setName('user').setDescription('The user to blacklist').setRequired(true))
        .addStringOption(option => option.setName('reason').setDescription('Reason for blacklisting').setRequired(false)),

    async execute(interaction) {
        const user = interaction.options.getUser('user');
        const reason = interaction.options.getString('reason') || 'No reason provided';

        const blacklist = await db.blacklist.get(interaction.guildId) || {};
        blacklist[user.id] = {
            username: user.tag,
            reason: reason,
            by: interaction.user.id,
            at: new Date().toISOString()
        };

        await db.blacklist.set(interaction.guildId, blacklist);

        await interaction.reply({
            embeds: [embeds.success(`Пользователь **${user.tag}** добавлен в черный список.\n**Причина:** ${reason}`)]
        });

        await logger.log(`User ${user.tag} blacklisted by ${interaction.user.tag} for: ${reason}`, 'WARNING');
    }
};
