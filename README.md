# Dashboard Template

Template de dashboard moderno e responsivo criado com React, TypeScript, Tailwind CSS e Recharts.

Dev: Fabio Alves

## Características

- **Menu lateral colapsável**: Menu que pode ser expandido/colapsado clicando no ícone do carrinho
- **Cards KPI**: 4 cards mostrando métricas principais (Receita Total, Total de Vendas, Ticket Médio, Novos Clientes)
- **Gráfico de Receita Mensal**: Gráfico de barras mostrando a receita por mês
- **Gráfico de Produtos Mais Vendidos**: Gráfico de pizza mostrando a distribuição de vendas por produto
- **Design responsivo**: Funciona bem em diferentes tamanhos de tela

## Tecnologias

- **Vite** 5.x - Build tool rápido
- **React** 18.x - Biblioteca UI
- **TypeScript** 5.x - Tipagem estática
- **Tailwind CSS** 3.4.x - Framework CSS utilitário
- **Recharts** 2.10.x - Biblioteca de gráficos
- **Lucide React** - Ícones

## Instalação

```bash
npm install
```

## Desenvolvimento

```bash
npm run dev
```

O projeto estará disponível em `http://localhost:5173`

## Build para Produção

```bash
npm run build
```

## Estrutura do Projeto

```
src/
├── components/
│   ├── ui/
│   │   └── card.tsx          # Componente Card do shadcn/ui
│   ├── Sidebar.tsx           # Menu lateral colapsável
│   ├── KPICard.tsx           # Card de KPI/métrica
│   ├── RevenueChart.tsx      # Gráfico de receita mensal
│   └── ProductsChart.tsx     # Gráfico de produtos
├── lib/
│   └── utils.ts              # Utilitários (cn helper)
├── App.tsx                   # Componente principal
├── main.tsx                  # Entry point
└── index.css                 # Estilos globais e tema
```

## Personalização

### Alterando os dados dos gráficos

- **Receita Mensal**: Edite o array `data` em `src/components/RevenueChart.tsx`
- **Produtos Mais Vendidos**: Edite o array `data` em `src/components/ProductsChart.tsx`
- **KPIs**: Edite as props dos componentes `KPICard` em `src/App.tsx`

### Alterando o menu lateral

Edite o array `menuItems` em `src/components/Sidebar.tsx` para adicionar/remover itens de menu.

### Cores e tema

As cores do tema podem ser ajustadas em `src/index.css` nas variáveis CSS customizadas.