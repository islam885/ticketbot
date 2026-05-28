const { SlashCommandBuilder } = require('discord.js');
const embeds = require('../utils/embeds');
const db = require('../utils/database');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('close')
        .setDescription('Close the current ticket'),

    async execute(interaction) {
        if (!interaction.channel.isThread()) {
            return interaction.reply({ content: 'Эта команда может быть использована только в тикете.', ephemeral: true });
        }

        const tickets = await db.tickets.all();
        const ticketId = Object.keys(tickets).find(id => tickets[id].threadId === interaction.channel.id);

        if (!ticketId) return interaction.reply({ content: 'Данные тикета не найдены.', ephemeral: true });

        const closeBtn = require('../buttons/closeTicket');
        interaction.customId = `close_ticket_${ticketId}`;
        await closeBtn.execute(interaction);
    }
};
