import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Carregar variáveis de ambiente baseado no modo (development, production, etc)
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],

    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },

    // Configuração do servidor de desenvolvimento
    server: {
      host: env.VITE_APP_HOST || 'localhost',
      port: parseInt(env.VITE_APP_PORT || '5173'),
      open: false, // Não abrir o navegador automaticamente
      cors: env.VITE_ENABLE_CORS === 'true',
      // Proxy para API backend (quando necessário)
      proxy: env.VITE_API_BASE_URL ? {
        '/api': {
          target: env.VITE_API_BASE_URL,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      } : undefined,
    },

    // Configuração de build
    build: {
      outDir: 'dist',
      sourcemap: mode === 'development',
      minify: mode === 'production' ? 'esbuild' : false,
      // Otimizações de chunk
      rollupOptions: {
        output: {
          manualChunks: {
            'react-vendor': ['react', 'react-dom'],
            'charts': ['recharts'],
          },
        },
      },
    },

    // Variáveis de ambiente customizadas
    define: {
      __APP_VERSION__: JSON.stringify(process.env.npm_package_version || '1.0.0'),
      __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
    },

    // Preview (após build)
    preview: {
      host: env.VITE_APP_HOST || 'localhost',
      port: parseInt(env.VITE_APP_PORT || '5173'),
    },
  }
})
