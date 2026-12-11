
import db from './database.js';

// Consultar configurações de um servidor
export function getServerConfig(guildId) {
    const query = db.prepare(`
        SELECT * FROM server_configs
        WHERE guild_id = ?
    `);

    const config = query.get(guildId);

    if (!config) return null;

    return {
        ...config,
        adminRoleIds: JSON.parse(config.admin_role_ids),
        categories: JSON.parse(config.categories)
    };
}

// Criar configuração inicial de um servidor
export function createServerConfig(guildId) {
    const query = db.prepare(`
        INSERT OR IGNORE INTO server_configs (guild_id)
        VALUES (?)
    `);

    query.run(guildId);

    return getServerConfig(guildId);
}

// Atualizar categoria de tickets
export function setTicketCategory(guildId, categoryId) {
    const query = db.prepare(`
        UPDATE server_configs
        SET ticket_category_id = ?,
            updated_at = CURRENT_TIMESTAMP
        WHERE guild_id = ?
    `);

    query.run(categoryId, guildId);
}

// Atualizar cargos administrativos
export function setAdminRoles(guildId, roleIds) {
    const query = db.prepare(`
        UPDATE server_configs
        SET admin_role_ids = ?,
            updated_at = CURRENT_TIMESTAMP
        WHERE guild_id = ?
    `);

    query.run(JSON.stringify(roleIds), guildId);
}

// Atualizar categorias de atendimento
export function setTicketCategories(guildId, categories) {
    const query = db.prepare(`
        UPDATE server_configs
        SET categories = ?,
            updated_at = CURRENT_TIMESTAMP
        WHERE guild_id = ?
    `);

    query.run(JSON.stringify(categories), guildId);
}
