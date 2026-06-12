import { useState, useEffect } from 'react'
import JsonFormatter from './components/JsonFormatter'
import EncodeDecode from './components/EncodeDecode'
import DateTimeTools from './components/DateTimeTools'
import HashTools from './components/HashTools'
import RegexTester from './components/RegexTester'
import UnitConverter from './components/UnitConverter'
import TextTools from './components/TextTools'
import HTMLTools from './components/HTMLTools'
import HttpTools from './components/HttpTools'
import CryptoTools from './components/CryptoTools'

type TabType = 'json' | 'encode' | 'datetime' | 'hash' | 'regex' | 'unit' | 'text' | 'html' | 'http' | 'crypto'

interface NavItem {
  id: TabType
  name: string
  icon: string
  description: string
}

const navItems: NavItem[] = [
  { id: 'json', name: 'JSON工具', icon: '📋', description: 'JSON格式化、转义、实体类生成' },
  { id: 'encode', name: '编码解码', icon: '🔐', description: 'URL/Base64等编码转换' },
  { id: 'hash', name: '哈希计算', icon: '🔑', description: 'MD5/SHA/CRC32等' },
  { id: 'datetime', name: '日期时间', icon: '⏰', description: '时间戳转换' },
  { id: 'regex', name: '正则测试', icon: '🔍', description: '正则表达式测试' },
  { id: 'unit', name: '单位换算', icon: '📐', description: '长度/重量/温度等' },
  { id: 'text', name: '文本工具', icon: '📝', description: '文本处理转换' },
  { id: 'html', name: 'HTML工具', icon: '<>', description: 'HTML转义格式化' },
  { id: 'http', name: 'HTTP工具', icon: '🌐', description: '状态码查询' },
  { id: 'crypto', name: '加密解密', icon: '🔒', description: 'AES/DES/RSA' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('json')
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'json':
        return <JsonFormatter />
      case 'encode':
        return <EncodeDecode />
      case 'datetime':
        return <DateTimeTools />
      case 'hash':
        return <HashTools />
      case 'regex':
        return <RegexTester />
      case 'unit':
        return <UnitConverter />
      case 'text':
        return <TextTools />
      case 'html':
        return <HTMLTools />
      case 'http':
        return <HttpTools />
      case 'crypto':
        return <CryptoTools />
      default:
        return <JsonFormatter />
    }
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' : 'bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50'}`}>
      <header className={`backdrop-blur-md shadow-sm sticky top-0 z-50 transition-colors ${darkMode ? 'bg-slate-800/80 border-b border-slate-700' : 'bg-white/80'}`}>
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/25">
                <span className="text-xl">⚙️</span>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">
                  DevTools
                </h1>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>开发者工具集</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <nav className="flex space-x-1 overflow-x-auto hide-scrollbar">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all whitespace-nowrap ${
                      activeTab === item.id
                        ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/30'
                        : darkMode ? 'text-slate-300 hover:bg-slate-700' : 'text-gray-600 hover:bg-gray-100'
                    }`}
                    title={item.description}
                  >
                    <span>{item.icon}</span>
                    <span className="hidden sm:inline">{item.name}</span>
                  </button>
                ))}
              </nav>
              <button
                onClick={toggleDarkMode}
                className={`ml-2 w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                  darkMode ? 'bg-slate-700 text-yellow-400 hover:bg-slate-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                title={darkMode ? '切换到浅色模式' : '切换到深色模式'}
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className={`rounded-2xl shadow-xl overflow-hidden transition-colors ${darkMode ? 'bg-slate-800/50' : 'bg-white'}`}>
          {renderContent()}
        </div>
      </main>

      <footer className={`mt-12 border-t transition-colors ${darkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white/50 border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className={`flex items-center gap-4 ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>
              <span>Made with 💙 for developers</span>
            </div>
            <div className={`flex items-center gap-6 text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
              <a href="#" className="hover:text-primary-400 transition-colors">使用帮助</a>
              <a href="#" className="hover:text-primary-400 transition-colors">常见问题</a>
              <a href="#" className="hover:text-primary-400 transition-colors">反馈建议</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}