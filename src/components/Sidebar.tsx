import { useState } from 'react'
import { ShoppingCart, LayoutDashboard, BarChart3, Users, Package } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SidebarProps {
  className?: string
}

interface MenuItem {
  icon: React.ReactNode
  label: string
  isActive?: boolean
  subItems?: { label: string; isActive?: boolean }[]
}

export function Sidebar({ className }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [expandedItem, setExpandedItem] = useState<string | null>('Dashboard')

  const menuItems: MenuItem[] = [
    {
      icon: <LayoutDashboard className="w-5 h-5" />,
      label: 'Dashboard',
      subItems: [
        { label: 'Visão Geral', isActive: true },
        { label: 'Relatórios' }
      ]
    },
    {
      icon: <BarChart3 className="w-5 h-5" />,
      label: 'Análises'
    },
    {
      icon: <Users className="w-5 h-5" />,
      label: 'Clientes'
    },
    {
      icon: <Package className="w-5 h-5" />,
      label: 'Produtos'
    }
  ]

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed)
    if (!isCollapsed) {
      setExpandedItem(null)
    }
  }

  const handleItemClick = (label: string) => {
    if (isCollapsed) {
      setIsCollapsed(false)
    }
    setExpandedItem(expandedItem === label ? null : label)
  }

  return (
    <div
      className={cn(
        'h-screen bg-white border-r border-gray-200 transition-all duration-300 flex flex-col',
        isCollapsed ? 'w-20' : 'w-64',
        className
      )}
    >
      {/* Header */}
      <div className="p-6 flex items-center justify-center border-b border-gray-200">
        <button
          onClick={toggleSidebar}
          className="text-primary hover:bg-primary/10 p-2 rounded-lg transition-colors"
        >
          <ShoppingCart className="w-6 h-6" />
        </button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <div key={item.label}>
            <button
              onClick={() => handleItemClick(item.label)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all',
                'hover:bg-gray-100',
                expandedItem === item.label && !isCollapsed && 'bg-primary/10 text-primary'
              )}
            >
              <span className="flex-shrink-0">{item.icon}</span>
              {!isCollapsed && (
                <span className="text-sm font-medium">{item.label}</span>
              )}
            </button>

            {/* Sub Items */}
            {item.subItems && expandedItem === item.label && !isCollapsed && (
              <div className="mt-1 ml-4 space-y-1">
                {item.subItems.map((subItem) => (
                  <button
                    key={subItem.label}
                    className={cn(
                      'w-full text-left px-8 py-2 rounded-lg text-sm transition-colors',
                      subItem.isActive
                        ? 'bg-primary/10 text-primary font-medium'
                        : 'text-gray-600 hover:bg-gray-100'
                    )}
                  >
                    {subItem.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </div>
  )
}
