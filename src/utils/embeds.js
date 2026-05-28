const { EmbedBuilder } = require('discord.js');
const config = require('../configs/config');

module.exports = {
    success: (description) => {
        return new EmbedBuilder()
            .setColor(config.colors.success)
            .setDescription(`✅ ${description}`)
            .setFooter({ text: config.footer })
            .setTimestamp();
    },
    error: (description) => {
        return new EmbedBuilder()
            .setColor(config.colors.error)
            .setDescription(`❌ ${description}`)
            .setFooter({ text: config.footer })
            .setTimestamp();
    },
    info: (title, description) => {
        return new EmbedBuilder()
            .setColor(config.colors.main)
            .setTitle(title)
            .setDescription(description)
            .setFooter({ text: config.footer })
            .setTimestamp();
    },
    premium: (title, description) => {
        return new EmbedBuilder()
            .setColor(config.colors.premium)
            .setTitle(`✨ ${title}`)
            .setDescription(description)
            .setFooter({ text: config.footer })
            .setTimestamp();
    }
};
