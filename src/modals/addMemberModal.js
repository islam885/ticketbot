const embeds = require('../utils/embeds');

module.exports = {
    id: 'add_member_modal_',
    async execute(interaction) {
        const userId = interaction.fields.getTextInputValue('user_id');
        const thread = interaction.channel;

        try {
            const member = await interaction.guild.members.fetch(userId).catch(() => null);
            if (!member) return interaction.reply({ content: 'Пользователь не найден на сервере.', ephemeral: true });

            await thread.members.add(userId);
            await interaction.reply({ embeds: [embeds.success(`Пользователь <@${userId}> успешно добавлен в тикет.`)] });
        } catch (error) {
            await interaction.reply({ content: 'Произошла ошибка при добавлении пользователя.', ephemeral: true });
        }
    }
};
