import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { DiscordRequest } from './utils.js';

export async function loadCommands() {
    const commands = {};

    const commandsPath = path.join(process.cwd(), 'src', 'commands');

    for (const server of fs.readdirSync(commandsPath)) {
        const serverPath = path.join(commandsPath, server);

        if (!fs.statSync(serverPath).isDirectory()) {
            continue;
        }

        commands[server] = [];

        for (const file of fs.readdirSync(serverPath)) {
            if (!file.endsWith('.js')) continue;

            const filePath = path.join(serverPath, file);
            const module = await import(pathToFileURL(filePath).href);

            commands[server].push({
                command: module.command,
                execute: module.execute,
            });
        }
    }

    return commands;
}

export async function registerCommands(commands) {
    const appId = process.env.APP_ID;

    const serverIds = {
        TestServer: process.env.TESTSERVER,
        Svndern: process.env.SVNDERN,
    };

    for (const [server, serverId] of Object.entries(serverIds)) {
        console.log('Loaded command servers:', Object.keys(commands));
        console.log('Trying to register:', server);

        const commandDefinitions = commands[server].map(
            ({ command }) => command
        );

        const endpoint =
            `applications/${appId}/guilds/${serverId}/commands`;

        for (const command of commandDefinitions) {
            await DiscordRequest(endpoint, {
                method: 'POST',
                body: command,
            });

            console.log(`Registered /${command.name}`);
        }
    }
}