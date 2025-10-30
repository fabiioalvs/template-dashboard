import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { config, printConfig, validateConfig } from './config/env.config'

// Imprimir configurações no console (apenas em desenvolvimento)
if (config.debug.debugMode) {
  printConfig();

  // Validar configurações
  const validation = validateConfig();
  if (!validation.valid) {
    console.warn('⚠️ Existem problemas na configuração:');
    validation.errors.forEach(error => console.warn(`  • ${error}`));
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
