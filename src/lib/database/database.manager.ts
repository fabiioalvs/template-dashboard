/**
 * Database Manager
 *
 * Gerenciador centralizado de conexões com banco de dados
 * Suporta MySQL, PostgreSQL e Oracle Database
 *
 * IMPORTANTE: Este código deve ser usado em um backend Node.js, não no frontend!
 * Para usar no frontend, crie uma API REST que use este manager no backend.
 */

import { DatabaseConnection } from './types';
import { MySQLConnection } from './mysql.connection';
import { PostgreSQLConnection } from './postgresql.connection';
import { OracleConnection } from './oracle.connection';
import { config, DatabaseType } from '@/config/env.config';

export class DatabaseManager {
  private static instance: DatabaseManager;
  private connection: DatabaseConnection | null = null;
  private activeDatabase: DatabaseType;

  private constructor() {
    this.activeDatabase = config.database.activeDatabase;
    console.log(`🗄️ Database Manager inicializado (Banco ativo: ${this.activeDatabase})`);
  }

  /**
   * Singleton - retorna a única instância do DatabaseManager
   */
  public static getInstance(): DatabaseManager {
    if (!DatabaseManager.instance) {
      DatabaseManager.instance = new DatabaseManager();
    }
    return DatabaseManager.instance;
  }

  /**
   * Inicializa a conexão com o banco de dados configurado
   */
  public async initialize(): Promise<void> {
    if (this.activeDatabase === 'none') {
      console.log('⚠️ Nenhum banco de dados configurado (VITE_ACTIVE_DATABASE=none)');
      return;
    }

    try {
      this.connection = this.createConnection(this.activeDatabase);
      await this.connection.connect();
      console.log(`✅ Banco de dados ${this.activeDatabase} inicializado com sucesso!`);
    } catch (error) {
      console.error(`❌ Erro ao inicializar banco de dados ${this.activeDatabase}:`, error);
      throw error;
    }
  }

  /**
   * Cria uma instância de conexão baseada no tipo de banco de dados
   */
  private createConnection(type: DatabaseType): DatabaseConnection {
    switch (type) {
      case 'mysql':
        return new MySQLConnection();
      case 'postgresql':
        return new PostgreSQLConnection();
      case 'oracle':
        return new OracleConnection();
      default:
        throw new Error(`Tipo de banco de dados não suportado: ${type}`);
    }
  }

  /**
   * Retorna a conexão ativa atual
   */
  public getConnection(): DatabaseConnection {
    if (!this.connection) {
      throw new Error('Nenhuma conexão de banco de dados foi inicializada');
    }
    if (!this.connection.isConnected()) {
      throw new Error('Banco de dados não está conectado');
    }
    return this.connection;
  }

  /**
   * Verifica se existe uma conexão ativa
   */
  public hasActiveConnection(): boolean {
    return this.connection !== null && this.connection.isConnected();
  }

  /**
   * Retorna o tipo de banco de dados ativo
   */
  public getActiveDatabaseType(): DatabaseType {
    return this.activeDatabase;
  }

  /**
   * Executa uma query e retorna os resultados
   */
  public async query<T = any>(sql: string, params?: any[]): Promise<T[]> {
    const connection = this.getConnection();
    return connection.query<T>(sql, params);
  }

  /**
   * Executa um comando SQL (INSERT, UPDATE, DELETE)
   */
  public async execute(sql: string, params?: any[]): Promise<{ affectedRows: number }> {
    const connection = this.getConnection();
    return connection.execute(sql, params);
  }

  /**
   * Retorna informações sobre a conexão atual
   */
  public getConnectionInfo() {
    if (!this.connection) {
      return {
        type: this.activeDatabase,
        connected: false,
        message: 'Nenhuma conexão inicializada',
      };
    }
    return this.connection.getConnectionInfo();
  }

  /**
   * Fecha a conexão com o banco de dados
   */
  public async disconnect(): Promise<void> {
    if (this.connection) {
      await this.connection.disconnect();
      this.connection = null;
      console.log('🔌 Todas as conexões de banco de dados foram encerradas');
    }
  }

  /**
   * Muda o banco de dados ativo em runtime (uso avançado)
   */
  public async switchDatabase(newDatabase: DatabaseType): Promise<void> {
    if (this.activeDatabase === newDatabase) {
      console.log(`ℹ️ Banco de dados já está configurado para ${newDatabase}`);
      return;
    }

    console.log(`🔄 Mudando banco de dados de ${this.activeDatabase} para ${newDatabase}...`);

    // Desconectar banco atual
    if (this.connection) {
      await this.disconnect();
    }

    // Atualizar tipo ativo
    this.activeDatabase = newDatabase;

    // Conectar ao novo banco
    if (newDatabase !== 'none') {
      await this.initialize();
    }

    console.log(`✅ Banco de dados alterado para ${newDatabase}`);
  }

  /**
   * Health check - verifica se a conexão está funcionando
   */
  public async healthCheck(): Promise<{ healthy: boolean; message: string }> {
    try {
      if (!this.hasActiveConnection()) {
        return {
          healthy: false,
          message: 'Nenhuma conexão ativa',
        };
      }

      // Executar query simples para testar conexão
      const connection = this.getConnection();
      const info = connection.getConnectionInfo();

      if (!info.connected) {
        return {
          healthy: false,
          message: 'Conexão não está ativa',
        };
      }

      return {
        healthy: true,
        message: `Conexão com ${info.type} está funcionando`,
      };
    } catch (error) {
      return {
        healthy: false,
        message: `Erro no health check: ${error}`,
      };
    }
  }
}

// Exportar instância singleton
export const dbManager = DatabaseManager.getInstance();

// Exportar para uso direto
export default dbManager;
