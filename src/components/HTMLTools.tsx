import { useState } from 'react'

type HtmlToolType = 'escape' | 'format' | 'minify' | 'entities'

interface HtmlToolTab {
  id: HtmlToolType
  name: string
  icon: string
}

const htmlToolTabs: HtmlToolTab[] = [
  { id: 'escape', name: 'HTML转义', icon: '🔄' },
  { id: 'format', name: 'HTML格式化', icon: '📋' },
  { id: 'minify', name: 'HTML压缩', icon: '🗜️' },
  { id: 'entities', name: '字符实体', icon: '&#;' },
]

export default function HTMLTools() {
  const [activeTool, setActiveTool] = useState<HtmlToolType>('escape')
  const [inputValue, setInputValue] = useState('')
  const [outputValue, setOutputValue] = useState('')
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const escapeHtml = () => {
    setError('')
    if (!inputValue.trim()) {
      setError('请输入HTML内容')
      setOutputValue('')
      return
    }

    const escapeMap: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
      '/': '&#x2F;',
    }

    setOutputValue(inputValue.replace(/[&<>"'/]/g, (char) => escapeMap[char]))
  }

  const unescapeHtml = () => {
    setError('')
    if (!inputValue.trim()) {
      setError('请输入转义后的内容')
      setOutputValue('')
      return
    }

    const temp = document.createElement('textarea')
    temp.innerHTML = inputValue
    setOutputValue(temp.value)
  }

  const formatHtml = () => {
    setError('')
    if (!inputValue.trim()) {
      setError('请输入HTML内容')
      setOutputValue('')
      return
    }

    let result = inputValue
      .replace(/></g, '>\n<')
      .replace(/^\s*\n/gm, '')
      .trim()

    let indent = 0
    const lines = result.split('\n')
    const formatted: string[] = []

    for (let line of lines) {
      line = line.trim()
      if (!line) continue

      if (line.startsWith('</')) {
        indent--
      }

      formatted.push('  '.repeat(indent) + line)

      if (line.startsWith('<') && !line.startsWith('</') && !line.endsWith('/>')) {
        indent++
      }
    }

    setOutputValue(formatted.join('\n'))
  }

  const minifyHtml = () => {
    setError('')
    if (!inputValue.trim()) {
      setError('请输入HTML内容')
      setOutputValue('')
      return
    }

    const result = inputValue
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/[\r\n]+/g, '')
      .replace(/>\s+</g, '><')
      .replace(/\s+/g, ' ')
      .trim()

    setOutputValue(result)
  }

  const getEntities = () => {
    const entities = [
      { char: '&', entity: '&amp;', desc: '和号' },
      { char: '<', entity: '&lt;', desc: '小于号' },
      { char: '>', entity: '&gt;', desc: '大于号' },
      { char: '"', entity: '&quot;', desc: '双引号' },
      { char: "'", entity: '&#39;', desc: '单引号' },
      { char: '©', entity: '&copy;', desc: '版权符号' },
      { char: '®', entity: '&reg;', desc: '注册商标' },
      { char: '™', entity: '&trade;', desc: '商标' },
      { char: '¥', entity: '&yen;', desc: '日元' },
      { char: '€', entity: '&euro;', desc: '欧元' },
      { char: '£', entity: '&pound;', desc: '英镑' },
      { char: '§', entity: '&sect;', desc: '节' },
      { char: '°', entity: '&deg;', desc: '度' },
      { char: '±', entity: '&plusmn;', desc: '加减号' },
      { char: '×', entity: '&times;', desc: '乘号' },
      { char: '÷', entity: '&divide;', desc: '除号' },
    ]

    let result = '字符 | HTML实体 | 说明\n'
    result += '----- | -------- | -----\n'
    entities.forEach(e => {
      result += `${e.char} | \`${e.entity}\` | ${e.desc}\n`
    })

    setOutputValue(result)
  }

  const copyToClipboard = async () => {
    if (outputValue) {
      await navigator.clipboard.writeText(outputValue)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const clearAll = () => {
    setInputValue('')
    setOutputValue('')
    setError('')
  }

  const hasValidInput = inputValue.trim().length > 0

  const renderEscapeTools = () => (
    <div className="flex flex-wrap gap-2 mb-4">
      <button
        onClick={escapeHtml}
        disabled={!hasValidInput}
        className="px-4 py-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium rounded-lg hover:from-primary-600 hover:to-accent-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        🔄 HTML转义
      </button>
      <button
        onClick={unescapeHtml}
        disabled={!hasValidInput}
        className="px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 font-medium rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        🔓 HTML反转义
      </button>
    </div>
  )

  const renderFormatTools = () => (
    <div className="flex flex-wrap gap-2 mb-4">
      <button
        onClick={formatHtml}
        disabled={!hasValidInput}
        className="px-4 py-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium rounded-lg hover:from-primary-600 hover:to-accent-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        📋 HTML格式化
      </button>
    </div>
  )

  const renderMinifyTools = () => (
    <div className="flex flex-wrap gap-2 mb-4">
      <button
        onClick={minifyHtml}
        disabled={!hasValidInput}
        className="px-4 py-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium rounded-lg hover:from-primary-600 hover:to-accent-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        🗜️ HTML压缩
      </button>
    </div>
  )

  const renderEntitiesTools = () => (
    <div className="flex flex-wrap gap-2 mb-4">
      <button
        onClick={getEntities}
        className="px-4 py-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium rounded-lg hover:from-primary-600 hover:to-accent-600 transition-all"
      >
        &#; 显示字符实体表
      </button>
    </div>
  )

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">HTML工具</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">HTML转义、格式化、压缩和字符实体</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={copyToClipboard}
            disabled={!outputValue}
            className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {copied ? '✓ 已复制' : '📋 复制'}
          </button>
          <button
            onClick={clearAll}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
          >
            清空
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {htmlToolTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTool(tab.id)
              setOutputValue('')
              setError('')
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              activeTool === tab.id
                ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            <span>{tab.icon}</span>
            {tab.name}
          </button>
        ))}
      </div>

      {activeTool === 'escape' && renderEscapeTools()}
      {activeTool === 'format' && renderFormatTools()}
      {activeTool === 'minify' && renderMinifyTools()}
      {activeTool === 'entities' && renderEntitiesTools()}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">输入</label>
          <textarea
            className={`w-full h-64 p-4 bg-gray-50 dark:bg-gray-800 border rounded-lg focus:ring-2 focus:border-transparent resize-none font-mono text-sm text-gray-800 dark:text-gray-100 ${
              error ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 dark:border-gray-700 focus:ring-primary-500'
            }`}
            placeholder={activeTool === 'escape' ? '输入HTML内容...' :
                         activeTool === 'format' ? '输入HTML内容...' :
                         activeTool === 'minify' ? '输入HTML内容...' :
                         '点击按钮查看字符实体表'}
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value)
              setError('')
            }}
          />
          {!hasValidInput && activeTool !== 'entities' && (
            <p className="text-amber-500 text-sm mt-1">请输入HTML内容</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">输出</label>
          <textarea
            className="w-full h-64 p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent resize-none font-mono text-sm text-gray-800 dark:text-gray-100"
            placeholder="输出结果将显示在这里..."
            value={outputValue}
            readOnly
          />
        </div>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
        </div>
      )}
    </div>
  )
}