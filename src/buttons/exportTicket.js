const transcript = require('../utils/transcript');
const embeds = require('../utils/embeds');

module.exports = {
    id: 'export_ticket_',
    async execute(interaction) {
        const ticketId = interaction.customId.replace('export_ticket_', '');
        await interaction.deferReply({ ephemeral: true });

        const attachment = await transcript.createTranscript(interaction.channel, ticketId);

        if (attachment) {
            await interaction.editReply({
                content: 'Транскрипт тикета успешно создан.',
                files: [attachment]
            });
        } else {
            await interaction.editReply({ content: 'Произошла ошибка при создании транскрипта.' });
        }
    }
};
