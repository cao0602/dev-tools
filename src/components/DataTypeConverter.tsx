import { useState } from 'react'

interface FormatOption {
  id: string
  name: string
  icon: string
  description: string
}

const formatOptions: FormatOption[] = [
  { id: 'json', name: 'JSON', icon: '📋', description: 'JavaScript对象表示法' },
  { id: 'xml', name: 'XML', icon: '📄', description: '可扩展标记语言' },
  { id: 'yaml', name: 'YAML', icon: '📝', description: '人类可读的数据序列化' },
  { id: 'csv', name: 'CSV', icon: '📊', description: '逗号分隔值' },
  { id: 'markdown', name: 'Markdown', icon: '✏️', description: '轻量级标记语言' },
  { id: 'base64', name: 'Base64', icon: '🔐', description: 'Base64编码' },
  { id: 'url', name: 'URL', icon: '🔗', description: 'URL编码/解码' },
  { id: 'html', name: 'HTML', icon: '🌐', description: 'HTML实体编码' },
]

export default function DataTypeConverter() {
  const [inputValue, setInputValue] = useState('')
  const [outputValue, setOutputValue] = useState('')
  const [fromFormat, setFromFormat] = useState('json')
  const [toFormat, setToFormat] = useState('yaml')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const convert = () => {
    setError('')
    if (!inputValue.trim()) {
      setOutputValue('')
      return
    }

    try {
      let result = inputValue

      if (fromFormat === 'json') {
        const parsed = JSON.parse(inputValue)
        
        if (toFormat === 'yaml') {
          result = jsonToYaml(parsed)
        } else if (toFormat === 'xml') {
          result = jsonToXml(parsed)
        } else if (toFormat === 'csv') {
          result = jsonToCsv(parsed)
        } else if (toFormat === 'markdown') {
          result = jsonToMarkdown(parsed)
        } else {
          result = inputValue
        }
      } else if (fromFormat === 'yaml') {
        const parsed = simpleYamlParse(inputValue)
        if (toFormat === 'json') {
          result = JSON.stringify(parsed, null, 2)
        } else if (toFormat === 'xml') {
          result = jsonToXml(parsed)
        } else {
          result = inputValue
        }
      } else if (fromFormat === 'xml') {
        const parsed = xmlToJson(inputValue)
        if (toFormat === 'json') {
          result = JSON.stringify(parsed, null, 2)
        } else if (toFormat === 'yaml') {
          result = jsonToYaml(parsed)
        } else {
          result = inputValue
        }
      } else if (fromFormat === 'base64') {
        result = btoa(unescape(encodeURIComponent(inputValue)))
      } else if (fromFormat === 'url') {
        result = encodeURIComponent(inputValue)
      } else if (fromFormat === 'html') {
        result = htmlEncode(inputValue)
      }

      setOutputValue(result)
    } catch (e) {
      setError('转换失败，请检查输入格式是否正确')
      setOutputValue('')
    }
  }

  const jsonToYaml = (obj: unknown, indent = 0): string => {
    const spaces = '  '.repeat(indent)
    if (typeof obj === 'object' && obj !== null) {
      if (Array.isArray(obj)) {
        return (obj as unknown[]).map((item, i) => {
          const prefix = i === 0 && indent === 0 ? '' : '\n'
          return `${prefix}${spaces}- ${jsonToYaml(item, indent + 1).trim()}`
        }).join('')
      }
      return Object.entries(obj as Record<string, unknown>)
        .map(([key, value]) => {
          const valStr = jsonToYaml(value, indent + 1)
          return `${spaces}${key}: ${valStr.trim()}`
        }).join('\n')
    }
    if (typeof obj === 'string') {
      return `"${obj}"`
    }
    return String(obj)
  }

  const simpleYamlParse = (yaml: string): unknown => {
    const lines = yaml.split('\n')
    const result: Record<string, unknown> = {}
    let currentLevel = result
    const levels: Record<string, unknown>[] = []

    for (const line of lines) {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith('#')) continue

      const indent = line.search(/\S/)
      const level = Math.floor(indent / 2)

      while (levels.length > level) {
        levels.pop()
      }
      currentLevel = levels.length > 0 ? levels[levels.length - 1] as Record<string, unknown> : result

      const isList = trimmed.startsWith('- ')
      const content = isList ? trimmed.slice(2) : trimmed

      const colonIdx = content.indexOf(':')
      if (colonIdx !== -1) {
        const key = content.slice(0, colonIdx).trim()
        const value = content.slice(colonIdx + 1).trim()

        if (value === '') {
          const newObj: Record<string, unknown> = {}
          currentLevel[key] = newObj
          levels.push(newObj)
        } else {
          currentLevel[key] = parseYamlVal(value)
        }
      } else if (isList) {
        const listKey = '_list'
        if (!currentLevel[listKey]) {
          currentLevel[listKey] = []
        }
        (currentLevel[listKey] as unknown[]).push(parseYamlVal(content))
      }
    }

    return result
  }

  const parseYamlVal = (val: string): unknown => {
    if (val === 'true') return true
    if (val === 'false') return false
    const num = parseFloat(val)
    if (!isNaN(num)) return num
    if (val.startsWith('"') && val.endsWith('"')) return val.slice(1, -1)
    return val
  }

  const jsonToXml = (obj: unknown, root = 'root'): string => {
    const buildXml = (val: unknown, tag: string): string => {
      if (typeof val === 'object' && val !== null) {
        if (Array.isArray(val)) {
          return (val as unknown[]).map(item => buildXml(item, tag)).join('\n')
        }
        const children = Object.entries(val as Record<string, unknown>)
          .map(([k, v]) => buildXml(v, k)).join('\n')
        return `<${tag}>${children ? `\n${children}\n` : ''}</${tag}>`
      }
      return `<${tag}>${val}</${tag}>`
    }
    return '<?xml version="1.0" encoding="UTF-8"?>\n' + buildXml(obj, root)
  }

  const xmlToJson = (xml: string): unknown => {
    const parser = new DOMParser()
    const doc = parser.parseFromString(xml, 'application/xml')
    
    const parseNode = (node: Node): unknown => {
      if (node.nodeType === Node.TEXT_NODE) {
        return node.textContent?.trim() || null
      }
      
      if (node.nodeType === Node.ELEMENT_NODE) {
        const element = node as Element
        const result: Record<string, unknown> = {}
        const children = Array.from(element.childNodes)
        
        const textContent = children
          .filter(n => n.nodeType === Node.TEXT_NODE)
          .map(n => n.textContent?.trim())
          .filter(Boolean)
          .join('')

        if (textContent && children.length === 1) {
          return textContent
        }

        children.forEach(child => {
          if (child.nodeType === Node.ELEMENT_NODE) {
            const childResult = parseNode(child)
            const childName = child.nodeName
            
            if (result[childName]) {
              if (!Array.isArray(result[childName])) {
                result[childName] = [result[childName]]
              }
              (result[childName] as unknown[]).push(childResult)
            } else {
              result[childName] = childResult
            }
          }
        })

        return result
      }
      
      return null
    }

    const root = doc.documentElement
    return root ? parseNode(root) : {}
  }

  const jsonToCsv = (obj: unknown): string => {
    if (!Array.isArray(obj)) {
      obj = [obj]
    }
    
    const arr = obj as Record<string, unknown>[]
    if (arr.length === 0) return ''
    
    const headers = [...new Set(arr.flatMap(item => Object.keys(item)))]
    const rows = arr.map(item => 
      headers.map(h => {
        const val = item[h]
        return typeof val === 'string' && val.includes(',') ? `"${val}"` : String(val ?? '')
      }).join(',')
    )
    
    return [headers.join(','), ...rows].join('\n')
  }

  const jsonToMarkdown = (obj: unknown): string => {
    if (!obj || typeof obj !== 'object') return String(obj)
    
    if (Array.isArray(obj)) {
      if (obj.length > 0 && typeof obj[0] === 'object' && obj[0] !== null) {
        const headers = Object.keys(obj[0] as Record<string, unknown>)
        const headerRow = `| ${headers.join(' | ')} |`
        const separatorRow = `| ${headers.map(() => '---').join(' | ')} |`
        const dataRows = (obj as Record<string, unknown>[]).map(item => 
          `| ${headers.map(h => String(item[h] ?? '')).join(' | ')} |`
        )
        return [headerRow, separatorRow, ...dataRows].join('\n')
      }
      return obj.map(item => `- ${String(item)}`).join('\n')
    }
    
    return Object.entries(obj as Record<string, unknown>)
      .map(([key, value]) => {
        const valStr = typeof value === 'object' && value !== null 
          ? `\n${jsonToMarkdown(value)}` 
          : String(value)
        return `**${key}**: ${valStr}`
      }).join('\n\n')
  }

  const htmlEncode = (str: string): string => {
    const div = document.createElement('div')
    div.textContent = str
    return div.innerHTML
  }

  const swapFormats = () => {
    const temp = fromFormat
    setFromFormat(toFormat)
    setToFormat(temp)
    setInputValue(outputValue)
    setOutputValue(inputValue)
  }

  const copyToClipboard = async () => {
    if (outputValue) {
      await navigator.clipboard.writeText(outputValue)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">数据格式转换</h2>
          <p className="text-gray-500 mt-1">支持多种数据格式之间的相互转换</p>
        </div>
        <button
          onClick={copyToClipboard}
          disabled={!outputValue}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {copied ? '✓ 已复制' : '📋 复制结果'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-600">源格式</span>
            <div className="flex flex-wrap gap-2">
              {formatOptions.map((format) => (
                <button
                  key={format.id}
                  onClick={() => setFromFormat(format.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    fromFormat === format.id
                      ? 'bg-blue-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                  title={format.description}
                >
                  <span className="mr-1">{format.icon}</span>
                  {format.name}
                </button>
              ))}
            </div>
          </div>
          <textarea
            className="w-full h-64 p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm"
            placeholder="输入要转换的数据..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
        </div>

        <div className="flex flex-col justify-center items-center">
          <button
            onClick={swapFormats}
            className="w-12 h-12 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors flex items-center justify-center mb-4"
            title="交换格式"
          >
            ↔️
          </button>
          <button
            onClick={convert}
            className="w-full max-w-xs px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all shadow-lg hover:shadow-xl"
          >
            🔄 开始转换
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-600">目标格式</span>
            <div className="flex flex-wrap gap-2">
              {formatOptions.map((format) => (
                <button
                  key={format.id}
                  onClick={() => setToFormat(format.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    toFormat === format.id
                      ? 'bg-purple-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                  title={format.description}
                >
                  <span className="mr-1">{format.icon}</span>
                  {format.name}
                </button>
              ))}
            </div>
          </div>
          <textarea
            className={`w-full h-64 p-4 border rounded-lg focus:ring-2 focus:border-transparent resize-none font-mono text-sm ${
              error ? 'border-red-200 focus:ring-red-500' : 'border-gray-200 focus:ring-purple-500'
            }`}
            placeholder="转换结果将显示在这里..."
            value={outputValue}
            readOnly
          />
          {error && (
            <p className="text-red-500 text-sm">{error}</p>
          )}
        </div>
      </div>

      <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
        <h3 className="font-medium text-gray-700 mb-3">💡 转换说明</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
          <div>
            <strong>JSON ↔ YAML/XML:</strong> 支持结构化数据的相互转换
          </div>
          <div>
            <strong>JSON → CSV:</strong> 将数组对象转换为表格格式
          </div>
          <div>
            <strong>JSON → Markdown:</strong> 生成美观的表格或列表
          </div>
          <div>
            <strong>Base64/URL/HTML:</strong> 编码功能
          </div>
        </div>
      </div>
    </div>
  )
}
