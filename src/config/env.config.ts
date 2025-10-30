/**
 * Configuração centralizada das variáveis de ambiente
 * Todas as variáveis do Vite devem começar com VITE_ para serem expostas ao cliente
 */

export type DatabaseType = 'mysql' | 'postgresql' | 'oracle' | 'none';
export type Environment = 'development' | 'production' | 'staging';
export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface ServerConfig {
  host: string;
  port: number;
}

interface ApiConfig {
  host: string;
  port: number;
  baseUrl: string;
  timeout: number;
  enableCors: boolean;
}

interface MySQLConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
  connectionLimit: number;
  enabled: boolean;
}

interface PostgreSQLConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
  maxConnections: number;
  enabled: boolean;
}

interface OracleConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  serviceName: string;
  sid: string;
  poolMin: number;
  poolMax: number;
  enabled: boolean;
}

interface DatabaseConfig {
  activeDatabase: DatabaseType;
  mysql: MySQLConfig;
  postgresql: PostgreSQLConfig;
  oracle: OracleConfig;
}

interface SecurityConfig {
  jwtSecret: string;
}

interface DebugConfig {
  debugMode: boolean;
  logLevel: LogLevel;
}

interface AppConfig {
  name: string;
  environment: Environment;
  server: ServerConfig;
  api: ApiConfig;
  database: DatabaseConfig;
  security: SecurityConfig;
  debug: DebugConfig;
}

/**
 * Função auxiliar para obter variável de ambiente com valor padrão
 */
const getEnv = (key: string, defaultValue: string = ''): string => {
  return import.meta.env[key] || defaultValue;
};

/**
 * Função auxiliar para obter variável de ambiente como número
 */
const getEnvNumber = (key: string, defaultValue: number): number => {
  const value = import.meta.env[key];
  return value ? parseInt(value, 10) : defaultValue;
};

/**
 * Função auxiliar para obter variável de ambiente como boolean
 */
const getEnvBoolean = (key: string, defaultValue: boolean = false): boolean => {
  const value = import.meta.env[key];
  if (value === undefined || value === '') return defaultValue;
  return value === 'true' || value === '1';
};

/**
 * Configuração completa da aplicação
 */
export const config: AppConfig = {
  name: getEnv('VITE_APP_NAME', 'Dashboard Template'),
  environment: getEnv('VITE_APP_ENV', 'development') as Environment,

  server: {
    host: getEnv('VITE_APP_HOST', 'localhost'),
    port: getEnvNumber('VITE_APP_PORT', 5173),
  },

  api: {
    host: getEnv('VITE_API_HOST', 'localhost'),
    port: getEnvNumber('VITE_API_PORT', 3000),
    baseUrl: getEnv('VITE_API_BASE_URL', 'http://localhost:3000/api'),
    timeout: getEnvNumber('VITE_API_TIMEOUT', 30000),
    enableCors: getEnvBoolean('VITE_ENABLE_CORS', true),
  },

  database: {
    activeDatabase: getEnv('VITE_ACTIVE_DATABASE', 'none') as DatabaseType,

    mysql: {
      host: getEnv('VITE_MYSQL_HOST', 'localhost'),
      port: getEnvNumber('VITE_MYSQL_PORT', 3306),
      user: getEnv('VITE_MYSQL_USER', 'root'),
      password: getEnv('VITE_MYSQL_PASSWORD', ''),
      database: getEnv('VITE_MYSQL_DATABASE', 'dashboard_db'),
      connectionLimit: getEnvNumber('VITE_MYSQL_CONNECTION_LIMIT', 10),
      enabled: getEnvBoolean('VITE_MYSQL_ENABLED', false),
    },

    postgresql: {
      host: getEnv('VITE_POSTGRES_HOST', 'localhost'),
      port: getEnvNumber('VITE_POSTGRES_PORT', 5432),
      user: getEnv('VITE_POSTGRES_USER', 'postgres'),
      password: getEnv('VITE_POSTGRES_PASSWORD', ''),
      database: getEnv('VITE_POSTGRES_DATABASE', 'dashboard_db'),
      maxConnections: getEnvNumber('VITE_POSTGRES_MAX_CONNECTIONS', 10),
      enabled: getEnvBoolean('VITE_POSTGRES_ENABLED', false),
    },

    oracle: {
      host: getEnv('VITE_ORACLE_HOST', 'localhost'),
      port: getEnvNumber('VITE_ORACLE_PORT', 1521),
      user: getEnv('VITE_ORACLE_USER', 'system'),
      password: getEnv('VITE_ORACLE_PASSWORD', ''),
      serviceName: getEnv('VITE_ORACLE_SERVICE_NAME', 'ORCL'),
      sid: getEnv('VITE_ORACLE_SID', 'ORCL'),
      poolMin: getEnvNumber('VITE_ORACLE_POOL_MIN', 2),
      poolMax: getEnvNumber('VITE_ORACLE_POOL_MAX', 10),
      enabled: getEnvBoolean('VITE_ORACLE_ENABLED', false),
    },
  },

  security: {
    jwtSecret: getEnv('VITE_JWT_SECRET', 'change-this-secret'),
  },

  debug: {
    debugMode: getEnvBoolean('VITE_DEBUG_MODE', true),
    logLevel: getEnv('VITE_LOG_LEVEL', 'debug') as LogLevel,
  },
};

