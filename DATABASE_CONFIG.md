# Configuração de Banco de Dados - Dashboard Template

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Configuração Inicial](#configuração-inicial)
- [Bancos de Dados Suportados](#bancos-de-dados-suportados)
- [Variáveis de Ambiente](#variáveis-de-ambiente)
- [Como Usar](#como-usar)
- [Arquitetura](#arquitetura)
- [Exemplos Práticos](#exemplos-práticos)

---

## 🎯 Visão Geral

Este projeto está preparado para se conectar a três tipos de bancos de dados:

- **MySQL** (v5.7+)
- **PostgreSQL** (v10+)
- **Oracle Database** (v11g+)

### ⚠️ Importante

As conexões de banco de dados **devem ser feitas no backend**, não no frontend!

```
Frontend (React) → API REST → Backend (Node.js) → Database Manager → Banco de Dados
```

---

## 🚀 Configuração Inicial

### 1. Copiar arquivo de exemplo

```bash
# Windows
copy .env.example .env

# Linux/Mac
cp .env.example .env
```

### 2. Editar o arquivo `.env`

Abra o arquivo `.env` e configure as credenciais do seu banco de dados:

```env
# Escolha o banco de dados ativo
VITE_ACTIVE_DATABASE=mysql

# Configure as credenciais do MySQL
VITE_MYSQL_HOST=localhost
VITE_MYSQL_PORT=3306
VITE_MYSQL_USER=seu_usuario
VITE_MYSQL_PASSWORD=sua_senha
VITE_MYSQL_DATABASE=nome_do_banco
VITE_MYSQL_ENABLED=true
```

### 3. Escolher o banco de dados ativo

A variável `VITE_ACTIVE_DATABASE` define qual banco será usado:

- `mysql` - Usa MySQL
- `postgresql` - Usa PostgreSQL
- `oracle` - Usa Oracle Database
- `none` - Nenhum banco de dados (modo mock)

---

## 💾 Bancos de Dados Suportados

### MySQL

**Dependências necessárias (backend):**
```bash
npm install mysql2
```

**Configuração mínima:**
```env
VITE_ACTIVE_DATABASE=mysql
VITE_MYSQL_HOST=localhost
VITE_MYSQL_PORT=3306
VITE_MYSQL_USER=root
VITE_MYSQL_PASSWORD=senha123
VITE_MYSQL_DATABASE=dashboard_db
VITE_MYSQL_ENABLED=true
```

### PostgreSQL

**Dependências necessárias (backend):**
```bash
npm install pg
```

**Configuração mínima:**
```env
VITE_ACTIVE_DATABASE=postgresql
VITE_POSTGRES_HOST=localhost
VITE_POSTGRES_PORT=5432
VITE_POSTGRES_USER=postgres
VITE_POSTGRES_PASSWORD=senha123
VITE_POSTGRES_DATABASE=dashboard_db
VITE_POSTGRES_ENABLED=true
```

### Oracle Database

**Dependências necessárias (backend):**
```bash
npm install oracledb
```

**Configuração mínima:**
```env
VITE_ACTIVE_DATABASE=oracle
VITE_ORACLE_HOST=localhost
VITE_ORACLE_PORT=1521
VITE_ORACLE_USER=system
VITE_ORACLE_PASSWORD=senha123
VITE_ORACLE_SERVICE_NAME=ORCL
VITE_ORACLE_ENABLED=true
```

---

## 🔧 Variáveis de Ambiente

### Servidor e API

| Variável | Descrição | Padrão |
|----------|-----------|--------|
| `VITE_APP_HOST` | Host do servidor Vite | `localhost` |
| `VITE_APP_PORT` | Porta do servidor Vite | `5173` |
| `VITE_API_HOST` | Host da API backend | `localhost` |
| `VITE_API_PORT` | Porta da API backend | `3000` |
| `VITE_API_BASE_URL` | URL base da API | `http://localhost:3000/api` |

### MySQL

| Variável | Descrição | Padrão |
|----------|-----------|--------|
| `VITE_MYSQL_HOST` | Endereço do servidor MySQL | `localhost` |
| `VITE_MYSQL_PORT` | Porta do MySQL | `3306` |
| `VITE_MYSQL_USER` | Usuário do banco | `root` |
| `VITE_MYSQL_PASSWORD` | Senha do banco | ` ` |
| `VITE_MYSQL_DATABASE` | Nome do banco | `dashboard_db` |
| `VITE_MYSQL_CONNECTION_LIMIT` | Limite de conexões | `10` |
| `VITE_MYSQL_ENABLED` | Habilitar MySQL | `false` |

### PostgreSQL

| Variável | Descrição | Padrão |
|----------|-----------|--------|
| `VITE_POSTGRES_HOST` | Endereço do servidor PostgreSQL | `localhost` |
| `VITE_POSTGRES_PORT` | Porta do PostgreSQL | `5432` |
| `VITE_POSTGRES_USER` | Usuário do banco | `postgres` |
| `VITE_POSTGRES_PASSWORD` | Senha do banco | ` ` |
| `VITE_POSTGRES_DATABASE` | Nome do banco | `dashboard_db` |
| `VITE_POSTGRES_MAX_CONNECTIONS` | Máximo de conexões | `10` |
| `VITE_POSTGRES_ENABLED` | Habilitar PostgreSQL | `false` |

### Oracle

| Variável | Descrição | Padrão |
|----------|-----------|--------|
| `VITE_ORACLE_HOST` | Endereço do servidor Oracle | `localhost` |
| `VITE_ORACLE_PORT` | Porta do Oracle | `1521` |
| `VITE_ORACLE_USER` | Usuário do banco | `system` |
| `VITE_ORACLE_PASSWORD` | Senha do banco | ` ` |
| `VITE_ORACLE_SERVICE_NAME` | Nome do serviço | `ORCL` |
| `VITE_ORACLE_SID` | SID do banco | `ORCL` |
| `VITE_ORACLE_POOL_MIN` | Mínimo de conexões no pool | `2` |
| `VITE_ORACLE_POOL_MAX` | Máximo de conexões no pool | `10` |
| `VITE_ORACLE_ENABLED` | Habilitar Oracle | `false` |

---

## 📚 Como Usar

### No Frontend (React)

Acesse as configurações através do módulo `config`:

```typescript
import { config } from '@/config/env.config';

console.log('Nome da aplicação:', config.name);
console.log('URL da API:', config.api.baseUrl);
console.log('Banco ativo:', config.database.activeDatabase);
console.log('Host MySQL:', config.database.mysql.host);
```

### No Backend (Node.js) - Recomendado

```typescript
import { dbManager } from './lib/database';

// Inicializar conexão
await dbManager.initialize();

// Verificar status
console.log('Banco conectado:', dbManager.hasActiveConnection());

// Executar query
const users = await dbManager.query('SELECT * FROM users WHERE id = ?', [1]);

// Executar comando
const result = await dbManager.execute(
  'INSERT INTO users (name, email) VALUES (?, ?)',
  ['João Silva', 'joao@example.com']
);

// Health check
const health = await dbManager.healthCheck();
console.log('Status:', health);

// Fechar conexão
await dbManager.disconnect();
```

### Criar API Backend (Express)

```typescript
import express from 'express';
import cors from 'cors';
import { dbManager } from './lib/database';
import { config } from './config/env.config';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Inicializar banco de dados
await dbManager.initialize();

// Endpoints
app.get('/api/users', async (req, res) => {
  try {
    const users = await dbManager.query('SELECT * FROM users');
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/health', async (req, res) => {
  const health = await dbManager.healthCheck();
  res.json(health);
});

// Iniciar servidor
const PORT = config.api.port;
app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});
```

---

## 🏗️ Arquitetura

```
src/
├── config/
│   └── env.config.ts          # Configurações centralizadas
├── lib/
│   └── database/
│       ├── index.ts           # Exportações principais
│       ├── types.ts           # Tipos e interfaces
│       ├── database.manager.ts  # Gerenciador principal
│       ├── mysql.connection.ts  # Implementação MySQL
│       ├── postgresql.connection.ts  # Implementação PostgreSQL
│       └── oracle.connection.ts     # Implementação Oracle
└── vite-env.d.ts              # Tipos das variáveis de ambiente
```

---

## 💡 Exemplos Práticos

### Exemplo 1: Listar Produtos

```typescript
// Backend API endpoint
app.get('/api/products', async (req, res) => {
  try {
    const products = await dbManager.query(`
      SELECT id, name, price, stock
      FROM products
      WHERE active = ?
      ORDER BY name
    `, [true]);

    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### Exemplo 2: Criar Usuário

```typescript
// Backend API endpoint
app.post('/api/users', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const result = await dbManager.execute(`
      INSERT INTO users (name, email, password, created_at)
      VALUES (?, ?, ?, NOW())
    `, [name, email, password]);

    res.status(201).json({
      message: 'Usuário criado com sucesso',
      affectedRows: result.affectedRows
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### Exemplo 3: Dashboard Metrics

```typescript
// Backend API endpoint
app.get('/api/dashboard/metrics', async (req, res) => {
  try {
    const metrics = await dbManager.query(`
      SELECT
        COUNT(*) as total_users,
        SUM(CASE WHEN active = 1 THEN 1 ELSE 0 END) as active_users,
        SUM(total_spent) as total_revenue
      FROM users
    `);

    res.json(metrics[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

---

## 🔒 Segurança

### ⚠️ Nunca exponha credenciais no frontend!

```typescript
// ❌ ERRADO - Expõe credenciais
console.log('Senha:', config.database.mysql.password);

// ✅ CORRETO - Use apenas no backend
// Backend: Acesse as credenciais
// Frontend: Faça requisições para API
```

### Proteção do arquivo `.env`

Certifique-se de que `.env` está no `.gitignore`:

```gitignore
# Environment variables
.env
.env.local
.env.*.local
```

### JWT e Autenticação

```env
VITE_JWT_SECRET=sua-chave-super-secreta-aqui
```

**⚠️ IMPORTANTE:** Mude o `JWT_SECRET` em produção!

---

## 🔍 Validação de Configuração

```typescript
import { validateConfig, printConfig } from '@/config/env.config';

// Validar configuração
const validation = validateConfig();
if (!validation.valid) {
  console.error('Erros de configuração:');
  validation.errors.forEach(error => console.error('  -', error));
}

// Imprimir configuração (apenas em desenvolvimento)
printConfig();
```

---

## 🐛 Troubleshooting

### Erro: "Nenhuma conexão de banco de dados foi inicializada"

**Solução:** Certifique-se de chamar `await dbManager.initialize()` antes de usar o banco.

### Erro: "MySQL não está habilitado nas configurações"

**Solução:** Defina `VITE_MYSQL_ENABLED=true` no arquivo `.env`.

### Erro de conexão com o banco

**Soluções:**
1. Verifique se o banco está rodando
2. Confirme as credenciais no `.env`
3. Teste a conexão com um cliente SQL
4. Verifique firewall e portas

---

## 📞 Suporte

Para mais informações:
- [Documentação do Vite](https://vitejs.dev)
- [Node MySQL2](https://github.com/sidorares/node-mysql2)
- [Node PostgreSQL](https://node-postgres.com)
- [Node Oracle](https://oracle.github.io/node-oracledb)

---

**Desenvolvido com ❤️ para facilitar suas conexões de banco de dados!**
