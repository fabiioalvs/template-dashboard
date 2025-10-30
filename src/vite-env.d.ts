/// <reference types="vite/client" />

/**
 * Definições de tipos para variáveis de ambiente do Vite
 *
 * Todas as variáveis de ambiente devem começar com VITE_ para serem
 * expostas ao código do cliente (navegador)
 */

interface ImportMetaEnv {
  // ==========================================
  // SERVIDOR
  // ==========================================
  readonly VITE_APP_HOST: string
  readonly VITE_APP_PORT: string
  readonly VITE_API_HOST: string
  readonly VITE_API_PORT: string
  readonly VITE_API_BASE_URL: string

  // ==========================================
  // APLICAÇÃO
  // ==========================================
  readonly VITE_APP_NAME: string
  readonly VITE_APP_ENV: 'development' | 'production' | 'staging'

  // ==========================================
  // MYSQL
  // ==========================================
  readonly VITE_MYSQL_HOST: string
  readonly VITE_MYSQL_PORT: string
  readonly VITE_MYSQL_USER: string
  readonly VITE_MYSQL_PASSWORD: string
  readonly VITE_MYSQL_DATABASE: string
  readonly VITE_MYSQL_CONNECTION_LIMIT: string
  readonly VITE_MYSQL_ENABLED: string

  // ==========================================
  // POSTGRESQL
  // ==========================================
  readonly VITE_POSTGRES_HOST: string
  readonly VITE_POSTGRES_PORT: string
  readonly VITE_POSTGRES_USER: string
  readonly VITE_POSTGRES_PASSWORD: string
  readonly VITE_POSTGRES_DATABASE: string
  readonly VITE_POSTGRES_MAX_CONNECTIONS: string
  readonly VITE_POSTGRES_ENABLED: string

  // ==========================================
  // ORACLE
  // ==========================================
  readonly VITE_ORACLE_HOST: string
  readonly VITE_ORACLE_PORT: string
  readonly VITE_ORACLE_USER: string
  readonly VITE_ORACLE_PASSWORD: string
  readonly VITE_ORACLE_SERVICE_NAME: string
  readonly VITE_ORACLE_SID: string
  readonly VITE_ORACLE_POOL_MIN: string
  readonly VITE_ORACLE_POOL_MAX: string
  readonly VITE_ORACLE_ENABLED: string

  // ==========================================
  // BANCO DE DADOS ATIVO
  // ==========================================
  readonly VITE_ACTIVE_DATABASE: 'mysql' | 'postgresql' | 'oracle' | 'none'

  // ==========================================
  // SEGURANÇA
  // ==========================================
  readonly VITE_JWT_SECRET: string
  readonly VITE_API_TIMEOUT: string
  readonly VITE_ENABLE_CORS: string

  // ==========================================
  // DEBUG
  // ==========================================
  readonly VITE_DEBUG_MODE: string
  readonly VITE_LOG_LEVEL: 'debug' | 'info' | 'warn' | 'error'

  // Variáveis padrão do Vite
  readonly MODE: string
  readonly DEV: boolean
  readonly PROD: boolean
  readonly SSR: boolean
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

// Variáveis globais customizadas (definidas no vite.config.ts)
declare const __APP_VERSION__: string
declare const __BUILD_TIME__: string
