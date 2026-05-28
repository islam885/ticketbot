const chalk = require('chalk');
const db = require('./database');

module.exports = {
    async log(message, type = 'INFO') {
        const timestamp = new Date().toLocaleString();
        let color;

        switch (type.toUpperCase()) {
            case 'SUCCESS': color = chalk.green; break;
            case 'ERROR': color = chalk.red; break;
            case 'WARNING': color = chalk.yellow; break;
            case 'TICKET': color = chalk.cyan; break;
            default: color = chalk.blue; break;
        }

        console.log(color(`[${timestamp}] [${type.toUpperCase()}] ${message}`));

        // Log to database
        const logs = await db.logs.all() || {};
        const logId = Date.now();
        logs[logId] = { timestamp, type, message };
        await db.logs.set(logId, logs[logId]);
    }
};
