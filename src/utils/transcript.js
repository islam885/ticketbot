const discordTranscripts = require('discord-html-transcripts');
const db = require('./database');
const logger = require('./logger');

module.exports = {
    async createTranscript(channel, ticketId) {
        try {
            const attachment = await discordTranscripts.createTranscript(channel, {
                limit: -1,
                fileName: `transcript-${ticketId}.html`,
                returnType: 'attachment',
                saveImages: true,
                poweredBy: false
            });
            return attachment;
        } catch (error) {
            console.error('Transcript Error:', error);
            return null;
        }
    }
};
