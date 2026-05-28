const fs = require('fs-extra');
const path = require('path');

class JsonDatabase {
    constructor(fileName) {
        this.filePath = path.join(__dirname, '..', 'database', fileName);
        this.data = null;
    }

    async ensureInitialized() {
        if (this.data !== null) return;
        try {
            await fs.ensureDir(path.dirname(this.filePath));
            if (!await fs.pathExists(this.filePath)) {
                await fs.writeJson(this.filePath, {}, { spaces: 4 });
            }
            this.data = await fs.readJson(this.filePath);
        } catch (err) {
            console.error(`Error initializing database ${this.filePath}:`, err);
            this.data = {};
        }
    }

    async get(key) {
        await this.ensureInitialized();
        return this.data[key];
    }

    async set(key, value) {
        await this.ensureInitialized();
        this.data[key] = value;
        await this.save();
    }

    async delete(key) {
        await this.ensureInitialized();
        delete this.data[key];
        await this.save();
    }

    async all() {
        await this.ensureInitialized();
        return this.data;
    }

    async save() {
        try {
            await fs.writeJson(this.filePath, this.data, { spaces: 4 });
        } catch (err) {
            console.error(`Error saving database ${this.filePath}:`, err);
        }
    }
}

const db = {
    users: new JsonDatabase('users.json'),
    tickets: new JsonDatabase('tickets.json'),
    settings: new JsonDatabase('settings.json'),
    applications: new JsonDatabase('applications.json'),
    logs: new JsonDatabase('logs.json'),
    panels: new JsonDatabase('panels.json'),
    blacklist: new JsonDatabase('blacklist.json')
};

module.exports = db;
