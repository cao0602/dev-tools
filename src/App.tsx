import { useState } from 'react'
import DataTypeConverter from './components/DataTypeConverter'
import ExpressionGenerator from './components/ExpressionGenerator'

type TabType = 'converter' | 'generator'

const navItems = [
  { id: 'converter' as TabType, name: '数据转换', icon: '🔄', description: '多种格式互转' },
  { id: 'generator' as TabType, name: '表达式生成', icon: '⚡', description: '快速生成代码' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('converter')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                <span className="text-xl">⚙️</span>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  DevTools
                </h1>
                <p className="text-sm text-gray-500">开发者工具集</p>
              </div>
            </div>
            <nav className="flex space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all ${
                    activeTab === item.id
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/30'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span className="hidden sm:inline">{item.name}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {activeTab === 'converter' ? (
            <DataTypeConverter />
          ) : (
            <ExpressionGenerator />
          )}
        </div>
      </main>

      <footer className="bg-white/50 border-t border-gray-200 mt-12">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="text-gray-400">Made with 💙 for developers</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-blue-500 transition-colors">使用帮助</a>
              <a href="#" className="hover:text-blue-500 transition-colors">常见问题</a>
              <a href="#" className="hover:text-blue-500 transition-colors">反馈建议</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
