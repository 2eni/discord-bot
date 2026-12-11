
import { REST, Routes } from 'discord.js';
import 'dotenv/config';

import ping from './commands/ping.js';
import ticket from './commands/ticket.js';
import config from './commands/config.js';

const commands = [
    ping.data.toJSON(),
    ticket.data.toJSON(),
    config.data.toJSON()
];

const rest = new REST({ version: '10' })
    .setToken(process.env.DISCORD_TOKEN);

async function deployCommands() {
    try {
        console.log('Registrando comandos globais...');

        await rest.put(
            Routes.applicationCommands(process.env.CLIENT_ID),
            { body: commands }
        );

        console.log('Comandos globais registrados com sucesso!');
    } catch (error) {
        console.error('Erro ao registrar comandos:', error);
    }
}

deployCommands();