/**
 * Função para validar se a configuração está correta
 */
export const validateConfig = (): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  // Validar banco de dados ativo
  const validDatabases: DatabaseType[] = ['mysql', 'postgresql', 'oracle', 'none'];
  if (!validDatabases.includes(config.database.activeDatabase)) {
    errors.push(`Banco de dados ativo inválido: ${config.database.activeDatabase}`);
  }

  // Validar se o banco de dados ativo está habilitado
  if (config.database.activeDatabase !== 'none') {
    const dbConfig = config.database[config.database.activeDatabase];
    if (!dbConfig.enabled) {
      errors.push(
        `Banco de dados ${config.database.activeDatabase} selecionado mas não está habilitado. ` +
        `Defina VITE_${config.database.activeDatabase.toUpperCase()}_ENABLED=true`
      );
    }
  }

  // Validar JWT Secret em produção
  if (config.environment === 'production' && config.security.jwtSecret === 'change-this-secret') {
    errors.push('JWT_SECRET não foi configurado para produção!');
  }

  // Validar URL da API
  if (!config.api.baseUrl) {
    errors.push('API Base URL não está configurada');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

/**
 * Função para imprimir configuração atual (útil para debug)
 */
export const printConfig = (): void => {
  if (!config.debug.debugMode) return;

  console.log('='.repeat(50));
  console.log('CONFIGURAÇÃO DA APLICAÇÃO');
  console.log('='.repeat(50));
  console.log(`Nome: ${config.name}`);
  console.log(`Ambiente: ${config.environment}`);
  console.log(`Servidor: ${config.server.host}:${config.server.port}`);
  console.log(`API: ${config.api.baseUrl}`);
  console.log(`Banco de Dados Ativo: ${config.database.activeDatabase}`);

  if (config.database.activeDatabase !== 'none') {
    const dbConfig = config.database[config.database.activeDatabase];
    console.log(`  Host: ${dbConfig.host}`);
    console.log(`  Port: ${dbConfig.port}`);
    console.log(`  Database: ${dbConfig.database}`);
    console.log(`  Enabled: ${dbConfig.enabled}`);
  }

  console.log(`Debug Mode: ${config.debug.debugMode}`);
  console.log(`Log Level: ${config.debug.logLevel}`);
  console.log('='.repeat(50));

  // Validar configuração
  const validation = validateConfig();
  if (!validation.valid) {
    console.error('ERROS DE CONFIGURAÇÃO:');
    validation.errors.forEach(error => console.error(`  ❌ ${error}`));
  } else {
    console.log('✅ Configuração válida');
  }
  console.log('='.repeat(50));
};

// Exportações nomeadas para facilitar o uso
export default config;
