/**
 * Tipos e interfaces para gerenciamento de banco de dados
 *
 * IMPORTANTE: Estas interfaces são preparadas para uso em um backend Node.js
 * Conexões diretas com banco de dados NÃO devem ser feitas no frontend por segurança!
 * Use estas configurações em conjunto com uma API backend.
 */

export interface DatabaseConnection {
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  isConnected(): boolean;
  query<T = any>(sql: string, params?: any[]): Promise<T[]>;
  execute(sql: string, params?: any[]): Promise<{ affectedRows: number }>;
  getConnectionInfo(): DatabaseConnectionInfo;
}

export interface DatabaseConnectionInfo {
  type: 'mysql' | 'postgresql' | 'oracle';
  host: string;
  port: number;
  database: string;
  user: string;
  connected: boolean;
}

export interface QueryResult<T = any> {
  rows: T[];
  rowCount: number;
  fields?: string[];
}

export interface ExecuteResult {
  affectedRows: number;
  insertId?: number | string;
}

export class DatabaseError extends Error {
  constructor(
    message: string,
    public code?: string,
    public originalError?: Error
  ) {
    super(message);
    this.name = 'DatabaseError';
  }
}
