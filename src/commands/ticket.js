const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ticket')
        .setDescription('Create a ticket application'),

    async execute(interaction) {
        const createBtn = require('../buttons/createTicket');
        await createBtn.execute(interaction);
    }
};
