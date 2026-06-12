import { useState, useRef } from 'react'

export default function JsonFormatter() {
  const [inputValue, setInputValue] = useState('')
  const [outputValue, setOutputValue] = useState('')
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')
  const [validationResult, setValidationResult] = useState<{ valid: boolean; message: string } | null>(null)
  const [indent, setIndent] = useState(2)
  const [language, setLanguage] = useState<'java' | 'typescript'>('typescript')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)
  const outputRef = useRef<HTMLTextAreaElement>(null)

  const formatJson = () => {
    setError('')
    setValidationResult(null)
    if (!inputValue.trim()) {
      setError('请输入JSON数据')
      setOutputValue('')
      return
    }

    try {
      const parsed = JSON.parse(inputValue)
      setOutputValue(JSON.stringify(parsed, null, indent))
      setValidationResult({ valid: true, message: 'JSON格式正确' })
    } catch (e: any) {
      setError('JSON格式错误: ' + e.message)
      setOutputValue('')
      setValidationResult({ valid: false, message: 'JSON格式错误: ' + e.message })
    }
  }

  const validateJson = () => {
    setError('')
    setOutputValue('')
    if (!inputValue.trim()) {
      setError('请输入JSON数据')
      return
    }

    try {
      JSON.parse(inputValue)
      setValidationResult({ valid: true, message: '✅ JSON格式正确' })
    } catch (e: any) {
      setValidationResult({ valid: false, message: '❌ JSON格式错误: ' + e.message })
    }
  }

  const repairJson = () => {
    setError('')
    setValidationResult(null)
    if (!inputValue.trim()) {
      setError('请输入JSON数据')
      setOutputValue('')
      return
    }

    try {
      let repaired = inputValue
        .replace(/,(\s*[\]}])/g, '$1')
        .replace(/(['"])\s*\1/g, '$1""$1')
        .replace(/:\s*([^\s{}[\],"']+)/g, ': "$1"')

      const parsed = JSON.parse(repaired)
      setOutputValue(JSON.stringify(parsed, null, indent))
      setValidationResult({ valid: true, message: '✅ JSON已修复并格式化' })
    } catch (e: any) {
      setError('修复失败: ' + e.message)
      setOutputValue('')
    }
  }

  const compressJson = () => {
    setError('')
    setValidationResult(null)
    if (!inputValue.trim()) {
      setError('请输入JSON数据')
      setOutputValue('')
      return
    }

    try {
      const parsed = JSON.parse(inputValue)
      setOutputValue(JSON.stringify(parsed))
    } catch (e: any) {
      setError('JSON格式错误: ' + e.message)
      setOutputValue('')
    }
  }

  const sortJson = () => {
    setError('')
    setValidationResult(null)
    if (!inputValue.trim()) {
      setError('请输入JSON数据')
      setOutputValue('')
      return
    }

    try {
      const parsed = JSON.parse(inputValue)
      const sorted = sortObjectKeys(parsed, sortOrder)
      setOutputValue(JSON.stringify(sorted, null, indent))
    } catch (e: any) {
      setError('JSON格式错误: ' + e.message)
      setOutputValue('')
    }
  }

  const sortObjectKeys = (obj: any, order: 'asc' | 'desc'): any => {
    if (typeof obj !== 'object' || obj === null) {
      return obj
    }
    if (Array.isArray(obj)) {
      return obj.map(item => sortObjectKeys(item, order))
    }
    const sortedKeys = Object.keys(obj).sort((a, b) => 
      order === 'asc' ? a.localeCompare(b) : b.localeCompare(a)
    )
    const result: Record<string, any> = {}
    sortedKeys.forEach(key => {
      result[key] = sortObjectKeys(obj[key], order)
    })
    return result
  }

  const escapeJson = () => {
    setError('')
    setValidationResult(null)
    if (!inputValue.trim()) {
      setError('请输入要转义的内容')
      setOutputValue('')
      return
    }
    setOutputValue(JSON.stringify(inputValue).slice(1, -1))
  }

  const unescapeJson = () => {
    setError('')
    setValidationResult(null)
    if (!inputValue.trim()) {
      setError('请输入要反转义的内容')
      setOutputValue('')
      return
    }
    try {
      setOutputValue(JSON.parse('"' + inputValue + '"'))
    } catch (e: any) {
      setError('转义字符串格式错误')
      setOutputValue('')
    }
  }

  const jsonToUrlParams = () => {
    setError('')
    setValidationResult(null)
    if (!inputValue.trim()) {
      setError('请输入JSON数据')
      setOutputValue('')
      return
    }

    try {
      const obj = JSON.parse(inputValue)
      const params = new URLSearchParams(obj).toString()
      setOutputValue(params)
    } catch (e: any) {
      setError('JSON格式错误')
      setOutputValue('')
    }
  }

  const urlParamsToJson = () => {
    setError('')
    setValidationResult(null)
    if (!inputValue.trim()) {
      setError('请输入URL参数')
      setOutputValue('')
      return
    }

    try {
      const params = new URLSearchParams(inputValue)
      const obj: Record<string, string> = {}
      params.forEach((value, key) => {
        obj[key] = value
      })
      setOutputValue(JSON.stringify(obj, null, indent))
    } catch (e: any) {
      setError('URL参数格式错误')
      setOutputValue('')
    }
  }

  const generateEntity = () => {
    setError('')
    setValidationResult(null)
    if (!inputValue.trim()) {
      setError('请输入JSON数据')
      setOutputValue('')
      return
    }

    try {
      const obj = JSON.parse(inputValue)
      if (language === 'typescript') {
        setOutputValue(generateTypeScriptInterface(obj, 'Root'))
      } else {
        setOutputValue(generateJavaClass(obj, 'Root'))
      }
    } catch (e: any) {
      setError('JSON格式错误')
      setOutputValue('')
    }
  }

  const generateTypeScriptInterface = (obj: any, name: string): string => {
    const lines: string[] = []
    lines.push(`interface ${name} {`)

    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        const value = obj[key]
        let type = getTypeScriptType(value)
        if (type === 'object' && typeof value === 'object') {
          const nestedName = capitalize(key)
          lines.push(`  ${key}: ${nestedName}`)
          lines.push('')
          lines.push(...generateTypeScriptInterface(value, nestedName).split('\n'))
        } else {
          lines.push(`  ${key}: ${type}`)
        }
      }
    }

    lines.push('}')
    return lines.join('\n')
  }

  const generateJavaClass = (obj: any, name: string): string => {
    const lines: string[] = []
    lines.push(`public class ${name} {`)

    const fields: string[] = []
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        const value = obj[key]
        const javaType = getJavaType(value)
        fields.push(`    private ${javaType} ${key};`)
      }
    }

    lines.push(...fields)
    lines.push('')
    lines.push('    // Getters and Setters')
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        const value = obj[key]
        const javaType = getJavaType(value)
        const capKey = capitalize(key)
        lines.push(`    public ${javaType} get${capKey}() { return ${key}; }`)
        lines.push(`    public void set${capKey}(${javaType} ${key}) { this.${key} = ${key}; }`)
      }
    }

    lines.push('}')
    return lines.join('\n')
  }

  const getTypeScriptType = (value: any): string => {
    if (value === null) return 'null'
    if (Array.isArray(value)) {
      if (value.length === 0) return 'any[]'
      return `${getTypeScriptType(value[0])}[]`
    }
    const type = typeof value
    if (type === 'object') return 'object'
    return type
  }

  const getJavaType = (value: any): string => {
    if (value === null) return 'Object'
    if (Array.isArray(value)) {
      if (value.length === 0) return 'List<Object>'
      return `List<${getJavaType(value[0])}>`
    }
    const type = typeof value
    switch (type) {
      case 'string': return 'String'
      case 'number':
        if (Number.isInteger(value)) return 'Integer'
        return 'Double'
      case 'boolean': return 'Boolean'
      case 'object': return capitalize(value.constructor.name)
      default: return 'Object'
    }
  }

  const capitalize = (str: string): string => {
    return str.charAt(0).toUpperCase() + str.slice(1)
  }

  const copyToClipboard = async () => {
    if (outputValue) {
      await navigator.clipboard.writeText(outputValue)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const downloadJson = () => {
    if (!outputValue) {
      setError('没有可下载的内容')
      return
    }
    const blob = new Blob([outputValue], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'data.json'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const clearAll = () => {
    setInputValue('')
    setOutputValue('')
    setError('')
    setValidationResult(null)
  }

  const selectAll = () => {
    if (outputRef.current) {
      outputRef.current.select()
    }
  }

  const hasValidInput = inputValue.trim().length > 0

  return (
    <div className={`p-6 transition-all duration-300 ${isFullscreen ? 'fixed inset-4 z-50 overflow-auto' : ''}`}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">JSON工具</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">JSON格式化、校验、修复、压缩、键排序</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={selectAll}
            disabled={!outputValue}
            className="flex items-center gap-2 px-3 py-2 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            选择
          </button>
          <button
            onClick={copyToClipboard}
            disabled={!outputValue}
            className="flex items-center gap-2 px-3 py-2 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            {copied ? '✓ 已复制' : '复制'}
          </button>
          <button
            onClick={downloadJson}
            disabled={!outputValue}
            className="flex items-center gap-2 px-3 py-2 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            下载
          </button>
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="flex items-center gap-2 px-3 py-2 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors text-sm"
          >
            {isFullscreen ? '退出全屏' : '全屏'}
          </button>
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="flex items-center gap-2 px-3 py-2 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors text-sm"
          >
            {isCollapsed ? '展开' : '折叠'}
          </button>
          <button
            onClick={clearAll}
            className="flex items-center gap-2 px-3 py-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-200 dark:hover:bg-red-800/30 transition-colors text-sm font-medium"
          >
            清空
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-6">
        <select
          value={indent}
          onChange={(e) => setIndent(Number(e.target.value))}
          className="px-3 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm text-gray-700 dark:text-gray-200"
        >
          <option value={2}>2个空格缩进</option>
          <option value={4}>4个空格缩进</option>
          <option value={8}>8个空格缩进</option>
          <option value="\t">Tab缩进</option>
        </select>

        <button
          onClick={formatJson}
          disabled={!hasValidInput}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg font-medium transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>📋</span>
          格式化
        </button>

        <button
          onClick={validateJson}
          disabled={!hasValidInput}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg font-medium transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>✅</span>
          校验
        </button>

        <button
          onClick={repairJson}
          disabled={!hasValidInput}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg font-medium transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>🔧</span>
          修复
        </button>

        <button
          onClick={compressJson}
          disabled={!hasValidInput}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg font-medium transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>🗜️</span>
          压缩
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={sortJson}
            disabled={!hasValidInput}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg font-medium transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>🔤</span>
            键排序
          </button>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
            className="px-2 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm text-gray-700 dark:text-gray-200"
          >
            <option value="asc">↑</option>
            <option value="desc">↓</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={escapeJson}
            disabled={!hasValidInput}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg font-medium transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>🔄</span>
            转义
          </button>
          <button
            onClick={unescapeJson}
            disabled={!hasValidInput}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg font-medium transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>↩️</span>
            反转义
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={jsonToUrlParams}
            disabled={!hasValidInput}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg font-medium transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>🔗</span>
            JSON→URL
          </button>
          <button
            onClick={urlParamsToJson}
            disabled={!hasValidInput}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg font-medium transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>🔗</span>
            URL→JSON
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={generateEntity}
            disabled={!hasValidInput}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg font-medium transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>🏗️</span>
            实体类
          </button>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as 'java' | 'typescript')}
            className="px-2 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm text-gray-700 dark:text-gray-200"
          >
            <option value="typescript">TS</option>
            <option value="java">Java</option>
          </select>
        </div>
      </div>

      {!isCollapsed && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">输入</label>
            <textarea
              className={`w-full h-64 p-4 bg-gray-50 dark:bg-gray-800 border rounded-lg focus:ring-2 focus:border-transparent resize-none font-mono text-sm text-gray-800 dark:text-gray-100 ${
                error ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 dark:border-gray-700 focus:ring-primary-500'
              }`}
              placeholder="输入JSON数据..."
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value)
                setError('')
                setValidationResult(null)
              }}
            />
            {!hasValidInput && (
              <p className="text-amber-500 text-sm mt-1">请输入数据</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
              输出
              {outputValue && (
                <button
                  onClick={() => setInputValue(outputValue)}
                  className="ml-2 px-3 py-1 text-xs bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300 rounded hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
                >
                  ↺ 作为输入
                </button>
              )}
            </label>
            <textarea
              ref={outputRef}
              className="w-full h-64 p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent resize-none font-mono text-sm text-gray-800 dark:text-gray-100"
              placeholder="输出结果将显示在这里..."
              value={outputValue}
              readOnly
            />
          </div>
        </div>
      )}

      {validationResult && (
        <div className={`mt-4 p-4 rounded-lg border ${
          validationResult.valid 
            ? 'bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-800' 
            : 'bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-800'
        }`}>
          <p className={`text-sm ${validationResult.valid ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {validationResult.message}
          </p>
        </div>
      )}

      {error && (
        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
        </div>
      )}
    </div>
  )
}