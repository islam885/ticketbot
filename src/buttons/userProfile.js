const embeds = require('../utils/embeds');

module.exports = {
    id: 'user_profile_',
    async execute(interaction) {
        const userId = interaction.customId.replace('user_profile_', '');
        const user = await interaction.client.users.fetch(userId).catch(() => null);

        if (!user) return interaction.reply({ content: 'Пользователь не найден.', ephemeral: true });

        const profileEmbed = embeds.info(`👤 Профиль: ${user.tag}`, `Информация о пользователе.`)
            .setThumbnail(user.displayAvatarURL())
            .addFields(
                { name: '🆔 ID', value: user.id, inline: true },
                { name: '📅 Аккаунт создан', value: `<t:${Math.floor(user.createdTimestamp / 1000)}:R>`, inline: true }
            );

        await interaction.reply({ embeds: [profileEmbed], ephemeral: true });
    }
};
