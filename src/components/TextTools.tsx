import { useState } from 'react'

type TextToolType = 'case' | 'trim' | 'count' | 'replace' | 'reverse' | 'split'

interface TextToolTab {
  id: TextToolType
  name: string
  icon: string
}

const textToolTabs: TextToolTab[] = [
  { id: 'case', name: '大小写转换', icon: '🔤' },
  { id: 'trim', name: '去除空格', icon: '✂️' },
  { id: 'count', name: '字数统计', icon: '📊' },
  { id: 'replace', name: '文本替换', icon: '🔍' },
  { id: 'reverse', name: '文本反转', icon: '🔄' },
  { id: 'split', name: '文本分割', icon: '📝' },
]

export default function TextTools() {
  const [activeTool, setActiveTool] = useState<TextToolType>('case')
  const [inputValue, setInputValue] = useState('')
  const [outputValue, setOutputValue] = useState('')
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')
  const [replaceFrom, setReplaceFrom] = useState('')
  const [replaceTo, setReplaceTo] = useState('')
  const [splitDelimiter, setSplitDelimiter] = useState(',')

  const convertCase = (type: 'upper' | 'lower' | 'capitalize' | 'title') => {
    setError('')
    if (!inputValue.trim()) {
      setError('请输入文本')
      setOutputValue('')
      return
    }

    let result = inputValue
    switch (type) {
      case 'upper':
        result = inputValue.toUpperCase()
        break
      case 'lower':
        result = inputValue.toLowerCase()
        break
      case 'capitalize':
        result = inputValue.charAt(0).toUpperCase() + inputValue.slice(1).toLowerCase()
        break
      case 'title':
        result = inputValue.replace(/\b\w/g, (char) => char.toUpperCase())
        break
    }
    setOutputValue(result)
  }

  const trimText = (type: 'all' | 'start' | 'end' | 'extra') => {
    setError('')
    if (!inputValue.trim()) {
      setError('请输入文本')
      setOutputValue('')
      return
    }

    let result = inputValue
    switch (type) {
      case 'all':
        result = inputValue.trim()
        break
      case 'start':
        result = inputValue.trimStart()
        break
      case 'end':
        result = inputValue.trimEnd()
        break
      case 'extra':
        result = inputValue.replace(/\s+/g, ' ').trim()
        break
    }
    setOutputValue(result)
  }

  const countText = () => {
    setError('')
    const text = inputValue
    const charCount = text.length
    const charCountNoSpace = text.replace(/\s/g, '').length
    const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0
    const lineCount = text.split('\n').length
    const paragraphCount = text.split(/\n\n+/).filter(p => p.trim()).length

    setOutputValue(`字符数: ${charCount}\n字符数(不含空格): ${charCountNoSpace}\n单词数: ${wordCount}\n行数: ${lineCount}\n段落数: ${paragraphCount}`)
  }

  const replaceText = () => {
    setError('')
    if (!inputValue.trim()) {
      setError('请输入文本')
      setOutputValue('')
      return
    }
    if (!replaceFrom) {
      setError('请输入要替换的内容')
      setOutputValue('')
      return
    }

    const result = inputValue.replace(new RegExp(replaceFrom, 'g'), replaceTo)
    setOutputValue(result)
  }

  const reverseText = () => {
    setError('')
    if (!inputValue.trim()) {
      setError('请输入文本')
      setOutputValue('')
      return
    }
    setOutputValue(inputValue.split('').reverse().join(''))
  }

  const splitText = () => {
    setError('')
    if (!inputValue.trim()) {
      setError('请输入文本')
      setOutputValue('')
      return
    }
    if (!splitDelimiter) {
      setError('请输入分隔符')
      setOutputValue('')
      return
    }

    const parts = inputValue.split(new RegExp(splitDelimiter))
    setOutputValue(parts.join('\n'))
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
    setReplaceFrom('')
    setReplaceTo('')
    setSplitDelimiter(',')
    setError('')
  }

  const hasValidInput = inputValue.trim().length > 0

  const renderCaseTools = () => (
    <div className="flex flex-wrap gap-2 mb-4">
      <button
        onClick={() => convertCase('upper')}
        disabled={!hasValidInput}
        className="px-4 py-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium rounded-lg hover:from-primary-600 hover:to-accent-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        🔤 转大写
      </button>
      <button
        onClick={() => convertCase('lower')}
        disabled={!hasValidInput}
        className="px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 font-medium rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        🔤 转小写
      </button>
      <button
        onClick={() => convertCase('capitalize')}
        disabled={!hasValidInput}
        className="px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 font-medium rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        🔤 首字母大写
      </button>
      <button
        onClick={() => convertCase('title')}
        disabled={!hasValidInput}
        className="px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 font-medium rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        🔤 标题格式
      </button>
    </div>
  )

  const renderTrimTools = () => (
    <div className="flex flex-wrap gap-2 mb-4">
      <button
        onClick={() => trimText('all')}
        disabled={!hasValidInput}
        className="px-4 py-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium rounded-lg hover:from-primary-600 hover:to-accent-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        ✂️ 去除两端空格
      </button>
      <button
        onClick={() => trimText('start')}
        disabled={!hasValidInput}
        className="px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 font-medium rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        ✂️ 去除开头空格
      </button>
      <button
        onClick={() => trimText('end')}
        disabled={!hasValidInput}
        className="px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 font-medium rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        ✂️ 去除末尾空格
      </button>
      <button
        onClick={() => trimText('extra')}
        disabled={!hasValidInput}
        className="px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 font-medium rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        ✂️ 合并多余空格
      </button>
    </div>
  )

  const renderCountTools = () => (
    <div className="flex flex-wrap gap-2 mb-4">
      <button
        onClick={countText}
        className="px-4 py-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium rounded-lg hover:from-primary-600 hover:to-accent-600 transition-all"
      >
        📊 统计字数
      </button>
    </div>
  )

  const renderReplaceTools = () => (
    <div className="flex flex-wrap gap-2 mb-4">
      <input
        type="text"
        placeholder="查找"
        value={replaceFrom}
        onChange={(e) => setReplaceFrom(e.target.value)}
        className="px-4 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm"
      />
      <input
        type="text"
        placeholder="替换为"
        value={replaceTo}
        onChange={(e) => setReplaceTo(e.target.value)}
        className="px-4 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm"
      />
      <button
        onClick={replaceText}
        disabled={!hasValidInput || !replaceFrom}
        className="px-4 py-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium rounded-lg hover:from-primary-600 hover:to-accent-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        🔍 替换
      </button>
    </div>
  )

  const renderReverseTools = () => (
    <div className="flex flex-wrap gap-2 mb-4">
      <button
        onClick={reverseText}
        disabled={!hasValidInput}
        className="px-4 py-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium rounded-lg hover:from-primary-600 hover:to-accent-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        🔄 反转文本
      </button>
    </div>
  )

  const renderSplitTools = () => (
    <div className="flex flex-wrap gap-2 mb-4">
      <input
        type="text"
        placeholder="分隔符"
        value={splitDelimiter}
        onChange={(e) => setSplitDelimiter(e.target.value)}
        className="px-4 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm w-32"
      />
      <button
        onClick={splitText}
        disabled={!hasValidInput || !splitDelimiter}
        className="px-4 py-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium rounded-lg hover:from-primary-600 hover:to-accent-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        📝 分割文本
      </button>
    </div>
  )

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">文本工具</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">文本处理、转换和统计工具</p>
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
        {textToolTabs.map((tab) => (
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

      {activeTool === 'case' && renderCaseTools()}
      {activeTool === 'trim' && renderTrimTools()}
      {activeTool === 'count' && renderCountTools()}
      {activeTool === 'replace' && renderReplaceTools()}
      {activeTool === 'reverse' && renderReverseTools()}
      {activeTool === 'split' && renderSplitTools()}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">输入文本</label>
          <textarea
            className={`w-full h-64 p-4 bg-gray-50 dark:bg-gray-800 border rounded-lg focus:ring-2 focus:border-transparent resize-none font-mono text-sm text-gray-800 dark:text-gray-100 ${
              error ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 dark:border-gray-700 focus:ring-primary-500'
            }`}
            placeholder="输入文本..."
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value)
              setError('')
            }}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">输出结果</label>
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