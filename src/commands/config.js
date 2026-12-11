
import {
    SlashCommandBuilder,
    PermissionFlagsBits,
    ChannelType
} from 'discord.js';

import {
    createServerConfig,
    setTicketCategory
} from '../database/serverConfig.js';

export default {
    data: new SlashCommandBuilder()
        .setName('config')
        .setDescription('Configura o FluxoTickets neste servidor.')
        .setDefaultMemberPermissions(
            PermissionFlagsBits.ManageGuild
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('categoria')
                .setDescription('Define onde os tickets serão criados.')
                .addChannelOption(option =>
                    option
                        .setName('canal')
                        .setDescription('Selecione uma categoria do servidor.')
                        .addChannelTypes(ChannelType.GuildCategory)
                        .setRequired(true)
                )
        ),

    async execute(interaction) {
        if (!interaction.inGuild()) {
            return interaction.reply({
                content: 'Este comando só pode ser utilizado em servidores.',
                ephemeral: true
            });
        }

        if (!interaction.memberPermissions.has(
            PermissionFlagsBits.ManageGuild
        )) {
            return interaction.reply({
                content: 'Você não tem permissão para configurar o bot.',
                ephemeral: true
            });
        }

        const subcommand = interaction.options.getSubcommand();

        if (subcommand === 'categoria') {
            const categoria = interaction.options.getChannel('canal');

            createServerConfig(interaction.guildId);

            setTicketCategory(
                interaction.guildId,
                categoria.id
            );

            return interaction.reply({
                content: `Categoria de tickets configurada: ${categoria.name}`,
                ephemeral: true
            });
        }
    }
};
