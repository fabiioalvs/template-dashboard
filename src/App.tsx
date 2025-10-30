import { Sidebar } from './components/Sidebar'
import { KPICard } from './components/KPICard'
import { RevenueChart } from './components/RevenueChart'
import { ProductsChart } from './components/ProductsChart'

function App() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-6">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-600 mt-1">
            Bem-vindo de volta! Aqui está um resumo do seu negócio.
          </p>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <KPICard
              title="Receita Total"
              value="1.873.459"
              prefix="R$"
              change="+11,01% em relação ao período anterior"
              trend="up"
            />
            <KPICard
              title="Total de Vendas"
              value="4.890"
              change="+1,2% em relação ao período anterior"
              trend="up"
            />
            <KPICard
              title="Ticket Médio"
              value="383,12"
              prefix="R$"
              change="-0,5% em relação ao período anterior"
              trend="down"
            />
            <KPICard
              title="Novos Clientes"
              value="316"
              change="+3,8% em relação ao período anterior"
              trend="up"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RevenueChart />
            <ProductsChart />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
