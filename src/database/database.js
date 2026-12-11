
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';

// Criar a pasta do banco caso não exista
const databaseFolder = path.resolve('data');

if (!fs.existsSync(databaseFolder)) {
    fs.mkdirSync(databaseFolder, { recursive: true });
}

// Conectar ao banco de dados
const db = new DatabaseSync(
    path.join(databaseFolder, 'fluxtickets.sqlite')
);

// Criar tabela de configurações dos servidores
db.exec(`
    CREATE TABLE IF NOT EXISTS server_configs (
        guild_id TEXT PRIMARY KEY,
        ticket_category_id TEXT,
        admin_role_ids TEXT DEFAULT '[]',
        categories TEXT DEFAULT '[]',
        logs_channel_id TEXT,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
`);

console.log('Banco de dados do FluxoTickets conectado!');

export default db;
