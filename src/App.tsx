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

interface SubMenu {
  name: string
  action?: () => void
}

interface NavItem {
  id: TabType
  name: string
  icon: string
  description: string
  subMenus?: SubMenu[]
}

const navItems: NavItem[] = [
  { 
    id: 'json', 
    name: 'JSON工具', 
    icon: '📋', 
    description: 'JSON格式化、转义、实体类生成',
    subMenus: [
      { name: 'JSON格式化' },
      { name: 'JSON转义' },
      { name: 'JSON与URL参数互转' },
      { name: 'JSON生成实体类' },
    ]
  },
  { 
    id: 'encode', 
    name: '编码解码', 
    icon: '🔐', 
    description: 'URL/Base64等编码转换',
    subMenus: [
      { name: 'URL编码/解码' },
      { name: 'Base64编码/解码' },
      { name: 'Unicode编码/解码' },
      { name: 'ASCII编码/解码' },
    ]
  },
  { 
    id: 'hash', 
    name: '哈希计算', 
    icon: '🔑', 
    description: 'MD5/SHA/CRC32等',
    subMenus: [
      { name: 'MD5哈希' },
      { name: 'SHA-1哈希' },
      { name: 'SHA-256哈希' },
      { name: 'CRC32校验' },
    ]
  },
  { 
    id: 'datetime', 
    name: '日期时间', 
    icon: '⏰', 
    description: '时间戳转换',
    subMenus: [
      { name: '时间戳转换' },
      { name: '日期格式转换' },
      { name: '时区转换' },
    ]
  },
  { 
    id: 'regex', 
    name: '正则测试', 
    icon: '🔍', 
    description: '正则表达式测试',
    subMenus: [
      { name: '正则表达式测试' },
      { name: '常用正则' },
    ]
  },
  { 
    id: 'unit', 
    name: '单位换算', 
    icon: '📐', 
    description: '长度/重量/温度等',
    subMenus: [
      { name: '长度换算' },
      { name: '重量换算' },
      { name: '温度换算' },
      { name: '面积换算' },
    ]
  },
  { 
    id: 'text', 
    name: '文本工具', 
    icon: '📝', 
    description: '文本处理转换',
    subMenus: [
      { name: '大小写转换' },
      { name: '去除空格' },
      { name: '字符统计' },
      { name: '文本替换' },
    ]
  },
  { 
    id: 'html', 
    name: 'HTML工具', 
    icon: '<>', 
    description: 'HTML转义格式化',
    subMenus: [
      { name: 'HTML转义' },
      { name: 'HTML格式化' },
      { name: 'HTML压缩' },
    ]
  },
  { 
    id: 'http', 
    name: 'HTTP工具', 
    icon: '🌐', 
    description: '状态码查询',
    subMenus: [
      { name: 'HTTP状态码' },
      { name: 'HTTP方法' },
    ]
  },
  { 
    id: 'crypto', 
    name: '加密解密', 
    icon: '🔒', 
    description: 'AES/DES/RSA',
    subMenus: [
      { name: 'AES加密/解密' },
      { name: 'DES加密/解密' },
      { name: 'RSA加密/解密' },
      { name: 'Base64编码/解码' },
    ]
  },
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
    <div className={`min-h-screen transition-colors duration-300 flex ${darkMode ? 'dark bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' : 'bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50'}`}>
      {/* 左侧边栏 */}
      <aside className={`w-64 flex-shrink-0 min-h-screen transition-colors ${darkMode ? 'bg-slate-800/80 border-r border-slate-700' : 'bg-white/80 border-r border-gray-100'}`}>
        <div className="p-4 border-b border-gray-200 dark:border-slate-700">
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
        </div>
        
        {/* 侧边栏菜单 */}
        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <div key={item.id} className="relative">
              <button
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-medium transition-all ${
                  activeTab === item.id
                    ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/30'
                    : darkMode ? 'text-slate-300 hover:bg-slate-700' : 'text-gray-600 hover:bg-gray-100'
                }`}
                title={item.description}
              >
                <span className="flex items-center gap-3">
                  <span>{item.icon}</span>
                  <span>{item.name}</span>
                </span>
                {item.subMenus && <span className="text-xs">▼</span>}
              </button>
              
              {/* 子菜单 */}
              {item.subMenus && (
                <div className={`ml-4 mt-1 space-y-1 ${activeTab === item.id ? '' : 'hidden'}`}>
                  {item.subMenus.map((subMenu, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full px-4 py-2 rounded-lg text-left text-sm transition-colors flex items-center gap-2 ${
                        darkMode 
                          ? 'text-slate-400 hover:bg-slate-700 hover:text-slate-200' 
                          : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                      }`}
                    >
                      <span className="text-green-500">-</span>
                      {subMenu.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        
        {/* 主题切换 */}
        <div className="absolute bottom-4 left-4 right-4">
          <button
            onClick={toggleDarkMode}
            className={`w-full px-4 py-3 rounded-xl flex items-center justify-center gap-2 transition-all ${
              darkMode ? 'bg-slate-700 text-yellow-400 hover:bg-slate-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            title={darkMode ? '切换到浅色模式' : '切换到深色模式'}
          >
            <span>{darkMode ? '☀️' : '🌙'}</span>
            <span>{darkMode ? '浅色模式' : '深色模式'}</span>
          </button>
        </div>
      </aside>

      {/* 主内容区域 */}
      <main className="flex-1 flex flex-col overflow-auto">
        <div className="flex-1 p-8">
          <div className={`rounded-2xl shadow-xl overflow-hidden transition-colors ${darkMode ? 'bg-slate-800/50' : 'bg-white'}`}>
            {renderContent()}
          </div>
        </div>

        <footer className={`border-t transition-colors ${darkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white/50 border-gray-200'}`}>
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
      </main>
    </div>
  )
}