const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const db = require('../utils/database');
const embeds = require('../utils/embeds');
const logger = require('../utils/logger');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('unblacklist')
        .setDescription('Remove a user from the blacklist')
        .setDefaultMemberPermissions(PermissionFlagsBits.Moderator)
        .addUserOption(option => option.setName('user').setDescription('The user to unblacklist').setRequired(true)),

    async execute(interaction) {
        const user = interaction.options.getUser('user');

        const blacklist = await db.blacklist.get(interaction.guildId) || {};

        if (!blacklist[user.id]) {
            return interaction.reply({ embeds: [embeds.error('Этот пользователь не находится в черном списке.')], ephemeral: true });
        }

        delete blacklist[user.id];
        await db.blacklist.set(interaction.guildId, blacklist);

        await interaction.reply({
            embeds: [embeds.success(`Пользователь **${user.tag}** удален из черного списка.`)]
        });

        await logger.log(`User ${user.tag} unblacklisted by ${interaction.user.tag}`, 'INFO');
    }
};
