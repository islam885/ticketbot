const embeds = require('../utils/embeds');

module.exports = {
    id: 'rename_modal_',
    async execute(interaction) {
        const newName = interaction.fields.getTextInputValue('new_name');
        const thread = interaction.channel;

        try {
            await thread.setName(newName);
            await interaction.reply({ embeds: [embeds.success(`Название тикета изменено на: **${newName}**`)] });
        } catch (error) {
            await interaction.reply({ content: 'Произошла ошибка при переименовании тикета.', ephemeral: true });
        }
    }
};
