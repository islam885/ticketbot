const { SlashCommandBuilder } = require('discord.js');
const transcript = require('../utils/transcript');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('transcript')
        .setDescription('Generate a transcript for the current ticket'),

    async execute(interaction) {
        if (!interaction.channel.isThread()) {
            return interaction.reply({ content: 'Эта команда может быть использована только в тикете.', ephemeral: true });
        }

        await interaction.deferReply();
        const attachment = await transcript.createTranscript(interaction.channel, interaction.channel.id);

        if (attachment) {
            await interaction.editReply({ content: 'Транскрипт создан.', files: [attachment] });
        } else {
            await interaction.editReply({ content: 'Ошибка при создании транскрипта.' });
        }
    }
};
