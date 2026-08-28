import 'dotenv/config';
import express from 'express';
import {
    InteractionType,
    InteractionResponseType,
    verifyKeyMiddleware
} from 'discord-interactions';

import { loadCommands } from './commandLoader.js';

const app = express();
const commands = await loadCommands();
const serverMap = {
    [process.env.TESTSERVER]: 'TestServer',
    [process.env.SVNDERN]: 'Svndern',
};

app.post(
    '/interactions',
    verifyKeyMiddleware(process.env.PUBLIC_KEY),
    async (req, res) => {

        const { type, data, guild_id } = req.body;

        console.log('Interaction received:', {
            type,
            command: data?.name,
            guild_id
        });

        // PING from Discord
        if (type === InteractionType.PING) {
            return res.send({
                type: InteractionResponseType.PONG
            });
        }

        // Slash command
        if (type === InteractionType.APPLICATION_COMMAND) {

            const server = serverMap[guild_id];

            console.log('Server:', server);

            if (!server) {
                return res.status(403).json({
                    error: 'Unknown server'
                });
            }

            const serverCommands = commands[server];

            console.log(
                'Available commands:',
                serverCommands.map(({ command }) => command.name)
            );

            const foundCommand = serverCommands.find(
                ({ command }) => command.name === data.name
            );

            if (!foundCommand) {
                return res.status(404).json({
                    error: 'Unknown command'
                });
            }

            return foundCommand.execute(req, res);
        }

        return res.status(400).json({
            error: 'Unknown interaction type'
        });
    }
);

app.listen(process.env.PORT || 3000, () => {
    console.log('Bot is running');
});