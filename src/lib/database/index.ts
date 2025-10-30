/**
 * Database Module
 *
 * Exporta todas as funcionalidades relacionadas a banco de dados
 *
 * AVISO IMPORTANTE:
 * ===============
 * Este código foi preparado para uso em um BACKEND Node.js, não no frontend!
 *
 * Conexões diretas com banco de dados no frontend são:
 * - Inseguras (expõem credenciais)
 * - Impossíveis (navegadores não podem conectar diretamente a BDs)
 * - Contra boas práticas de arquitetura
 *
 * COMO USAR CORRETAMENTE:
 * ======================
 * 1. Crie um backend Node.js/Express
 * 2. Use este código no backend para conectar aos bancos
 * 3. Crie endpoints REST API no backend
 * 4. No frontend, use fetch/axios para consumir a API
 *
 * EXEMPLO DE ESTRUTURA:
 * ====================
 * Frontend (React) → fetch/axios → Backend API (Node.js) → Database Manager → MySQL/PostgreSQL/Oracle
 *
 * Para começar rapidamente:
 * - Instale as dependências do BD no backend: npm install mysql2 pg oracledb
 * - Configure as variáveis de ambiente no .env
 * - Use o DatabaseManager no backend para gerenciar conexões
 */

// Exportar DatabaseManager (singleton)
export { DatabaseManager, dbManager } from './database.manager';

// Exportar implementações de conexões
export { MySQLConnection } from './mysql.connection';
export { PostgreSQLConnection } from './postgresql.connection';
export { OracleConnection } from './oracle.connection';

// Exportar tipos e interfaces
export type {
  DatabaseConnection,
  DatabaseConnectionInfo,
  QueryResult,
  ExecuteResult,
} from './types';

export { DatabaseError } from './types';

// Re-exportar tipos de configuração
export type { DatabaseType } from '@/config/env.config';

/**
 * Exemplo de uso no BACKEND Node.js:
 *
 * ```typescript
 * import { dbManager } from './lib/database';
 *
 * // Inicializar conexão
 * await dbManager.initialize();
 *
 * // Executar queries
 * const users = await dbManager.query('SELECT * FROM users WHERE id = ?', [1]);
 *
 * // Executar comandos
 * const result = await dbManager.execute('INSERT INTO users (name) VALUES (?)', ['João']);
 *
 * // Health check
 * const health = await dbManager.healthCheck();
 * console.log(health);
 *
 * // Fechar conexão
 * await dbManager.disconnect();
 * ```
 */

/**
 * Exemplo de API REST no backend (Express):
 *
 * ```typescript
 * import express from 'express';
 * import { dbManager } from './lib/database';
 *
 * const app = express();
 *
 * // Inicializar banco de dados
 * await dbManager.initialize();
 *
 * // Endpoint para listar usuários
 * app.get('/api/users', async (req, res) => {
 *   try {
 *     const users = await dbManager.query('SELECT * FROM users');
 *     res.json(users);
 *   } catch (error) {
 *     res.status(500).json({ error: error.message });
 *   }
 * });
 *
 * // Endpoint de health check
 * app.get('/api/health', async (req, res) => {
 *   const health = await dbManager.healthCheck();
 *   res.json(health);
 * });
 *
 * app.listen(3000, () => {
 *   console.log('API rodando na porta 3000');
 * });
 * ```
 */
