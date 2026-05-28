require('dotenv').config();

module.exports = {
    token: process.env.TOKEN,
    clientId: process.env.CLIENT_ID,
    guildId: process.env.GUILD_ID,

    colors: {
        main: '#5865F2',
        success: '#57F287',
        error: '#ED4245',
        warning: '#FEE75C',
        info: '#3498DB',
        premium: '#FFD700'
    },

    footer: '© Ticket System • Powered by PremiumBot',

    defaults: {
        ticketName: 'ticket-{username}',
        maxActiveTickets: 1,
    }
};
