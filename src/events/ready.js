module.exports = {
    name: 'ready',
    once: true,
    execute(client) {
        console.log(`[READY] ${client.user.tag} is online and serving ${client.guilds.cache.size} guilds!`);
    },
};
