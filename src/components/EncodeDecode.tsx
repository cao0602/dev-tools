import { useState } from 'react'

type EncodeType = 'url' | 'base64' | 'html' | 'unicode'

interface EncodeOption {
  id: EncodeType
  name: string
  icon: string
  description: string
}

const encodeOptions: EncodeOption[] = [
  { id: 'url', name: 'URL', icon: '🔗', description: 'URL 编码/解码' },
  { id: 'base64', name: 'Base64', icon: '🔐', description: 'Base64 编码/解码' },
  { id: 'html', name: 'HTML', icon: '🌐', description: 'HTML 实体编码/解码' },
  { id: 'unicode', name: 'Unicode', icon: '📝', description: 'Unicode 编码/解码' },
]

export default function EncodeDecode() {
  const [inputValue, setInputValue] = useState('')
  const [outputValue, setOutputValue] = useState('')
  const [encodeType, setEncodeType] = useState<EncodeType>('url')
  const [isEncode, setIsEncode] = useState(true)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const handleConvert = () => {
    setError('')
    if (!inputValue.trim()) {
      setError('请输入要转换的文本')
      setOutputValue('')
      return
    }

    try {
      let result = ''

      switch (encodeType) {
        case 'url':
          result = isEncode ? encodeURIComponent(inputValue) : decodeURIComponent(inputValue)
          break
        case 'base64':
          result = isEncode
            ? btoa(unescape(encodeURIComponent(inputValue)))
            : decodeURIComponent(escape(atob(inputValue)))
          break
        case 'html':
          result = isEncode ? htmlEncode(inputValue) : htmlDecode(inputValue)
          break
        case 'unicode':
          result = isEncode ? unicodeEncode(inputValue) : unicodeDecode(inputValue)
          break
      }

      setOutputValue(result)
    } catch (e) {
      setError('转换失败，请检查输入格式是否正确')
      setOutputValue('')
    }
  }

  const htmlEncode = (str: string): string => {
    const div = document.createElement('div')
    div.textContent = str
    return div.innerHTML
  }

  const htmlDecode = (str: string): string => {
    const div = document.createElement('div')
    div.innerHTML = str
    return div.textContent || ''
  }

  const unicodeEncode = (str: string): string => {
    return str.split('').map(char => {
      const code = char.charCodeAt(0)
      return code > 127 ? `\\u${code.toString(16).padStart(4, '0')}` : char
    }).join('')
  }

  const unicodeDecode = (str: string): string => {
    return str.replace(/\\u([0-9a-fA-F]{4})/g, (_, code) => 
      String.fromCharCode(parseInt(code, 16))
    )
  }

  const copyToClipboard = async () => {
    if (outputValue) {
      await navigator.clipboard.writeText(outputValue)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const swapMode = () => {
    setIsEncode(!isEncode)
    setInputValue(outputValue)
    setOutputValue(inputValue)
    setError('')
  }

  const hasValidInput = inputValue.trim().length > 0

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">编码/解码</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">多种编码格式的相互转换</p>
        </div>
        <button
          onClick={copyToClipboard}
          disabled={!outputValue}
          className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {copied ? '✓ 已复制' : '📋 复制'}
        </button>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        {encodeOptions.map((option) => (
          <button
            key={option.id}
            onClick={() => {
              setEncodeType(option.id)
              setError('')
              setOutputValue('')
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              encodeType === option.id
                ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
            title={option.description}
          >
            <span>{option.icon}</span>
            {option.name}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-center gap-4 mb-6">
        <span className={`font-medium ${isEncode ? 'text-primary-500' : 'text-gray-500'}`}>编码</span>
        <button
          onClick={swapMode}
          className="w-10 h-10 bg-gray-200 dark:bg-gray-600 rounded-full flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
          title="切换模式"
        >
          ⇄
        </button>
        <span className={`font-medium ${!isEncode ? 'text-accent-500' : 'text-gray-500'}`}>解码</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
            {isEncode ? '输入' : '待解码'}
          </label>
          <textarea
            className="w-full h-64 p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none font-mono text-sm text-gray-800 dark:text-gray-100"
            placeholder={isEncode ? '输入要编码的文本...' : '输入要解码的文本...'}
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value)
              setError('')
            }}
          />
          {!hasValidInput && (
            <p className="text-amber-500 text-sm mt-1">请输入要转换的文本</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
            {isEncode ? '编码结果' : '解码结果'}
          </label>
          <textarea
            className={`w-full h-64 p-4 bg-gray-50 dark:bg-gray-800 border rounded-lg focus:ring-2 focus:border-transparent resize-none font-mono text-sm text-gray-800 dark:text-gray-100 ${
              error ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 dark:border-gray-700 focus:ring-accent-500'
            }`}
            placeholder="结果将显示在这里..."
            value={outputValue}
            readOnly
          />
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <button
          onClick={handleConvert}
          disabled={!hasValidInput}
          className="px-8 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold rounded-lg hover:from-primary-600 hover:to-accent-600 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
        >
          {isEncode ? '🔐 编码' : '🔓 解码'}
        </button>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
        </div>
      )}

      <div className="mt-6 p-4 bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-900/30 dark:to-accent-900/30 rounded-lg">
        <h3 className="font-medium text-gray-700 dark:text-gray-200 mb-2">💡 功能说明</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600 dark:text-gray-400">
          <p><strong>URL 编码:</strong> 将特殊字符转换为 %xx 格式</p>
          <p><strong>Base64:</strong> 将二进制数据编码为 ASCII 字符串</p>
          <p><strong>HTML 实体:</strong> 将特殊字符转换为 HTML 实体</p>
          <p><strong>Unicode:</strong> 将字符转换为 \uXXXX 格式</p>
        </div>
      </div>
    </div>
  )
}